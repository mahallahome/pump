-- The payment request carries the price the member actually saw.
-- Until now the row stored only `days`, and every screen worked the price out from its own map
-- (which is how the app showed 1,199 while the panel read 799). This stores the amount with the
-- request and fills it from the same numbers PLANS uses: 30 days = 199, 365 days = 1,199.
-- Run in the Supabase SQL editor.

alter table public.payment_requests add column if not exists amount int;

create or replace function public.pump_fill_payment_amount()
returns trigger language plpgsql as $$
begin
  if new.amount is null then
    new.amount := case new.days when 30 then 199 when 365 then 1199 else null end;
  end if;
  return new;
end $$;

drop trigger if exists payment_requests_amount on public.payment_requests;
create trigger payment_requests_amount
before insert or update of days on public.payment_requests
for each row execute function public.pump_fill_payment_amount();

update public.payment_requests set amount = case days when 30 then 199 when 365 then 1199 else amount end where amount is null;
-- select days, amount, count(*) from public.payment_requests group by 1,2 order by 1;
