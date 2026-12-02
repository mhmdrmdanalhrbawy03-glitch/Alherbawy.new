-- حماية تحديث الطلبات: العميل لا يغير السعر أو المنتجات أو الحالة أو بيانات العميل.
-- شغّل بعد customer-accounts-upgrade.sql حتى تكون public.is_admin() موجودة.
begin;

create or replace function public.guard_customer_order_update()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  old_data jsonb;
  new_data jsonb;
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  if public.is_admin() then
    return new;
  end if;

  if old.user_id is distinct from auth.uid()
     or old.status <> 'pending_review'
     or old.payment_status <> 'pending_review' then
    raise exception 'Order cannot be modified';
  end if;

  if new.user_id is distinct from old.user_id
     or new.status is distinct from old.status
     or new.payment_status is distinct from old.payment_status then
    raise exception 'Protected order fields cannot be changed';
  end if;

  old_data := to_jsonb(old) - array['payment_reference','receipt_path','updated_at'];
  new_data := to_jsonb(new) - array['payment_reference','receipt_path','updated_at'];

  if old_data is distinct from new_data then
    raise exception 'Only payment reference and receipt may be updated';
  end if;

  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_guard_customer_order_update on public.orders;
create trigger trg_guard_customer_order_update
before update on public.orders
for each row execute function public.guard_customer_order_update();

commit;
