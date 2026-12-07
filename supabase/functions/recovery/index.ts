// supabase/functions/recovery/index.ts — password recovery without email or SMS.
// Deploy:  supabase functions deploy recovery
// No secrets to set: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided to every
// Edge Function by Supabase.
//
// Why a function and not a SQL update: the new password is written through GoTrue's own
// admin API (auth.admin.updateUserById), so GoTrue hashes it exactly the way it expects.
// Nothing ever writes auth.users.encrypted_password by hand.
//
// Called from the app as: POST {handle, code, newpass}
// The row itself (which account, which code, when it was issued) is created by the SQL in
// supabase/migrations/20261207_recovery_and_payment_failures.sql and issued by the admin panel.

import { createClient } from 'npm:@supabase/supabase-js@2';

const ALLOW = [
  'https://pump-app.pages.dev',
  'https://mahallahome.github.io',
  'https://gymawy.github.io',
  'http://localhost:8099',
  'http://127.0.0.1:8099',
];

/* every preview branch gets its own <branch>.pump-app.pages.dev origin, so the
   allow-list also matches that shape instead of only the exact production URL */
const PREVIEW = /^https:\/\/[a-z0-9-]+\.pump-app\.pages\.dev$/;

function cors(req: Request) {
  const o = req.headers.get('origin') || '';
  const ok = ALLOW.includes(o) || PREVIEW.test(o);
  return {
    'Access-Control-Allow-Origin': ok ? o : ALLOW[0],
    'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
}

function json(body: unknown, status = 200, req?: Request) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...(req ? cors(req) : {}) },
  });
}

/* the same four shapes the SQL tries: full digits, with a leading 0, with 20, without 0 */
function emailsFor(handle: string): string[] {
  const raw = String(handle || '').trim().toLowerCase();
  if (!raw) return [];
  if (raw.includes('@')) return [raw];
  const digits = raw.replace(/[^0-9]/g, '');
  if (digits.length < 8) return [];
  const out = new Set<string>();
  out.add(digits + '@phone.pump');
  out.add('0' + digits + '@phone.pump');
  out.add('20' + digits.replace(/^0+/, '') + '@phone.pump');
  out.add(digits.replace(/^0+/, '') + '@phone.pump');
  return [...out];
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors(req) });
  if (req.method !== 'POST') return json({ ok: false, error: 'method' }, 405, req);

  let body: { handle?: string; code?: string; newpass?: string };
  try { body = await req.json(); } catch { return json({ ok: false, error: 'body' }, 400, req); }

  const handle = String(body.handle || '').trim();
  const code = String(body.code || '').trim();
  const newpass = String(body.newpass || '');
  if (code.length !== 6) return json({ ok: false, error: 'bad_code' }, 200, req);
  if (newpass.length < 6) return json({ ok: false, error: 'weak' }, 200, req);

  const url = Deno.env.get('SUPABASE_URL')!;
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const db = createClient(url, key, { auth: { persistSession: false } });

  const emails = emailsFor(handle);
  if (!emails.length) return json({ ok: false, error: 'bad_code' }, 200, req);

  const { data: row, error } = await db
    .from('password_recovery')
    .select('id, email, user_id, status, code, issued_at, tries')
    .eq('code', code)
    .eq('status', 'issued')
    .in('email', emails)
    .order('issued_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) return json({ ok: false, error: 'server', detail: error.message }, 200, req);

  /* wrong code: count it against the newest issued request for this member.
     5 wrong attempts cancel the request; after that a new one has to be requested. */
  if (!row) {
    const { data: latest } = await db
      .from('password_recovery')
      .select('id, tries')
      .eq('status', 'issued')
      .in('email', emails)
      .order('issued_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    if (latest) {
      const tries = (latest.tries || 0) + 1;
      if (tries >= 5) {
        await db.from('password_recovery').update({ status: 'canceled', tries }).eq('id', latest.id);
        return json({ ok: false, error: 'too_many_tries' }, 200, req);
      }
      await db.from('password_recovery').update({ tries }).eq('id', latest.id);
      return json({ ok: false, error: 'bad_code', tries_left: 5 - tries }, 200, req);
    }
    return json({ ok: false, error: 'bad_code' }, 200, req);
  }

  const issued = row.issued_at ? new Date(row.issued_at as string).getTime() : 0;
  if (!issued || Date.now() - issued > 24 * 60 * 60 * 1000) {
    await db.from('password_recovery').update({ status: 'used', used_at: new Date().toISOString() }).eq('id', row.id);
    return json({ ok: false, error: 'expired' }, 200, req);
  }

  let userId = (row.user_id as string | null) || null;
  if (!userId) {
    const { data: list } = await db.auth.admin.listUsers();
    const hit = (list?.users || []).find((u) => (u.email || '').toLowerCase() === String(row.email).toLowerCase());
    userId = hit?.id || null;
  }
  if (!userId) return json({ ok: false, error: 'not_found' }, 200, req);

  const { error: upErr } = await db.auth.admin.updateUserById(userId, { password: newpass });
  if (upErr) return json({ ok: false, error: 'server', detail: upErr.message }, 200, req);

  await db.from('password_recovery').update({ status: 'used', used_at: new Date().toISOString() }).eq('id', row.id);
  return json({ ok: true }, 200, req);
});
