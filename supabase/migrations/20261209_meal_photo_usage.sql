-- Quota counters for the meal-photo Edge Function. Counts only: no photos, no text.
create table if not exists public.meal_usage (
  user_id uuid not null,
  day     date not null default ((now() at time zone 'utc')::date),
  n       int  not null default 0,
  primary key (user_id, day)
);
create table if not exists public.meal_global (
  day date primary key,
  n   int  not null default 0
);
alter table public.meal_usage  enable row level security;
alter table public.meal_global enable row level security;

create or replace function public.meal_consume(p_uid uuid, p_limit int, p_global int)
returns jsonb language plpgsql security definer set search_path = public as $$
declare d date := (now() at time zone 'utc')::date; used int; gused int;
begin
  insert into public.meal_global(day, n) values (d, 1)
    on conflict (day) do update set n = public.meal_global.n + 1 returning n into gused;
  if gused > p_global then
    update public.meal_global set n = n - 1 where day = d;
    return jsonb_build_object('allowed', false, 'reason', 'global', 'remaining', 0);
  end if;
  insert into public.meal_usage(user_id, day, n) values (p_uid, d, 1)
    on conflict (user_id, day) do update set n = public.meal_usage.n + 1 returning n into used;
  if used > p_limit then
    update public.meal_usage set n = n - 1 where user_id = p_uid and day = d;
    update public.meal_global set n = n - 1 where day = d;
    return jsonb_build_object('allowed', false, 'reason', 'user', 'remaining', 0);
  end if;
  return jsonb_build_object('allowed', true, 'remaining', greatest(0, p_limit - used));
end $$;
revoke all on function public.meal_consume(uuid, int, int) from public, anon, authenticated;
grant execute on function public.meal_consume(uuid, int, int) to service_role;

create or replace function public.meal_refund(p_uid uuid) returns void
language plpgsql security definer set search_path = public as $$
declare d date := (now() at time zone 'utc')::date;
begin
  update public.meal_usage set n = greatest(0, n - 1) where user_id = p_uid and day = d;
  update public.meal_global set n = greatest(0, n - 1) where day = d;
end $$;
revoke all on function public.meal_refund(uuid) from public, anon, authenticated;
grant execute on function public.meal_refund(uuid) to service_role;
