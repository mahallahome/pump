-- supabase/migrations/20261204_doctor_usage.sql
-- Quota counters for the Gymawy nutrition doctor.
-- Only the service role (the doctor Edge Function) may touch these.
-- No message text is stored here: one row per user per day with a count.

create table if not exists public.doctor_usage (
  user_id uuid not null,
  day     date not null default ((now() at time zone 'utc')::date),
  n       int  not null default 0,
  primary key (user_id, day)
);

create table if not exists public.doctor_global (
  day date primary key,
  n   int  not null default 0
);

alter table public.doctor_usage  enable row level security;
alter table public.doctor_global enable row level security;
-- no policies on purpose: anon and authenticated get nothing; service role bypasses RLS

-- Atomic "take one message" that also enforces a whole-app daily ceiling,
-- so a bug or an abuser cannot run up the API bill.
create or replace function public.doctor_consume(p_uid uuid, p_limit int, p_global int)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  d date := (now() at time zone 'utc')::date;
  used int;
  gused int;
begin
  insert into public.doctor_global(day, n) values (d, 1)
    on conflict (day) do update set n = public.doctor_global.n + 1
    returning n into gused;

  if gused > p_global then
    update public.doctor_global set n = n - 1 where day = d;
    return jsonb_build_object('allowed', false, 'reason', 'global', 'remaining', 0);
  end if;

  insert into public.doctor_usage(user_id, day, n) values (p_uid, d, 1)
    on conflict (user_id, day) do update set n = public.doctor_usage.n + 1
    returning n into used;

  if used > p_limit then
    update public.doctor_usage set n = n - 1 where user_id = p_uid and day = d;
    update public.doctor_global set n = n - 1 where day = d;
    return jsonb_build_object('allowed', false, 'reason', 'user', 'used', used - 1,
                              'limit', p_limit, 'remaining', 0);
  end if;

  return jsonb_build_object('allowed', true, 'used', used, 'limit', p_limit,
                            'remaining', greatest(0, p_limit - used));
end $$;

revoke all on function public.doctor_consume(uuid, int, int) from public;
revoke all on function public.doctor_consume(uuid, int, int) from anon;
revoke all on function public.doctor_consume(uuid, int, int) from authenticated;
grant execute on function public.doctor_consume(uuid, int, int) to service_role;

-- housekeeping: counters are tiny, but drop anything older than 60 days
create or replace function public.doctor_usage_prune()
returns void language sql security definer set search_path = public as $$
  delete from public.doctor_usage  where day < ((now() at time zone 'utc')::date - 60);
  delete from public.doctor_global where day < ((now() at time zone 'utc')::date - 60);
$$;
revoke all on function public.doctor_usage_prune() from public, anon, authenticated;
