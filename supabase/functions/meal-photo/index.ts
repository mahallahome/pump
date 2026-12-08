// supabase/functions/meal-photo/index.ts — estimate a meal from a photo (PRO)
// Key: Supabase secret GEMINI_MEAL_KEY. Never in the repo or the app.
// Deploy: supabase functions deploy meal-photo
// Flow: JWT -> PRO/trial check -> daily quota + app-wide ceiling -> Gemini -> JSON estimate.
// The photo and the answer are not stored. Only counters (user, day, n) are.

import { createClient } from 'npm:@supabase/supabase-js@2';

const MODEL = Deno.env.get('GEMINI_MEAL_MODEL') || 'gemini-3.5-flash-lite';
const PRO_DAILY = Number(Deno.env.get('MEAL_PRO_DAILY') || 5);
const TRIAL_DAILY = Number(Deno.env.get('MEAL_TRIAL_DAILY') || 1);
const GLOBAL_DAILY = Number(Deno.env.get('MEAL_GLOBAL_DAILY') || 500);
const MAX_B64 = 1_400_000; // about 1 MB of image after base64

const ALLOW = [
  'https://pump-app.pages.dev',
  'https://mahallahome.github.io',
  'https://gymawy.github.io',
  'http://localhost:8099',
  'http://127.0.0.1:8099',
];

function cors(req: Request) {
  const o = req.headers.get('origin') || '';
  return {
    'Access-Control-Allow-Origin': (ALLOW.includes(o) || /^https:\/\/[a-z0-9-]+\.pump-app\.pages\.dev$/.test(o)) ? o : ALLOW[0],
    'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Max-Age': '86400',
    'Access-Control-Expose-Headers': 'X-Meal-Remaining',
    'Vary': 'Origin',
  };
}

function json(req: Request, status: number, body: unknown, extra: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors(req), 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra },
  });
}

const PROMPT = `You look at one photo of a meal, mostly Egyptian food. Return JSON only:
{"items":[{"name_ar":"...","name_en":"...","grams":number}],"confidence":"low"|"medium"|"high","not_food":boolean}
Rules: list each visible dish or ingredient with a rough weight in grams. Use short Egyptian Arabic names for name_ar (for example كشري، فول، طعمية، رز، فراخ مشوية). If the photo is not food, set not_food true and items []. Do not give calories. Do not describe people, faces, text or anything else in the photo.`;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors(req) });
  if (req.method !== 'POST') return json(req, 405, { error: 'method' });

  const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
  const SERVICE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const ANON = Deno.env.get('SUPABASE_ANON_KEY')!;
  const GKEY = Deno.env.get('GEMINI_MEAL_KEY');

  const jwt = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').trim();
  if (!jwt) return json(req, 401, { error: 'auth' });

  let payload: any;
  try { payload = await req.json(); } catch { return json(req, 400, { error: 'body' }); }
  const img = typeof payload?.img === 'string' ? payload.img : '';
  const mime = payload?.mime === 'image/png' ? 'image/png' : 'image/jpeg';
  if (!img || img.length > MAX_B64 || !/^[A-Za-z0-9+/=]+$/.test(img)) return json(req, 400, { error: 'img' });

  const admin = createClient(SUPABASE_URL, SERVICE, { auth: { persistSession: false } });
  const { data: who, error: whoErr } = await admin.auth.getUser(jwt);
  const uid = who?.user?.id;
  if (whoErr || !uid) return json(req, 401, { error: 'auth' });

  let isPro = false, isPaid = false;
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
  } catch { /* not pro */ }
  if (!isPro) return json(req, 402, { error: 'pro' }, { 'X-Meal-Remaining': '0' });

  const { data: quota, error: qErr } = await admin.rpc('meal_consume', {
    p_uid: uid, p_limit: isPaid ? PRO_DAILY : TRIAL_DAILY, p_global: GLOBAL_DAILY,
  });
  if (qErr) return json(req, 500, { error: 'quota' });
  const remaining = Math.max(0, Number(quota?.remaining ?? 0));
  if (!quota?.allowed) {
    return json(req, 402, { error: quota?.reason === 'global' ? 'busy' : 'limit' }, { 'X-Meal-Remaining': '0' });
  }
  const give = async () => { try { await admin.rpc('meal_refund', { p_uid: uid }); } catch { /* best effort */ } };

  if (!GKEY) { await give(); return json(req, 503, { error: 'nokey' }, { 'X-Meal-Remaining': String(remaining + 1) }); }

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': GKEY },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: PROMPT }, { inlineData: { mimeType: mime, data: img } }] }],
        generationConfig: { temperature: 0.2, maxOutputTokens: 400, responseMimeType: 'application/json' },
      }),
      signal: AbortSignal.timeout(25000),
    },
  ).catch(() => new Response('timeout', { status: 503 }));

  if (!res.ok) {
    await give();
    let why = '';
    try { why = (await res.text()).replace(/AQ\.[A-Za-z0-9_-]+|AIza[A-Za-z0-9_-]+/g, '[key]').slice(0, 300); } catch { /* ignore */ }
    return json(req, 429, { error: 'busy', upstream: res.status, why }, { 'X-Meal-Remaining': String(remaining + 1) });
  }

  let out: any = null;
  try {
    const j = await res.json();
    const t = j?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    out = JSON.parse(t);
  } catch { out = null; }
  if (!out || !Array.isArray(out.items)) { await give(); return json(req, 502, { error: 'parse' }, { 'X-Meal-Remaining': String(remaining + 1) }); }

  const items = out.items.slice(0, 8).map((x: any) => ({
    name_ar: String(x?.name_ar || '').replace(/[\u0000-\u001f]/g, ' ').slice(0, 40),
    name_en: String(x?.name_en || '').replace(/[\u0000-\u001f]/g, ' ').slice(0, 40),
    grams: Math.max(10, Math.min(1500, Math.round(Number(x?.grams) || 0))),
  })).filter((x: any) => x.name_ar || x.name_en);

  return json(req, 200, {
    items,
    confidence: ['low', 'medium', 'high'].includes(out.confidence) ? out.confidence : 'low',
    not_food: !!out.not_food,
  }, { 'X-Meal-Remaining': String(remaining) });
});
