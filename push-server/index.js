import { sendPush, publicKeyOf } from './webpush.js';

const HOSTS = [/(^|\.)fcm\.googleapis\.com$/, /(^|\.)push\.apple\.com$/, /(^|\.)push\.services\.mozilla\.com$/, /(^|\.)notify\.windows\.com$/];
const TEXT = {
  workout: { ar: ['وقت التمرين يا بطل 💪', 'يلا نكسر الدنيا!'], en: ['Workout time, champ 💪', 'Let’s go!'] },
  weigh: { ar: ['يوم الوزن ⚖️', 'سجّل وزنك النهارده عشان نتابع تقدمك.'], en: ['Weigh-in day ⚖️', 'Log your weight today.'] },
  test: { ar: ['تنبيه تجريبي 🔔', 'التنبيهات شغالة حتى والتطبيق مقفول.'], en: ['Test notification 🔔', 'Notifications work even with the app closed.'] }
};

const SUPA = 'https://gipkthnbydelqnfwpjao.supabase.co';
const DOCTOR_URL = SUPA + '/functions/v1/doctor';
const DOCTOR_KEY = 'sb_publishable_ZQ4w9gc5DG9a6E7Sb4rluw_T8-tRcUz';
const PUSH_DAY_CAP = 2;                                     /* max reminders per subscription per local day */
const DOCTOR_RL_HOUR = 40;                                  /* max doctor calls per user per hour */
const DOCTOR_RL_IP = 600;
const PRO_RL_HOUR = 300;                                    /* pro-content reads per account per hour */                                   /* wide per-IP ceiling (CGNAT: many users share one IP) */

const sha = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((x) => x.toString(16).padStart(2, '0')).join('');

const origins = (env) => String(env.ALLOW_ORIGIN || '').split(',').map((s) => s.trim()).filter(Boolean);
const allowed = (env, o) => !!o && origins(env).includes(o);

function cors(env, req) {
  const o = req.headers.get('Origin');
  const ok = allowed(env, o);
  return { 'Access-Control-Allow-Origin': ok ? o : (origins(env)[0] || ''), 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Max-Age': '86400', Vary: 'Origin' };
}
const json = (env, req, obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json', ...cors(env, req) } });

/* ---- time zones: next local HH:MM (optionally on a weekday) strictly after `afterSec` ---- */
function parts(tz, ms) {
  const f = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', weekday: 'short' });
  const o = {}; for (const p of f.formatToParts(new Date(ms))) o[p.type] = p.value;
  return o;
}
function offsetMin(tz, ms) { const p = parts(tz, ms); return (Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - Math.floor(ms / 1000) * 1000) / 60000; }
const DOW = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
export function nextAt(tz, hhmm, dow, afterSec) {
  const [h, m] = hhmm.split(':').map(Number);
  const base = parts(tz, afterSec * 1000);
  for (let i = 0; i < 9; i++) {
    const d = new Date(Date.UTC(+base.year, +base.month - 1, +base.day + i, h, m, 0));
    let guess = d.getTime() - offsetMin(tz, d.getTime()) * 60000;
    guess = d.getTime() - offsetMin(tz, guess) * 60000;
    const wd = DOW[parts(tz, guess).weekday];
    if (guess / 1000 > afterSec && (dow == null || wd === dow)) return Math.floor(guess / 1000);
  }
  return afterSec + 86400;
}
const localDay = (tz, ms) => { const p = parts(tz, ms); return p.year + '-' + p.month + '-' + p.day; };

function validSub(s) {
  if (!s || typeof s.endpoint !== 'string' || !s.keys || typeof s.keys.p256dh !== 'string' || typeof s.keys.auth !== 'string') return false;
  let u; try { u = new URL(s.endpoint); } catch (e) { return false; }
  return u.protocol === 'https:' && HOSTS.some((r) => r.test(u.hostname)) && s.endpoint.length < 1000 && s.keys.p256dh.length < 200 && s.keys.auth.length < 100;
}
const validTz = (tz) => { try { new Intl.DateTimeFormat('en', { timeZone: tz }); return typeof tz === 'string' && tz.length < 60; } catch (e) { return false; } };
const validTime = (t) => typeof t === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(t);

const RL_SUBS = 60;                                         /* per-IP per-hour ceiling on the subscription endpoints */

/* count one hit for key in the current hour; returns the new count (1 on any storage error) */
async function bump(env, key) {
  const hour = new Date().toISOString().slice(0, 13);
  try {
    const row = await env.DB.prepare('INSERT INTO doctor_rl(id,hour,n) VALUES(?,?,1) ON CONFLICT(id,hour) DO UPDATE SET n=doctor_rl.n+1 RETURNING n').bind(key, hour).first();
    return row ? row.n : 1;
  } catch (e) { return 1; }
}

const vapid = (env) => ({ privateJwk: env.VAPID_PRIVATE_JWK, subject: env.VAPID_SUBJECT });
const payload = (kind, lang) => { const t = (TEXT[kind] || TEXT.test)[lang === 'en' ? 'en' : 'ar']; return { title: t[0], body: t[1], tag: 'pump-' + kind }; };

async function handle(req, env) {
  const url = new URL(req.url);
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(env, req) });
  const ipEarly = req.headers.get('CF-Connecting-IP') || 'unknown';
  if (url.pathname === '/v1/key' && req.method === 'GET') {
    if ((await bump(env, 's:' + ipEarly)) > RL_SUBS) return json(env, req, { error: 'too many requests' }, 429);
    return json(env, req, { key: publicKeyOf(env.VAPID_PRIVATE_JWK) });
  }
  const isProRead = (req.method === 'GET' || req.method === 'POST') && url.pathname === '/v1/pro';
  if (req.method !== 'POST' && !isProRead) return json(env, req, { error: 'not found' }, 404);
  const o = req.headers.get('Origin');
  if (!allowed(env, o)) return json(env, req, { error: 'forbidden' }, 403);
  if (url.pathname === '/v1/pro') {
    /* PRO content gate: the app never reads pro_content directly any more. We check the
       caller's own token against get_my_pro first, and only then fetch the rows for them. */
    const auth = req.headers.get('authorization') || '';
    if (!auth) return json(env, req, { error: 'auth' }, 401);
    const who = await sha(auth);
    if ((await bump(env, 'p:' + who)) > PRO_RL_HOUR) return json(env, req, { error: 'too many requests' }, 429);
    let until = null;
    try {
      const r = await fetch(SUPA + '/rest/v1/rpc/get_my_pro', { method: 'POST', headers: { apikey: DOCTOR_KEY, authorization: auth, 'content-type': 'application/json' }, body: '{}' });
      if (r.ok) until = await r.json();
    } catch (e) { until = null; }
    const pro = typeof until === 'string' && new Date(until).getTime() > Date.now();
    if (!pro) return json(env, req, { error: 'pro_required' }, 403);
    const qs = url.search || '';
    const pr = await fetch(SUPA + '/rest/v1/pro_content' + qs, { headers: { apikey: DOCTOR_KEY, authorization: auth } });
    const out = await pr.text();
    return new Response(out, { status: pr.status, headers: { ...cors(env, req), 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
  }
  if (url.pathname === '/v1/coach') {
    /* gym assistant proxy. Defense in depth for the data boundary: the body is REBUILT here from
       the typed question and the last 4 chat turns only. Whatever else a client sends (profile,
       plan, weight, ids...) is dropped before it reaches Supabase, and so before any model provider. */
    const ip = req.headers.get('CF-Connecting-IP') || 'unknown';
    const auth = req.headers.get('authorization') || '';
    const who = auth ? await sha(auth) : '';
    if ((await bump(env, 'ip:' + ip)) > DOCTOR_RL_IP) return json(env, req, { error: 'too many requests' }, 429);
    if (who && (await bump(env, 't:' + who)) > DOCTOR_RL_HOUR) return json(env, req, { error: 'too many requests' }, 429);
    let inb; try { inb = JSON.parse((await req.text()).slice(0, 4000)); } catch (e) { return json(env, req, { error: 'bad request' }, 400); }
    const q = typeof (inb && inb.q) === 'string' ? inb.q.slice(0, 300) : '';
    if (!q) return json(env, req, { error: 'bad request' }, 400);
    const hist = (Array.isArray(inb.hist) ? inb.hist.slice(-4) : []).map((m) => ({ role: m && m.role === 'model' ? 'model' : 'user', text: typeof (m && m.text) === 'string' ? m.text.slice(0, 400) : '' }));
    const r = await fetch(SUPA + '/functions/v1/coach', {
      method: 'POST',
      headers: { 'content-type': 'application/json', apikey: DOCTOR_KEY, authorization: auth },
      body: JSON.stringify({ q, hist }),
    });
    const out = await r.text();
    const h = { ...cors(env, req), 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Doc-Remaining': r.headers.get('x-doc-remaining') || '', 'X-Doc-Safe': r.headers.get('x-doc-safe') || '' };
    return new Response(out, { status: r.status, headers: h });
  }
  if (url.pathname === '/v1/doctor') {
    /* server-to-server proxy: the app talks to us, we talk to the doctor function.
       No CORS in the middle, the user's own token is forwarded so its quota still applies. */
    const ip = req.headers.get('CF-Connecting-IP') || 'unknown';
    const auth = req.headers.get('authorization') || '';
    /* the counter key is a hash of the whole token: editing the payload to dodge the
       per-account limit changes the token, so it just makes a new (single) bucket instead */
    const who = auth ? await sha(auth) : '';
    if ((await bump(env, 'ip:' + ip)) > DOCTOR_RL_IP) return json(env, req, { error: 'too many requests' }, 429);
    if (who && (await bump(env, 't:' + who)) > DOCTOR_RL_HOUR) return json(env, req, { error: 'too many requests' }, 429);
    const body = await req.text();
    if (!body || body.length > 4000) return json(env, req, { error: 'bad request' }, 400);
    const r = await fetch(DOCTOR_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json', apikey: DOCTOR_KEY, authorization: auth },
      body,
    });
    const out = await r.text();
    const h = { ...cors(env, req), 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Doc-Remaining': r.headers.get('x-doc-remaining') || '', 'X-Doc-Safe': r.headers.get('x-doc-safe') || '' };
    return new Response(out, { status: r.status, headers: h });
  }
  if ((await bump(env, 's:' + ipEarly)) > RL_SUBS) return json(env, req, { error: 'too many requests' }, 429);
  let b; try { b = JSON.parse(await req.text().then((t) => t.slice(0, 4000))); } catch (e) { return json(env, req, { error: 'bad json' }, 400); }
  if (!validSub(b.sub)) return json(env, req, { error: 'bad subscription' }, 400);
  const id = await sha(b.sub.endpoint), now = Math.floor(Date.now() / 1000);

  if (url.pathname === '/v1/off') {
    /* capability check: caller must hold the subscription's own auth secret */
    const r = await env.DB.prepare('SELECT auth FROM subs WHERE id=?').bind(id).first();
    if (r && r.auth === b.sub.keys.auth) { await env.DB.batch([env.DB.prepare('DELETE FROM rules WHERE sub_id=?').bind(id), env.DB.prepare('DELETE FROM subs WHERE id=?').bind(id)]); }
    return json(env, req, { ok: true });
  }
  if (url.pathname === '/v1/test') {
    const r = await sendPush(b.sub, payload('test', b.lang), vapid(env), { ttl: 120, urgency: 'high' });
    return json(env, req, { ok: r.ok, status: r.status });
  }
  if (url.pathname === '/v1/sync') {
    const tz = validTz(b.tz) ? b.tz : 'Africa/Cairo', lang = b.lang === 'en' ? 'en' : 'ar';
    const have = await env.DB.prepare('SELECT auth FROM subs WHERE id=?').bind(id).first();
    if (have && have.auth !== b.sub.keys.auth) return json(env, req, { error: 'forbidden' }, 403);
    const rules = [];
    const w = b.rules && b.rules.workout, g = b.rules && b.rules.weigh;
    if (w && w.on && validTime(w.time)) rules.push(['workout', w.time, null]);
    if (g && g.on && validTime(g.time) && Number.isInteger(g.day) && g.day >= 0 && g.day <= 6) rules.push(['weigh', g.time, g.day]);
    const stmts = [env.DB.prepare('INSERT INTO subs(id,endpoint,p256dh,auth,tz,lang,created,updated) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET tz=excluded.tz,lang=excluded.lang,updated=excluded.updated,p256dh=excluded.p256dh').bind(id, b.sub.endpoint, b.sub.keys.p256dh, b.sub.keys.auth, tz, lang, now, now),
      env.DB.prepare('DELETE FROM rules WHERE sub_id=? AND kind NOT IN (' + (rules.map(() => '?').join(',') || "''") + ')').bind(id, ...rules.map((r) => r[0]))];
    for (const [kind, hhmm, dow] of rules) {
      const skip = (kind === 'workout' && b.trained) ? localDay(tz, now * 1000) : null;
      stmts.push(env.DB.prepare('INSERT INTO rules(sub_id,kind,hhmm,dow,next_at,skip_day) VALUES(?,?,?,?,?,?) ON CONFLICT(sub_id,kind) DO UPDATE SET hhmm=excluded.hhmm,dow=excluded.dow,next_at=excluded.next_at,skip_day=COALESCE(excluded.skip_day,rules.skip_day)').bind(id, kind, hhmm, dow, nextAt(tz, hhmm, dow, now), skip));
    }
    await env.DB.batch(stmts);
    return json(env, req, { ok: true, rules: rules.length });
  }
  return json(env, req, { error: 'not found' }, 404);
}

async function cron(env) {
  const now = Math.floor(Date.now() / 1000);
  const due = await env.DB.prepare('SELECT r.sub_id,r.kind,r.hhmm,r.dow,r.next_at,r.skip_day,r.last_sent,s.endpoint,s.p256dh,s.auth,s.tz,s.lang FROM rules r JOIN subs s ON s.id=r.sub_id WHERE r.next_at<=? ORDER BY r.next_at LIMIT 100').bind(now).all();
  for (const r of due.results || []) {
    const late = now - r.next_at > 6 * 3600;                 /* missed by hours: do not send stale reminders */
    const skip = r.skip_day && r.skip_day === localDay(r.tz, r.next_at * 1000);
    let gone = false;
    let sent = false;
    if (!late && !skip) {
      /* daily cap: never more than PUSH_DAY_CAP reminders in one local day for this subscription */
      const day = localDay(r.tz, r.next_at * 1000);
      let n = 0;
      try {
        const row = await env.DB.prepare('SELECT n FROM sent_day WHERE sub_id=? AND day=?').bind(r.sub_id, day).first();
        n = (row && row.n) || 0;
      } catch (e) {}
      if (n < PUSH_DAY_CAP) {
        try {
          const x = await sendPush({ endpoint: r.endpoint, keys: { p256dh: r.p256dh, auth: r.auth } }, payload(r.kind, r.lang), vapid(env), { ttl: 3600 });
          gone = x.gone; sent = true;
        } catch (e) {}
      }
      if (sent) {
        try {
          await env.DB.prepare('INSERT INTO sent_day(sub_id,day,n) VALUES(?,?,1) ON CONFLICT(sub_id,day) DO UPDATE SET n=sent_day.n+1').bind(r.sub_id, day).run();
        } catch (e) {}
      }
    }
    if (gone) { await env.DB.batch([env.DB.prepare('DELETE FROM rules WHERE sub_id=?').bind(r.sub_id), env.DB.prepare('DELETE FROM subs WHERE id=?').bind(r.sub_id)]); continue; }
    await env.DB.prepare('UPDATE rules SET next_at=?, last_sent=? WHERE sub_id=? AND kind=?').bind(nextAt(r.tz, r.hhmm, r.dow, now), sent ? now : (late || skip ? null : r.last_sent || null), r.sub_id, r.kind).run();
  }
}

export default {
  async fetch(req, env) { try { return await handle(req, env); } catch (e) { return json(env, req, { error: 'server error' }, 500); } },
  async scheduled(event, env, ctx) { ctx.waitUntil(cron(env)); }
};
