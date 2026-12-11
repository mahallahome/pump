// supabase/functions/coach/index.ts — "مدربي": the coach chat that actually talks to a model.
// Deploy: supabase functions deploy coach
// Secrets: GEMINI_API_KEY (same key the doctor uses; free tier, no card)
//
// Flow: JWT -> PRO/trial check -> danger screen (fixed answer, no model call, no quota)
//       -> quota (per member per day, per member per hour, whole app per day)
//       -> profile read from the database for this account (never from the phone)
//       -> thread memory (last turns + a rolling summary) -> stream the answer back.
//
// What the phone sends: the message text and the thread id. Nothing else is trusted.
// The profile is written once (first time the chat opens) and read server-side after that.
//
// Free tier note: the model is flash-lite on purpose. The doctor runs on 3.5-flash;
// rate limits are per model per project, so the coach cannot eat the doctor's allowance.
// The whole-app daily ceiling (COACH_GLOBAL_DAILY) is the breaker that keeps one busy
// day from using up the project's quota and leaving everyone else without a coach.

import { createClient } from 'npm:@supabase/supabase-js@2';
import { redHit, redMatch, redLang, RED_REPLY, RED_REPLY_EN } from './redflags.ts';
import { buildSystem } from './prompt.ts';
import { sanitizeProfile, profileFromBackup, type Profile } from './profile.ts';
import { Holdback, factBody } from './holdback.ts';

const MODEL = Deno.env.get('COACH_MODEL') || 'gemini-3.5-flash-lite';
const FALLBACK_MODEL = Deno.env.get('COACH_FALLBACK_MODEL') || 'gemini-2.5-flash-lite';
const PRO_DAILY = Number(Deno.env.get('COACH_PRO_DAILY') || 60);
const TRIAL_DAILY = Number(Deno.env.get('COACH_TRIAL_DAILY') || 10);
const HOURLY = Number(Deno.env.get('COACH_HOURLY') || 20);
const GLOBAL_DAILY = Number(Deno.env.get('COACH_GLOBAL_DAILY') || 800);
const SUMMARY_MODEL = Deno.env.get('COACH_SUMMARY_MODEL') || MODEL;
// Free tier only: Google may use what we send to improve their products, so no stored
// personal data (profile, facts, old-chat summary) is sent to the model. Set
// COACH_SEND_PROFILE=1 only on a paid tier with a data-processing agreement.
const SEND_PROFILE = Deno.env.get('COACH_SEND_PROFILE') === '1';

const MAX_Q = 800;
const KEEP_TURNS = 12;        // messages kept verbatim per request
const SUMMARY_AFTER = 16;     // fold older turns once the thread grows past this
const MAX_FACTS = 15;

const ALLOW = [
  'https://pump-app.pages.dev',
  'https://mahallahome.github.io',
  'https://gymawy.github.io',
  'http://localhost:8099',
  'http://127.0.0.1:8099',
];

function cors(req: Request) {
  const o = req.headers.get('origin') || '';
  const ok = ALLOW.includes(o) || /^https:\/\/[a-z0-9-]+\.pump-app\.pages\.dev$/.test(o);
  return {
    'Access-Control-Allow-Origin': ok ? o : ALLOW[0],
    'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Max-Age': '86400',
    'Access-Control-Expose-Headers': 'X-Coach-Remaining, X-Coach-Safe',
    'Vary': 'Origin',
  };
}

function json(req: Request, status: number, body: unknown, extra: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors(req), 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra },
  });
}

function clean(v: unknown, max = MAX_Q): string {
  return typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ' ').slice(0, max) : '';
}

type Msg = { role: 'user' | 'model'; parts: { text: string }[] };

/* ---------- profile: read from the database, not from the phone ---------- */

/* ---------- Gemini streaming ---------- */

type Streamed = { text: string; tin: number; tout: number };

function geminiStream(
  key: string,
  model: string,
  sys: string,
  contents: Msg[],
  onText: (t: string) => void | Promise<void>,
  maxTokens = 500,
): Promise<{ ok: boolean; status: number; text: string; tin: number; tout: number }> {
  const body: Record<string, unknown> = {
    systemInstruction: { parts: [{ text: sys }] },
    contents,
    generationConfig: {
      temperature: 0.6,
      topP: 0.9,
      maxOutputTokens: maxTokens,
      thinkingConfig: { thinkingBudget: 0 },
    },
    safetySettings: [
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_ONLY_HIGH' },
    ],
  };
  const call = (b: Record<string, unknown>) => fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify(b),
      signal: AbortSignal.timeout(40000),
    },
  ).catch(() => new Response('timeout', { status: 503 }));

  return call(body).then(async (res) => {
    if (res.status === 400) {
      // some models reject thinkingConfig: retry once without it
      const b2 = { ...body, generationConfig: { ...(body.generationConfig as object) } };
      delete (b2.generationConfig as any).thinkingConfig;
      res = await call(b2);
    }
    if (!res.ok || !res.body) return { ok: false, status: res.status, text: '', tin: 0, tout: 0 };

    const dec = new TextDecoder();
    const reader = res.body.getReader();
    let buf = '';
    let text = '';
    let tin = 0;
    let tout = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let nl: number;
      while ((nl = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, nl).trim();
        buf = buf.slice(nl + 1);
        if (!line.startsWith('data:')) continue;
        const data = line.slice(5).trim();
        if (!data || data === '[DONE]') continue;
        try {
          const j = JSON.parse(data);
          const parts = j?.candidates?.[0]?.content?.parts || [];
          for (const p of parts) {
            if (p?.text) { text += p.text; await onText(p.text); }
          }
          const u = j?.usageMetadata;
          if (u) {
            tin = Number(u.promptTokenCount || tin);
            tout = Number(u.candidatesTokenCount || tout);
          }
        } catch { /* keep going */ }
      }
    }
    return { ok: true, status: 200, text, tin, tout };
  });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors(req) });
  if (req.method !== 'POST') return json(req, 405, { error: 'method' });

  const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
  const SERVICE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const ANON = Deno.env.get('SUPABASE_ANON_KEY')!;
  const GKEY = Deno.env.get('GEMINI_API_KEY');

  const jwt = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').trim();
  if (!jwt) return json(req, 401, { error: 'auth' });

  let payload: any;
  try { payload = await req.json(); } catch { return json(req, 400, { error: 'body' }); }

  const q = clean(payload?.q).trim();
  const wantsSync = !q && payload?.profile;
  if (!q && !wantsSync) return json(req, 400, { error: 'empty' });

  const admin = createClient(SUPABASE_URL, SERVICE, { auth: { persistSession: false } });
  const { data: who, error: whoErr } = await admin.auth.getUser(jwt);
  const uid = who?.user?.id;
  if (whoErr || !uid) return json(req, 401, { error: 'auth' });

  // PRO or the 3-day trial, checked with the app's own RPC using the member's token
  let isPro = false;
  let isPaid = false;
  try {
    const asUser = createClient(SUPABASE_URL, ANON, {
      auth: { persistSession: false },
      global: { headers: { Authorization: `Bearer ${jwt}` } },
    });
    const { data } = await asUser.rpc('get_my_pro_info');
    const now = Date.now();
    const paid = data?.paid_until ? Date.parse(data.paid_until) : 0;
    const trial = data?.trial_until ? Date.parse(data.trial_until) : 0;
    isPaid = !!(paid && paid > now);
    isPro = isPaid || !!(trial && trial > now);
  } catch { /* treated as not pro */ }
  if (!isPro) return json(req, 402, { error: 'pro' }, { 'X-Coach-Remaining': '0' });

  /* ---------- profile (paid tier only; off on the free tier) ---------- */
  let profile: Profile | null = null;

  if (wantsSync) {
    if (!SEND_PROFILE) return json(req, 200, { ok: true, stored: false });
    const clean1 = sanitizeProfile(payload.profile);
    if (!clean1) return json(req, 400, { error: 'profile' });
    // the member's own device is where the plan and the weight live, so a snapshot
    // replaces the stored row (values are clamped above). Later turns never take
    // profile fields from the request: they read this row.
    await admin.from('member_profile').upsert(
      { user_id: uid, ...clean1, source: 'app', updated_at: new Date().toISOString() },
      { onConflict: 'user_id' },
    );
    return json(req, 200, { ok: true, saved: true });
  }

  if (SEND_PROFILE) {
    const { data: row } = await admin
      .from('member_profile')
      .select('sex,age,height_cm,weight_kg,goal,activity,level,days,injuries,targets,weights')
      .eq('user_id', uid)
      .maybeSingle();
    if (row) profile = row as Profile;
    if (!profile) {
      const { data: bk } = await admin.from('pump_backups').select('data').eq('user_id', uid).maybeSingle();
      if (bk?.data) profile = profileFromBackup(bk.data);
    }
  }

  /* ---------- danger screen: no model call, no quota ---------- */
  const hit = redMatch(q);
  if (hit) {
    const en = redLang(q) === 'en';
    console.log('coach redflag', JSON.stringify({ uid: uid.slice(0, 8), flag: hit, lang: en ? 'en' : 'ar' }));
    return new Response(en ? RED_REPLY_EN : RED_REPLY, {
      status: 200,
      headers: {
        ...cors(req),
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Coach-Safe': '1',
      },
    });
  }

  /* ---------- quota ---------- */
  const { data: quota, error: qErr } = await admin.rpc('coach_consume', {
    p_uid: uid,
    p_limit: isPaid ? PRO_DAILY : TRIAL_DAILY,
    p_hour_limit: HOURLY,
    p_global: GLOBAL_DAILY,
  });
  if (qErr) return json(req, 500, { error: 'quota' });
  const remaining = Math.max(0, Number(quota?.remaining ?? 0));
  if (!quota?.allowed) {
    const reason = quota?.reason === 'global' ? 'busy' : quota?.reason === 'hour' ? 'hour' : 'limit';
    return json(req, 402, { error: reason, remaining: 0 }, { 'X-Coach-Remaining': '0' });
  }

  if (!GKEY) {
    await admin.rpc('coach_refund', { p_uid: uid });
    return json(req, 503, { error: 'nokey' }, { 'X-Coach-Remaining': String(remaining + 1) });
  }

  /* ---------- thread + memory ---------- */
  let threadId: string | null = typeof payload?.thread === 'string' ? payload.thread : null;
  let thread: any = null;
  if (threadId) {
    const { data: t } = await admin
      .from('coach_threads')
      .select('id,user_id,summary,facts,msg_count,summed_upto')
      .eq('id', threadId)
      .maybeSingle();
    if (t && t.user_id === uid) thread = t;
  }
  if (!thread) {
    const { data: made } = await admin
      .from('coach_threads')
      .insert({ user_id: uid, title: q.slice(0, 60) })
      .select('id,user_id,summary,facts,msg_count,summed_upto')
      .single();
    thread = made;
    threadId = made?.id || null;
  }
  if (!thread || !threadId) {
    await admin.rpc('coach_refund', { p_uid: uid });
    return json(req, 500, { error: 'thread' });
  }

  const { data: hist } = await admin
    .from('coach_messages')
    .select('id,role,body')
    .eq('thread_id', threadId)
    .gt('id', thread.summed_upto || 0)
    .order('id', { ascending: false })
    .limit(KEEP_TURNS);
  const history = (hist || []).reverse();

  const contents: Msg[] = [];
  for (const m of history) {
    contents.push({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: String(m.body).slice(0, 2000) }] });
  }
  contents.push({ role: 'user', parts: [{ text: q }] });

  const sys = buildSystem(
    profile,
    SEND_PROFILE ? (thread.summary || null) : null,
    SEND_PROFILE ? ((thread.facts || null) as Record<string, string> | null) : null,
    { freeTier: !SEND_PROFILE },
  );

  /* ---------- stream ---------- */
  const out = new TransformStream<Uint8Array, Uint8Array>();
  const writer = out.writable.getWriter();
  const enc = new TextEncoder();
  let finalText = '';
  let saved = false;

  const remember = (tag: string) => {
    try {
      const entry = factBody(tag);
      if (!entry) return;
      const facts: Record<string, string> = { ...(thread.facts || {}) };
      const key = (entry.split(/[:：-]/)[0] || '').trim().slice(0, 30) || 'ملاحظة';
      if (!facts[key] && Object.keys(facts).length >= MAX_FACTS) return;
      facts[key] = entry.slice(0, 120);
      thread.facts = facts;
      admin.from('coach_threads').update({ facts }).eq('id', threadId).then(() => {});
    } catch { /* ignore */ }
  };

  // the model may end its answer with [حفظ: ...] for the server; keep it out of the phone
  const hb = new Holdback();
  const emit = async (t: string) => { if (t) { finalText += t; await writer.write(enc.encode(t)); } };

  const run = async () => {
    let r = await geminiStream(GKEY, MODEL, sys, contents, async (t) => { await emit(hb.push(t)); });
    if (!r.ok && (r.status === 503 || r.status === 500 || r.status === 429)) {
      r = await geminiStream(GKEY, FALLBACK_MODEL, sys, contents, async (t) => { await emit(hb.push(t)); });
    }
    await emit(hb.end());
    if (SEND_PROFILE) for (const tag of hb.facts) remember(tag);

    if (!r.ok) {
      // no answer: give the message back and tell the app the coach is busy
      await admin.rpc('coach_refund', { p_uid: uid });
      if (!finalText) await writer.write(enc.encode('__ERR_BUSY__'));
      saved = true;
      try { await writer.close(); } catch { /* closed */ }
      return;
    }

    if (finalText.trim().length < 2) {
      await writer.write(enc.encode('معلش، مش عارف أجاوب دلوقتي. جرّب تسأل بطريقة تانية.'));
    }

    // store the turn
    try {
      await admin.from('coach_messages').insert([
        { thread_id: threadId, user_id: uid, role: 'user', body: q, model: MODEL },
        { thread_id: threadId, user_id: uid, role: 'model', body: finalText.slice(0, 4000), tin: r.tin, tout: r.tout, model: MODEL },
      ]);
      await admin.from('coach_threads')
        .update({ msg_count: (thread.msg_count || 0) + 2, last_msg_at: new Date().toISOString(), facts: thread.facts || {} })
        .eq('id', threadId);
    } catch { /* the chat still worked */ }
    saved = true;

    // fold old turns into the summary in the background once the window is full
    if (history.length >= KEEP_TURNS) {
      const job = summarize(admin, GKEY, threadId, uid);
      try { (globalThis as any).EdgeRuntime?.waitUntil?.(job); } catch { /* best effort */ }
    }

    try { await writer.close(); } catch { /* closed */ }
  };

  run().catch(async () => {
    if (!saved) { try { await admin.rpc('coach_refund', { p_uid: uid }); } catch { /* ignore */ } }
    try { await writer.close(); } catch { /* closed */ }
  });

  return new Response(out.readable, {
    status: 200,
    headers: {
      ...cors(req),
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Coach-Remaining': String(remaining),
      'X-Coach-Thread': threadId,
    },
  });
});

/** compress everything older than the last KEEP_TURNS messages into threads.summary */
async function summarize(
  admin: any,
  key: string,
  threadId: string,
  uid: string,
): Promise<void> {
  // no summary is ever sent on the free tier, so do not spend a model call
  // (or keep a derived note of weight/injuries) producing one
  if (!SEND_PROFILE) return;
  try {
    const { data: t } = await admin
      .from('coach_threads')
      .select('summary,summed_upto')
      .eq('id', threadId)
      .maybeSingle();
    if (!t) return;

    const { data: msgs } = await admin
      .from('coach_messages')
      .select('id,role,body')
      .eq('thread_id', threadId)
      .gt('id', t.summed_upto || 0)
      .order('id', { ascending: true })
      .limit(60);
    if (!msgs || msgs.length < KEEP_TURNS + 4) return;

    const older = msgs.slice(0, msgs.length - KEEP_TURNS);
    const convo = older.map((m: any) => `${m.role === 'user' ? 'العضو' : 'المدرب'}: ${String(m.body).slice(0, 400)}`).join('\n');
    const prompt = `لخص المحادثة دي في 4 سطور بالعامية المصرية، وركز على: الهدف، الوزن والتمرين، الأكل اللي بيحب/بيكره، الإصابات، وأي حاجة المدرب لازم يفتكرها. من غير مقدمات.
${t.summary ? 'ملخص أقدم:\n' + t.summary + '\n\n' : ''}المحادثة:
${convo}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${SUMMARY_MODEL}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.3, maxOutputTokens: 260, thinkingConfig: { thinkingBudget: 0 } },
        }),
        signal: AbortSignal.timeout(25000),
      },
    ).catch(() => null);
    if (!res || !res.ok) return;
    const j = await res.json();
    const summary = j?.candidates?.[0]?.content?.parts?.map((p: any) => p.text || '').join('').trim();
    if (!summary) return;
    const lastId = older[older.length - 1].id;
    await admin.from('coach_threads').update({ summary: summary.slice(0, 1500), summed_upto: lastId }).eq('id', threadId);
  } catch { /* next turn will try again */ }
}
