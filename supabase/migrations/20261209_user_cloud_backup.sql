-- 20261209_user_cloud_backup.sql
-- Cloud backup of the member's training data, tied to the account.
-- The app keeps the workout log, weight, measurements and plan in the phone's localStorage only,
-- so a lost or reset phone loses the history. The file backup needs the member to remember to export;
-- this gives one saved copy per account that the member can restore from any device.
-- One row per account. Members can only read and write their own row. Nothing is readable by anon.

create table if not exists public.pump_backups (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null,
  bytes      int   not null default 0,
  app_v      int   not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint pump_backups_size check (pg_column_size(data) <= 524288)   -- 512 KB ceiling
);

alter table public.pump_backups enable row level security;

revoke all on public.pump_backups from anon;
revoke all on public.pump_backups from authenticated;
grant select, insert, update, delete on public.pump_backups to authenticated;

drop policy if exists pump_backups_own_read   on public.pump_backups;
drop policy if exists pump_backups_own_insert on public.pump_backups;
drop policy if exists pump_backups_own_update on public.pump_backups;
drop policy if exists pump_backups_own_delete on public.pump_backups;

create policy pump_backups_own_read   on public.pump_backups for select using (auth.uid() = user_id);
create policy pump_backups_own_insert on public.pump_backups for insert with check (auth.uid() = user_id);
create policy pump_backups_own_update on public.pump_backups for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy pump_backups_own_delete on public.pump_backups for delete using (auth.uid() = user_id);

-- keep updated_at honest even if the client forgets to send it
create or replace function public.pump_backups_touch() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  new.bytes := pg_column_size(new.data);
  return new;
end $$;

drop trigger if exists pump_backups_touch on public.pump_backups;
create trigger pump_backups_touch before insert or update on public.pump_backups
for each row execute function public.pump_backups_touch();

-- trigger function: no one calls it directly, so close the default PUBLIC grant
revoke all on function public.pump_backups_touch() from public;
revoke all on function public.pump_backups_touch() from anon;
revoke all on function public.pump_backups_touch() from authenticated;
