-- Activation codes: an admin-issued code that adds days to a member's subscription.
-- Run in the Supabase SQL editor. NOT applied yet — this is for review.
--
-- Rules:
--   * a code belongs to one plan (30 or 365 days) and is used exactly once;
--   * it has an expiry date (codes.expires_at) after which it cannot be used;
--   * using it extends the current paid period, it never shortens or replaces it;
--   * the app gets back the new end date so the screen can say
--     «تم التفعيل، باقتك بقت تنتهي في …».
--
-- The pro period itself lives behind public.get_my_pro_info(), which returns
-- until / trial_until / paid_until. This migration needs the table and column that
-- hold the paid expiry so the extension writes to the same place the app reads.
-- Until that is confirmed it raises 'pro_store_unknown' instead of guessing.

create extension if not exists pgcrypto;

-- 1) columns the admin panel needs on the existing codes table
alter table public.codes add column if not exists expires_at timestamptz;
alter table public.codes add column if not exists used_by uuid;
alter table public.codes add column if not exists used_at timestamptz;
alter table public.codes add column if not exists plan_days int;
update public.codes set plan_days = days where plan_days is null;

-- 2) a code is valid only once, and only before its expiry
--    (a plain index, not unique, so the migration cannot fail on old duplicate rows;
--     the row lock + status check in activate_code is what stops a second use)
create index if not exists codes_hash_idx on public.codes (code_hash);

-- 3) extend the paid period by N days from max(now(), current end)
--    Replace the body of this function with the real pro table/column once confirmed.
create or replace function public.pump_extend_pro(p_uid uuid, p_days int)
returns timestamptz language plpgsql security definer set search_path = public as $$
declare v_end timestamptz;
begin
  raise exception 'pro_store_unknown';
end $$;
revoke all on function public.pump_extend_pro(uuid, int) from anon, authenticated;

-- 4) the call the app makes
create or replace function public.activate_code(p_code text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  me text; v_uid uuid; v_row public.codes; v_new timestamptz; v_hash text;
begin
  me := lower(coalesce(auth.jwt() ->> 'email', ''));
  if me = '' then
    return jsonb_build_object('ok', false, 'error', 'no_session');
  end if;

  if coalesce(length(trim(p_code)), 0) < 6 then
    return jsonb_build_object('ok', false, 'error', 'bad_code');
  end if;

  v_hash := encode(digest(upper(regexp_replace(trim(p_code), '[^A-Za-z0-9]', '', 'g')), 'sha256'), 'hex');

  select id into v_uid from auth.users where lower(email) = me;
  if v_uid is null then
    return jsonb_build_object('ok', false, 'error', 'no_session');
  end if;

  -- lock the row so two taps cannot both succeed
  select * into v_row from public.codes
   where code_hash = v_hash
   for update;

  if v_row.id is null then
    return jsonb_build_object('ok', false, 'error', 'bad_code');
  end if;
  if v_row.status is distinct from 'new' then
    return jsonb_build_object('ok', false, 'error', 'used');
  end if;
  if v_row.expires_at is not null and v_row.expires_at < now() then
    return jsonb_build_object('ok', false, 'error', 'expired');
  end if;

  v_new := public.pump_extend_pro(v_uid, coalesce(v_row.plan_days, v_row.days, 30));

  update public.codes
     set status = 'used', used_at = now(), used_by = v_uid
   where id = v_row.id;

  return jsonb_build_object('ok', true, 'days', coalesce(v_row.plan_days, v_row.days, 30), 'until', v_new);
exception
  when others then
    return jsonb_build_object('ok', false, 'error', sqlerrm);
end $$;

revoke all on function public.activate_code(text) from anon;
grant execute on function public.activate_code(text) to authenticated;

-- 5) admin: issue a code for a confirmed payment (called from admin.html with the admin session)
create or replace function public.issue_code(p_days int, p_note text default null, p_expires_in_days int default 30)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_code text; v_admin boolean;
begin
  select exists (select 1 from public.site_admins a where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email',''))) into v_admin;
  if not v_admin then
    return jsonb_build_object('ok', false, 'error', 'not_admin');
  end if;
  if p_days not in (30, 365) then
    return jsonb_build_object('ok', false, 'error', 'bad_plan');
  end if;

  v_code := 'PUMP-' || upper(substr(encode(gen_random_bytes(9), 'base64'), 1, 12));
  v_code := replace(replace(replace(v_code, '/', 'X'), '+', 'Y'), '=', '');

  insert into public.codes (code_hash, days, plan_days, note, status, expires_at)
  values (encode(digest(upper(regexp_replace(v_code, '[^A-Za-z0-9]', '', 'g')), 'sha256'), 'hex'),
          p_days, p_days, p_note, 'new', now() + make_interval(days => greatest(coalesce(p_expires_in_days, 30), 1)));

  -- the plain code is shown to the admin once and never stored
  return jsonb_build_object('ok', true, 'code', v_code, 'days', p_days);
end $$;
revoke all on function public.issue_code(int, text, int) from anon;
grant execute on function public.issue_code(int, text, int) to authenticated;
