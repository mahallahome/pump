-- 20261211_coach_chat.sql
-- "مدربي" as a real model chat: threads, messages, a server-side profile,
-- and quota counters. Everything is service-role only except reading your own thread.
--
-- Why a profile table: the app keeps the plan on the phone (localStorage) and only
-- pump_backups has an optional copy. The coach function reads the profile itself on
-- every turn, so the phone sends the message only. The profile is written once
-- (first time the chat opens, or when the member changes their plan) and then read
-- server-side. Values are clamped in the function before they get here.

create table if not exists public.member_profile (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  sex        text check (sex in ('m','f')),
  age        int  check (age between 13 and 90),
  height_cm  int  check (height_cm between 120 and 230),
  weight_kg  numeric(5,1) check (weight_kg between 30 and 300),
  goal       text check (goal in ('cut','keep','bulk')),
  activity   text,
  level      text,
  days       int  check (days between 1 and 7),
  injuries   text,
  targets    jsonb,
  weights    jsonb,
  source     text not null default 'app',
  updated_at timestamptz not null default now()
);

create table if not exists public.coach_threads (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  title       text,
  summary     text,
  facts       jsonb not null default '{}'::jsonb,
  msg_count   int not null default 0,
  summed_upto int not null default 0,
  created_at  timestamptz not null default now(),
  last_msg_at timestamptz not null default now()
);
create index if not exists coach_threads_user_idx on public.coach_threads (user_id, last_msg_at desc);

create table if not exists public.coach_messages (
  id         bigserial primary key,
  thread_id  uuid not null references public.coach_threads (id) on delete cascade,
  user_id    uuid not null,
  role       text not null check (role in ('user','model')),
  body       text not null,
  tin        int,
  tout       int,
  model      text,
  created_at timestamptz not null default now()
);
create index if not exists coach_messages_thread_idx on public.coach_messages (thread_id, id);

create table if not exists public.coach_usage (
  user_id uuid not null,
  day     date not null default ((now() at time zone 'utc')::date),
  n       int  not null default 0,
  primary key (user_id, day)
);

create table if not exists public.coach_hourly (
  user_id uuid not null,
  hr      timestamptz not null,
  n       int  not null default 0,
  primary key (user_id, hr)
);

create table if not exists public.coach_global (
  day date primary key,
  n   int  not null default 0
);

alter table public.member_profile  enable row level security;
alter table public.coach_threads   enable row level security;
alter table public.coach_messages  enable row level security;
alter table public.coach_usage     enable row level security;
alter table public.coach_hourly    enable row level security;
alter table public.coach_global    enable row level security;

-- profile and counters: no policies on purpose (service role only)
-- the member may read their own thread and messages (history on a new device)
drop policy if exists coach_threads_own_read on public.coach_threads;
create policy coach_threads_own_read on public.coach_threads
  for select using (auth.uid() = user_id);

drop policy if exists coach_messages_own_read on public.coach_messages;
create policy coach_messages_own_read on public.coach_messages
  for select using (auth.uid() = user_id);

revoke all on public.member_profile from anon, authenticated;
revoke all on public.coach_usage    from anon, authenticated;
revoke all on public.coach_hourly   from anon, authenticated;
revoke all on public.coach_global   from anon, authenticated;
revoke all on public.coach_threads  from anon;
revoke all on public.coach_messages from anon;
grant select on public.coach_threads  to authenticated;
grant select on public.coach_messages to authenticated;

-- One message, atomically, with three ceilings:
--   per member per day, per member per hour, and the whole app per day.
-- The app ceiling is what stops the chat from eating the project's free-tier
-- allowance in one morning and leaving everybody else with nothing.
create or replace function public.coach_consume(
  p_uid uuid, p_limit int, p_hour_limit int, p_global int
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  d date := (now() at time zone 'utc')::date;
  h timestamptz := date_trunc('hour', now());
  used int;
  hused int;
  gused int;
begin
  insert into public.coach_global (day, n) values (d, 1)
    on conflict (day) do update set n = public.coach_global.n + 1
    returning n into gused;
  if gused > p_global then
    update public.coach_global set n = n - 1 where day = d;
    return jsonb_build_object('allowed', false, 'reason', 'global', 'remaining', 0);
  end if;

  insert into public.coach_hourly (user_id, hr, n) values (p_uid, h, 1)
    on conflict (user_id, hr) do update set n = public.coach_hourly.n + 1
    returning n into hused;
  if hused > p_hour_limit then
    update public.coach_hourly set n = n - 1 where user_id = p_uid and hr = h;
    update public.coach_global set n = n - 1 where day = d;
    return jsonb_build_object('allowed', false, 'reason', 'hour', 'remaining', 0);
  end if;

  insert into public.coach_usage (user_id, day, n) values (p_uid, d, 1)
    on conflict (user_id, day) do update set n = public.coach_usage.n + 1
    returning n into used;
  if used > p_limit then
    update public.coach_usage set n = n - 1 where user_id = p_uid and day = d;
    update public.coach_hourly set n = n - 1 where user_id = p_uid and hr = h;
    update public.coach_global set n = n - 1 where day = d;
    return jsonb_build_object('allowed', false, 'reason', 'user', 'remaining', 0);
  end if;

  return jsonb_build_object('allowed', true, 'used', used, 'limit', p_limit,
                            'remaining', greatest(0, p_limit - used));
end $$;

-- give the slot back when the model never answered (429 / provider down)
create or replace function public.coach_refund(p_uid uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  d date := (now() at time zone 'utc')::date;
  h timestamptz := date_trunc('hour', now());
begin
  update public.coach_usage  set n = greatest(0, n - 1) where user_id = p_uid and day = d;
  update public.coach_hourly set n = greatest(0, n - 1) where user_id = p_uid and hr = h;
  update public.coach_global set n = greatest(0, n - 1) where day = d;
end $$;

revoke all on function public.coach_consume(uuid, int, int, int) from public, anon, authenticated;
revoke all on function public.coach_refund(uuid) from public, anon, authenticated;
grant execute on function public.coach_consume(uuid, int, int, int) to service_role;
grant execute on function public.coach_refund(uuid) to service_role;

create or replace function public.coach_usage_prune()
returns void language sql security definer set search_path = public as $$
  delete from public.coach_usage  where day < ((now() at time zone 'utc')::date - 60);
  delete from public.coach_hourly where hr  < (now() - interval '2 days');
  delete from public.coach_global where day < ((now() at time zone 'utc')::date - 60);
$$;
revoke all on function public.coach_usage_prune() from public, anon, authenticated;
