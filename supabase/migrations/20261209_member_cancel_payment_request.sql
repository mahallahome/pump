-- 20261209_member_cancel_payment_request.sql
-- A member could not cancel their own payment request: payment_requests has no UPDATE grant for
-- authenticated (PATCH returns 42501) and there is no cancel function, so a wrong amount or a
-- wrong receipt could only be fixed by waiting for the admin.
--
-- Safe shape, and why:
--   * SECURITY DEFINER, so it can touch the row without granting UPDATE on the table. Granting
--     UPDATE to authenticated would let a member write any column, including status = 'approved',
--     which is self-approval for free. That is why this is a function and not a grant.
--   * It takes only the request id. It never takes a status, a user id, days or an amount.
--   * The row must belong to the caller (user_id = auth.uid()) AND still be 'new'. An approved
--     request cannot be cancelled, so nobody loses PRO that was already paid for, and a rejected
--     or already-cancelled row is left alone.
--   * The row is kept, not deleted: the admin still sees it and the audit trail stays.
--
-- Run in the Supabase SQL editor.

create or replace function public.cancel_payment_request(p_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  n int;
begin
  if auth.uid() is null then
    return jsonb_build_object('ok', false, 'error', 'no_session');
  end if;

  update public.payment_requests
     set status = 'canceled'
   where id = p_id
     and user_id = auth.uid()
     and status = 'new';

  get diagnostics n = row_count;
  if n = 0 then
    return jsonb_build_object('ok', false, 'error', 'not_cancelable');
  end if;
  return jsonb_build_object('ok', true);
end $$;

revoke all on function public.cancel_payment_request(uuid) from public;
revoke all on function public.cancel_payment_request(uuid) from anon;
grant execute on function public.cancel_payment_request(uuid) to authenticated;

-- Verify after running (as a signed-in member, with their own request id):
--   select public.cancel_payment_request('<request id>');   -- {"ok": true}
--   select public.cancel_payment_request('<someone else id>'); -- {"ok": false, "error": "not_cancelable"}
