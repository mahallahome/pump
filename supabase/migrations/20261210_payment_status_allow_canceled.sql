-- 20261210_payment_status_allow_canceled.sql
-- cancel_payment_request() (20261209_member_cancel_payment_request.sql) writes status = 'canceled',
-- but payment_requests_status_check only allowed new / approved / rejected, so the update failed
-- with 23514. This adds 'canceled' as a fourth allowed status. Nothing else changes: the other
-- check constraints are untouched and existing rows are not modified.
--
-- Already applied on production (Supabase SQL editor) on 2026-12-10; kept here for the record.

begin;
alter table public.payment_requests drop constraint payment_requests_status_check;
alter table public.payment_requests add constraint payment_requests_status_check
  check (status = any (array['new','approved','rejected','canceled']));
commit;
