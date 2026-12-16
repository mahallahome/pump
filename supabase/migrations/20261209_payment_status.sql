-- Payment status the member can see + a reason when a request is rejected.
-- Run in the Supabase SQL editor.
--
-- What was already true: approve_request() (the admin panel's button) sets the row to
-- 'approved', stamps decided_at, writes the audit row in codes and extends pro_until by the
-- plan's days in one transaction. So "approval = instant activation" is already the server
-- behaviour; nothing here changes it.
--
-- What was missing: the member had no single call that answers "what happened to my payment?"
-- and a rejected request carried no reason at all (reject_request stores only the status).
--
-- This file adds:
--   1. payment_requests.note      the reason an admin types (shown to the member)
--   2. my_payment_status()        the member's latest request + the end of the paid period
--   3. pump_set_payment_note()    admin: attach a reason to a request
-- It does NOT touch approve_request or reject_request, so the admin panel keeps working
-- exactly as it does today.

alter table public.payment_requests add column if not exists note text;

create or replace function public.my_payment_status()
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  me text; v_uid uuid; r public.payment_requests%rowtype; v_until timestamptz;
begin
  me := lower(coalesce(auth.jwt() ->> 'email', ''));
  if me = '' then
    return jsonb_build_object('ok', false, 'error', 'no_session');
  end if;

  select id into v_uid from auth.users where lower(email) = me;
  if v_uid is null then
    return jsonb_build_object('ok', false, 'error', 'no_session');
  end if;

  -- older rows were written before user_id existed, so match on the email too
  select * into r
    from public.payment_requests
   where user_id = v_uid or lower(email) = me
   order by created_at desc
   limit 1;

  select pro_until into v_until from public.profiles where user_id = v_uid;

  return jsonb_build_object(
    'ok', true,
    'pro_until', v_until,
    'is_pro', (v_until is not null and v_until > now()),
    'request', case when r.id is null then null else jsonb_build_object(
      'id', r.id, 'status', r.status, 'days', r.days, 'amount', r.amount,
      'ref', r.ref, 'created_at', r.created_at, 'decided_at', r.decided_at,
      'note', r.note) end);
end $$;
revoke all on function public.my_payment_status() from anon;
grant execute on function public.my_payment_status() to authenticated;

-- admin: put a reason on a request (the member reads it on the payment screen)
create or replace function public.pump_set_payment_note(p_id uuid, p_note text)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then
    return jsonb_build_object('ok', false, 'error', 'forbidden');
  end if;
  update public.payment_requests
     set note = nullif(trim(coalesce(p_note, '')), '')
   where id = p_id;
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.pump_set_payment_note(uuid, text) from anon;
grant execute on function public.pump_set_payment_note(uuid, text) to authenticated;
