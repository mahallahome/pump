-- Execute-grant hardening for SECURITY DEFINER functions.
-- Run in the Supabase SQL editor.
--
-- The leak: a function created in the SQL editor gets EXECUTE for PUBLIC by default.
-- "revoke all on function ... from anon, authenticated" does not remove that PUBLIC grant,
-- so any caller holding the app's public key (it ships in the public JS) could run the
-- function. public.pump_extend_pro(uuid, int) had no session or admin check of its own,
-- so anyone could push pro_until forward on any account.
--
-- What this file does:
--   1. revokes EXECUTE from PUBLIC on every SECURITY DEFINER function in schema public;
--   2. keeps the server-only ones server-only (owner, service_role) - nothing signed-in or
--      anonymous can reach them;
--   3. gives signed-in members back everything else, because that is what PUBLIC was giving
--      them before - this file must not take a working screen away;
--   4. gives anon back only the calls the signed-out screens really make.
--
-- Callers checked before writing this:
--   * activate_code(text) is SECURITY DEFINER and calls pump_extend_pro(uuid, int). Inside a
--     SECURITY DEFINER function the caller is the function owner (postgres), and the owner
--     keeps EXECUTE through its own implicit grant, so the activation-code path still works.
--   * approve_request() is described in 20261209_payment_status.sql as stamping the row,
--     writing the audit row and extending pro_until itself, not by calling pump_extend_pro,
--     so it is unaffected either way.
--   * anon needs: trial_check (called before any account exists), cw_board / cw_clean_name /
--     cw_week_start (public challenge board), recovery_request and log_payment_failure
--     (the signed-out screens call both).

begin;

-- 1) no function is executable just because it exists
do $$
declare r record;
begin
  for r in
    select p.oid::regprocedure as sig
      from pg_proc p join pg_namespace n on n.oid = p.pronamespace
     where n.nspname = 'public' and p.prosecdef
  loop
    execute format('revoke execute on function %s from public', r.sig);
  end loop;
end $$;

-- 2) server-only: the money / quota / pro writers
do $$
declare r record;
begin
  for r in
    select p.oid::regprocedure as sig
      from pg_proc p join pg_namespace n on n.oid = p.pronamespace
     where n.nspname = 'public' and p.prosecdef
       and p.proname in ('pump_extend_pro', 'pump_emails_for', 'pump_fill_payment_amount',
                         'pump_log_rejected_payment', 'approve_request', 'reject_request',
                         'doctor_consume', 'doctor_refund', 'doctor_usage_prune',
                         'meal_consume', 'meal_refund')
  loop
    execute format('revoke execute on function %s from anon, authenticated', r.sig);
    execute format('grant execute on function %s to service_role', r.sig);
  end loop;
end $$;

-- 3) signed-in members keep the rest (this is what PUBLIC gave them before)
do $$
declare r record;
begin
  for r in
    select p.oid::regprocedure as sig
      from pg_proc p join pg_namespace n on n.oid = p.pronamespace
     where n.nspname = 'public' and p.prosecdef
       and p.proname not in ('pump_extend_pro', 'pump_emails_for', 'pump_fill_payment_amount',
                             'pump_log_rejected_payment', 'approve_request', 'reject_request',
                             'doctor_consume', 'doctor_refund', 'doctor_usage_prune',
                             'meal_consume', 'meal_refund')
  loop
    execute format('grant execute on function %s to authenticated', r.sig);
  end loop;
end $$;

-- 4) anon keeps only the signed-out screens
do $$
declare r record;
begin
  for r in
    select p.oid::regprocedure as sig
      from pg_proc p join pg_namespace n on n.oid = p.pronamespace
     where n.nspname = 'public' and p.prosecdef
       and p.proname in ('trial_check', 'cw_board', 'cw_clean_name', 'cw_week_start',
                         'recovery_request', 'log_payment_failure')
  loop
    execute format('grant execute on function %s to anon', r.sig);
  end loop;
end $$;

commit;

-- Verify after running. Every row should read anon_can = false, except the six anon
-- functions in step 4; the server-only ones should read member_can = false as well.
--
--   select p.proname,
--          has_function_privilege('anon', p.oid, 'EXECUTE')          as anon_can,
--          has_function_privilege('authenticated', p.oid, 'EXECUTE') as member_can
--     from pg_proc p join pg_namespace n on n.oid = p.pronamespace
--    where n.nspname = 'public' and p.prosecdef
--    order by 1;
