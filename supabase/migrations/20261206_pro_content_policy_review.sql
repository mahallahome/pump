-- pro_content: review of who may read the paid rows.
--
-- Status: NOT a confirmed hole. Both test accounts were still inside their PRO trial when the
-- read was tested, so a successful read proves nothing about an expired account.
-- To settle it, repeat this read with an account whose trial and subscription have ended:
--   select id from public.pro_content;            -- must return 0 rows for a non-PRO account
--
-- If that read returns rows, apply the policy below (run it in the Supabase SQL editor).
-- It is a hardening step either way: it makes "who is PRO" explicit in the database instead
-- of relying on whatever policy is there now.

-- 1) See the current state (read-only):
select schemaname, tablename, policyname, cmd, roles, qual, with_check
from pg_policies
where schemaname = 'public' and tablename = 'pro_content';

-- 2) Replace the read policy so only a live subscription (or trial) can read:
--    get_my_pro() already returns the ISO date the account is paid/trial until, or null.
drop policy if exists "pro_content read" on public.pro_content;
drop policy if exists "pro read"          on public.pro_content;
drop policy if exists "read pro_content"  on public.pro_content;

create policy "pro_content read for active subscribers"
on public.pro_content
for select
to authenticated
using (coalesce(public.get_my_pro()::timestamptz > now(), false));

-- 3) Confirm afterwards, as a non-PRO account: select id from public.pro_content;  -- 0 rows
