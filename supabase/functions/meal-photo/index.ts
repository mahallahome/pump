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

const PROMPT = `You look at one photo of a meal, mostly Egyptian food. Return JSON only.
Rules:
- The first item is always the main dish as it is eaten (for example كشري، رز بالخلطة، فول مدمس، فراخ مشوية).
- Then list every separate component you can actually see on the plate: sauce, salad, pickles, fried onions, bread, drink.
- Never merge two components into one name, and never list the same component twice.
- Keep the same level of detail every time: a main dish plus two sides is three items. Do not stop early and do not pad.
- name_ar is a short Egyptian Arabic name (كشري، صلصة كشري، دقة، بصل مقلي، حمص، عدس، رز، فراخ مشوية، سلطة بلدي، طحينة، عيش بلدي).
- name_en is a plain English name for the same dish.
- grams is a realistic weight of the portion in the photo, from 10 to 1500.
- If the photo has no food at all, return an empty items list with not_food true.`;

const SCHEMA = {
  type: 'object',
  properties: {
    items: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name_ar: { type: 'string' },
          name_en: { type: 'string' },
          grams: { type: 'number' },
        },
        required: ['name_ar', 'name_en', 'grams'],
      },
    },
    confidence: { type: 'string', enum: ['low', 'medium', 'high'] },
    not_food: { type: 'boolean' },
  },
  required: ['items', 'confidence', 'not_food'],
};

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

  /* Google returns 503 "high demand" in spikes. Retry a couple of times before telling the member. */
  const ask = () => fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': GKEY },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: PROMPT }, { inlineData: { mimeType: mime, data: img } }] }],
        generationConfig: { temperature: 0, maxOutputTokens: 600, responseMimeType: 'application/json', responseSchema: SCHEMA },
      }),
      signal: AbortSignal.timeout(25000),
    },
  ).catch(() => new Response('timeout', { status: 503 }));

  let res = await ask();
  for (const wait of [1200, 2600]) {
    if (res.ok || ![429, 500, 502, 503, 504].includes(res.status)) break;
    try { await res.body?.cancel(); } catch { /* ignore */ }
    await new Promise((r) => setTimeout(r, wait));
    res = await ask();
  }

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
