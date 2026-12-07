-- 20261207_weekly_challenge.sql
-- Self-renewing weekly challenge + activity leaderboard.
-- Purely additive: the 30-day challenge (challenge_entries + join_challenge + challenge_checkin)
-- keeps working untouched. Every row is keyed by the week it belongs to, so a new week starts
-- empty with no cron and no reset job. All ranking happens on the server.

create table if not exists public.challenge_week (
  user_id      uuid        not null references auth.users(id) on delete cascade,
  week_start   date        not null,
  display_name text        not null default '',
  days         int         not null default 0,
  activity     int         not null default 0,
  streak       int         not null default 0,
  last_day     date,
  updated_at   timestamptz not null default now(),
  primary key (user_id, week_start)
);

alter table public.challenge_week enable row level security;

drop policy if exists cw_read on public.challenge_week;
create policy cw_read on public.challenge_week for select using (true);

create or replace function public.cw_week_start() returns date
language sql stable as $$
  select (date_trunc('week', (now() at time zone 'Africa/Cairo'))::date)
$$;

-- one visible word only: no email, no phone, no digits
create or replace function public.cw_clean_name(p text) returns text
language plpgsql immutable as $$
declare n text; raw text;
begin
  raw := trim(coalesce(p, ''));
  if raw = '' or position('@' in raw) > 0 or raw ~ '^[0-9+]' then
    return 'Player';
  end if;
  n := split_part(raw, ' ', 1);
  n := regexp_replace(n, '[0-9+_.\-]', '', 'g');
  n := left(trim(n), 20);
  if n = '' then n := 'Player'; end if;
  return n;
end $$;

-- join (or rename) for the current week
create or replace function public.cw_join(p_name text) returns public.challenge_week
language plpgsql security definer set search_path = public as $$
declare ws date := public.cw_week_start(); r public.challenge_week;
begin
  if auth.uid() is null then raise exception 'auth required'; end if;
  insert into public.challenge_week(user_id, week_start, display_name)
  values (auth.uid(), ws, public.cw_clean_name(p_name))
  on conflict (user_id, week_start) do update
    set display_name = excluded.display_name, updated_at = now()
  returning * into r;
  return r;
end $$;

-- log today with the activity the device reports (clamped server-side)
create or replace function public.cw_log(p_activity int default 0) returns public.challenge_week
language plpgsql security definer set search_path = public as $$
declare
  ws   date := public.cw_week_start();
  d    date := (now() at time zone 'Africa/Cairo')::date;
  r    public.challenge_week;
  prev int := 0;
  add  int := greatest(0, least(40, coalesce(p_activity, 0)));
begin
  if auth.uid() is null then raise exception 'auth required'; end if;
  insert into public.challenge_week(user_id, week_start, display_name)
  values (auth.uid(), ws, public.cw_clean_name((select coalesce(u.raw_user_meta_data->>'name', u.raw_user_meta_data->>'full_name', '') from auth.users u where u.id = auth.uid())))
  on conflict (user_id, week_start) do nothing;

  select * into r from public.challenge_week
   where user_id = auth.uid() and week_start = ws for update;

  if r.last_day = d then
    update public.challenge_week
       set activity = activity + add, updated_at = now()
     where user_id = auth.uid() and week_start = ws
     returning * into r;
    return r;
  end if;

  select coalesce(c.streak, 0) into prev
    from public.challenge_week c
   where c.user_id = auth.uid() and c.last_day = d - 1
   order by c.week_start desc limit 1;

  update public.challenge_week
     set days     = days + 1,
         activity = activity + add + 1,
         streak   = case when prev > 0 then prev + 1 else 1 end,
         last_day = d,
         updated_at = now()
   where user_id = auth.uid() and week_start = ws
   returning * into r;
  return r;
end $$;

-- this week's board, ranked by activity
create or replace function public.cw_board()
returns table(user_id uuid, display_name text, days int, activity int, streak int)
language sql security definer set search_path = public as $$
  select c.user_id, c.display_name, c.days, c.activity, c.streak
    from public.challenge_week c
   where c.week_start = public.cw_week_start()
   order by c.activity desc, c.days desc, c.streak desc, c.updated_at asc
   limit 50
$$;

-- my row for this week, with my rank
create or replace function public.cw_me()
returns table(user_id uuid, display_name text, days int, activity int, streak int, last_day date, rank int)
language sql security definer set search_path = public as $$
  with b as (
    select c.*, row_number() over (order by c.activity desc, c.days desc, c.streak desc, c.updated_at asc) as rn
      from public.challenge_week c
     where c.week_start = public.cw_week_start()
  )
  select b.user_id, b.display_name, b.days, b.activity, b.streak, b.last_day, b.rn::int
    from b where b.user_id = auth.uid()
$$;

grant execute on function public.cw_clean_name(text) to authenticated, anon;
grant execute on function public.cw_week_start() to authenticated, anon;
grant execute on function public.cw_join(text) to authenticated;
grant execute on function public.cw_log(int) to authenticated;
grant execute on function public.cw_board() to authenticated, anon;
grant execute on function public.cw_me() to authenticated;
