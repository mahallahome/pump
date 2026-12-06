-- Password recovery without email or SMS + a log of failed payment attempts.
-- Run this whole file in the Supabase SQL editor.
--
-- How recovery works (same shape as the manual payment flow):
--   1. the member types their mobile number (or email) on "نسيت كلمة السر"  -> recovery_request
--   2. the request shows up in /admin, the admin presses "إصدار كود استرجاع" -> admin_recovery_issue
--   3. the member types the 6-digit code + a new password                  -> recovery_apply
-- The code is valid for 24 hours and works once. No email, no SMS.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- recovery --
create table if not exists public.password_recovery (
  id         uuid primary key default gen_random_uuid(),
  handle     text not null,
  email      text not null,
  user_id    uuid,
  status     text not null default 'new',   -- new | issued | used
  code       text,
  created_at timestamptz not null default now(),
  issued_at  timestamptz,
  used_at    timestamptz
);
create index if not exists password_recovery_created_idx on public.password_recovery (created_at desc);
alter table public.password_recovery enable row level security;
revoke all on public.password_recovery from anon, authenticated;

-- phone digits or an email -> the account email
create or replace function public.pump_emails_for(p_handle text)
returns setof text language sql stable as $$
  with d as (select regexp_replace(coalesce(p_handle, ''), '[^0-9]', '', 'g') as digits,
                    lower(trim(coalesce(p_handle, ''))) as raw)
  select distinct u.email
  from auth.users u, d
  where (d.raw like '%@%' and u.email = d.raw)
     or (d.raw not like '%@%' and length(d.digits) >= 8 and (
            u.email = d.digits || '@phone.pump'
         or u.email = '0' || d.digits || '@phone.pump'
         or u.email = '20' || ltrim(d.digits, '0') || '@phone.pump'
         or u.email = ltrim(d.digits, '0') || '@phone.pump'))
  limit 1;
$$;
revoke all on function public.pump_emails_for(text) from anon, authenticated;

-- the member asks for a recovery code
create or replace function public.recovery_request(p_handle text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_email text; v_uid uuid; v_n int; v_id uuid;
begin
  select email into v_email from public.pump_emails_for(p_handle) limit 1;
  if v_email is null then
    return jsonb_build_object('ok', false, 'error', 'not_found');
  end if;
  select count(*) into v_n from public.password_recovery
   where email = v_email and created_at > now() - interval '1 day';
  if v_n >= 3 then
    return jsonb_build_object('ok', false, 'error', 'too_many');
  end if;
  select id into v_uid from auth.users where email = v_email;
  insert into public.password_recovery (handle, email, user_id)
  values (trim(p_handle), v_email, v_uid) returning id into v_id;
  return jsonb_build_object('ok', true, 'id', v_id);
end $$;

-- the member sends the code + the new password
create or replace function public.recovery_apply(p_handle text, p_code text, p_newpass text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare r public.password_recovery;
begin
  if length(coalesce(p_newpass, '')) < 6 then
    return jsonb_build_object('ok', false, 'error', 'weak');
  end if;
  select * into r from public.password_recovery
   where status = 'issued' and code = trim(p_code)
     and email in (select email from public.pump_emails_for(p_handle))
   order by issued_at desc limit 1;
  if r.id is null then
    return jsonb_build_object('ok', false, 'error', 'bad_code');
  end if;
  if r.issued_at < now() - interval '24 hours' then
    update public.password_recovery set status = 'used', used_at = now() where id = r.id;
    return jsonb_build_object('ok', false, 'error', 'expired');
  end if;
  update auth.users
     set encrypted_password = crypt(p_newpass, gen_salt('bf')), updated_at = now()
   where id = r.user_id;
  update public.password_recovery set status = 'used', used_at = now() where id = r.id;
  return jsonb_build_object('ok', true);
end $$;

-- admin: list the requests, then issue a code
create or replace function public.admin_recovery_list()
returns setof jsonb language plpgsql security definer set search_path = public as $$
declare me text;
begin
  me := lower(coalesce(auth.jwt() ->> 'email', ''));
  if not exists (select 1 from public.site_admins a where lower(a.email) = me) then
    raise exception 'not admin';
  end if;
  return query
    select jsonb_build_object('id', r.id, 'handle', r.handle, 'email', r.email,
                              'status', r.status, 'code', r.code,
                              'created_at', r.created_at, 'issued_at', r.issued_at)
    from public.password_recovery r
    where r.created_at > now() - interval '14 days'
    order by r.created_at desc limit 100;
end $$;

create or replace function public.admin_recovery_issue(p_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare me text; v_code text; r public.password_recovery;
begin
  me := lower(coalesce(auth.jwt() ->> 'email', ''));
  if not exists (select 1 from public.site_admins a where lower(a.email) = me) then
    raise exception 'not admin';
  end if;
  select * into r from public.password_recovery where id = p_id;
  if r.id is null then return jsonb_build_object('ok', false, 'error', 'missing'); end if;
  v_code := lpad((100000 + floor(random() * 900000))::int::text, 6, '0');
  update public.password_recovery
     set code = v_code, status = 'issued', issued_at = now()
   where id = p_id;
  return jsonb_build_object('ok', true, 'code', v_code, 'email', r.email);
end $$;

-- ------------------------------------------------------- failed payments ---
create table if not exists public.payment_failures (
  id         uuid primary key default gen_random_uuid(),
  email      text,
  days       int,
  amount     int,
  reason     text,
  detail     text,
  created_at timestamptz not null default now()
);
create index if not exists payment_failures_created_idx on public.payment_failures (created_at desc);
alter table public.payment_failures enable row level security;
revoke all on public.payment_failures from anon, authenticated;

create or replace function public.log_payment_failure(p_email text, p_days int, p_amount int, p_reason text, p_detail text default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  insert into public.payment_failures (email, days, amount, reason, detail)
  values (left(coalesce(p_email, ''), 200), p_days, p_amount, left(coalesce(p_reason, ''), 60), left(coalesce(p_detail, ''), 500));
end $$;

create or replace function public.admin_payment_failures()
returns setof jsonb language plpgsql security definer set search_path = public as $$
declare me text;
begin
  me := lower(coalesce(auth.jwt() ->> 'email', ''));
  if not exists (select 1 from public.site_admins a where lower(a.email) = me) then
    raise exception 'not admin';
  end if;
  return query
    select jsonb_build_object('id', f.id, 'email', f.email, 'days', f.days, 'amount', f.amount,
                              'reason', f.reason, 'detail', f.detail, 'created_at', f.created_at)
    from public.payment_failures f
    where f.created_at > now() - interval '30 days'
    order by f.created_at desc limit 200;
end $$;

grant execute on function public.recovery_request(text)                              to anon, authenticated;
grant execute on function public.recovery_apply(text, text, text)                   to anon, authenticated;
grant execute on function public.log_payment_failure(text, int, int, text, text)    to anon, authenticated;
grant execute on function public.admin_recovery_list()                              to authenticated;
grant execute on function public.admin_recovery_issue(uuid)                         to authenticated;
grant execute on function public.admin_payment_failures()                           to authenticated;

-- a rejected payment request is logged automatically, whoever rejects it
create or replace function public.pump_log_rejected_payment()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'rejected' and coalesce(old.status, '') <> 'rejected' then
    insert into public.payment_failures (email, days, amount, reason, detail)
    values (new.email, new.days,
            case new.days when 30 then 199 when 365 then 1199 else null end,
            'rejected', coalesce(to_jsonb(new)->>'note', ''));
  end if;
  return new;
end $$;

drop trigger if exists payment_requests_rejected_log on public.payment_requests;
create trigger payment_requests_rejected_log
after update on public.payment_requests
for each row execute function public.pump_log_rejected_payment();
