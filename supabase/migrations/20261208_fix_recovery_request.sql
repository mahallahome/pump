-- Fix: recovery_request always failed with 42703 column "email" does not exist.
-- pump_emails_for returns setof text, so its column is named after the function;
-- the original body selected a column called email. Only this function is replaced.
create or replace function public.recovery_request(p_handle text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_email text; v_uid uuid; v_n int; v_id uuid;
begin
  select e into v_email from public.pump_emails_for(p_handle) e limit 1;
  if v_email is null then
    return jsonb_build_object('ok', false, 'error', 'not_found');
  end if;
  select count(*) into v_n from public.password_recovery
   where email = v_email and created_at > now() - interval '1 day';
  if v_n >= 3 then
    return jsonb_build_object('ok', false, 'error', 'too_many');
  end if;
  select id into v_uid from auth.users where email = v_email;
  insert into public.password_recovery (handle, email, user_id)
  values (trim(p_handle), v_email, v_uid) returning id into v_id;
  return jsonb_build_object('ok', true, 'id', v_id);
end $$;
