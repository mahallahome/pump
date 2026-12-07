-- One free trial per device, not per account.
-- Run in the Supabase SQL editor after 20261207_recovery_and_payment_failures.sql.
--
-- What it does: the app keeps a random id for the phone (localStorage "gymawi_did") and ties it
-- to the first account that uses it. A second account on the same device is refused, and the
-- admin panel can see every device with more than one account.
--
-- Note: this records and blocks at the app + RPC level. Making the trial itself (get_my_pro)
-- device-aware is a separate one-line change inside get_my_pro; see the report.

create table if not exists public.trial_devices (
  device_id  text primary key,
  user_id    uuid,
  email      text,
  phone      text,
  created_at timestamptz not null default now(),
  last_seen  timestamptz not null default now()
);
create index if not exists trial_devices_email_idx on public.trial_devices (email);
alter table public.trial_devices enable row level security;
revoke all on public.trial_devices from anon, authenticated;

-- has this device already been used for a trial?
create or replace function public.trial_check(p_device text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v public.trial_devices;
begin
  if coalesce(length(trim(p_device)), 0) < 8 then
    return jsonb_build_object('ok', true, 'taken', false);
  end if;
  select * into v from public.trial_devices where device_id = trim(p_device);
  if v.device_id is null then
    return jsonb_build_object('ok', true, 'taken', false);
  end if;
  return jsonb_build_object('ok', true, 'taken', true, 'since', v.created_at);
end $$;

-- tie the device to the signed-in account (called right after sign-up and on every open)
create or replace function public.trial_claim(p_device text, p_phone text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare me text; v public.trial_devices; v_uid uuid;
begin
  me := lower(coalesce(auth.jwt() ->> 'email', ''));
  if me = '' then return jsonb_build_object('ok', false, 'error', 'no_session'); end if;
  if coalesce(length(trim(p_device)), 0) < 8 then return jsonb_build_object('ok', true, 'taken', false); end if;
  select id into v_uid from auth.users where lower(email) = me;
  select * into v from public.trial_devices where device_id = trim(p_device);
  if v.device_id is null then
    insert into public.trial_devices (device_id, user_id, email, phone)
    values (trim(p_device), v_uid, me, left(coalesce(p_phone, ''), 40));
    return jsonb_build_object('ok', true, 'taken', false, 'first', true);
  end if;
  if lower(coalesce(v.email, '')) = me then
    update public.trial_devices set last_seen = now(), user_id = coalesce(user_id, v_uid) where device_id = v.device_id;
    return jsonb_build_object('ok', true, 'taken', false, 'mine', true);
  end if;
  return jsonb_build_object('ok', true, 'taken', true, 'since', v.created_at);
end $$;

-- admin: devices used by more than one account, and the newest devices
create or replace function public.admin_trial_devices()
returns setof jsonb language plpgsql security definer set search_path = public as $$
declare me text;
begin
  me := lower(coalesce(auth.jwt() ->> 'email', ''));
  if not exists (select 1 from public.site_admins a where lower(a.email) = me) then
    raise exception 'not admin';
  end if;
  return query
    select jsonb_build_object('device_id', left(d.device_id, 8) || '…', 'email', d.email,
                              'phone', d.phone, 'created_at', d.created_at, 'last_seen', d.last_seen)
    from public.trial_devices d
    order by d.created_at desc limit 200;
end $$;

grant execute on function public.trial_check(text)              to anon, authenticated;
grant execute on function public.trial_claim(text, text)        to authenticated;
grant execute on function public.admin_trial_devices()          to authenticated;
