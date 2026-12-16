-- give back one doctor message when the model could not answer (429 / outage)
create or replace function public.doctor_refund(p_uid uuid) returns void
language plpgsql security definer set search_path to 'public' as $$
declare d date := (now() at time zone 'utc')::date;
begin
  update public.doctor_usage set n = greatest(0, n - 1) where user_id = p_uid and day = d;
  update public.doctor_global set n = greatest(0, n - 1) where day = d;
end $$;
revoke all on function public.doctor_refund(uuid) from public, anon, authenticated;
grant execute on function public.doctor_refund(uuid) to service_role;
