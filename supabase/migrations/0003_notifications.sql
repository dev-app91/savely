-- SAVELY — génération des notifications d'échéance (idempotente grâce à dedupe_key)

create or replace function public._generate_notifications(p_uid uuid) returns integer
language plpgsql security definer set search_path = public as $$
declare
  v_days integer; v_pay boolean; v_ret boolean; v_war boolean; v_doc boolean; v_currency text := 'EUR';
  v_count integer := 0; v_row integer; r record;
begin
  if p_uid is null then return 0; end if;
  insert into public.user_preferences (user_id) values (p_uid) on conflict (user_id) do nothing;
  select reminder_days, notify_payments, notify_returns, notify_warranties, notify_documents
    into v_days, v_pay, v_ret, v_war, v_doc from public.user_preferences where user_id = p_uid;
  select currency into v_currency from public.profiles where id = p_uid;
  v_currency := coalesce(v_currency, 'EUR'); v_days := coalesce(v_days, 7);

  if v_pay then
    for r in select s.id, s.name, s.price, s.next_payment_date from public.subscriptions s
      where s.user_id = p_uid and s.status = 'active' and s.next_payment_date is not null
        and s.next_payment_date between current_date and current_date + v_days loop
      insert into public.notifications (user_id, category, title, body, link, due_date, dedupe_key)
      values (p_uid, 'payment', 'Paiement à venir : ' || r.name,
        'Ton abonnement ' || r.name || ' (' || to_char(r.price, 'FM999999990.00') || ' ' || v_currency || ') est prévu le ' || to_char(r.next_payment_date, 'DD/MM/YYYY') || '. Vérifie qu''il t''est encore utile.',
        '/subscriptions', r.next_payment_date, 'payment:' || r.id || ':' || r.next_payment_date)
      on conflict (dedupe_key) do nothing;
      get diagnostics v_row = row_count; v_count := v_count + v_row;
    end loop;
  end if;

  if v_ret then
    for r in select rd.id, rd.deadline_date, p.product_name from public.return_deadlines rd
      join public.purchases p on p.id = rd.purchase_id
      where rd.user_id = p_uid and rd.deadline_date between current_date and current_date + v_days loop
      insert into public.notifications (user_id, category, title, body, link, due_date, dedupe_key)
      values (p_uid, 'return', 'Date limite de retour proche : ' || r.product_name,
        'Le retour de « ' || r.product_name || ' » n''est possible que jusqu''au ' || to_char(r.deadline_date, 'DD/MM/YYYY') || '. Vérifie les conditions avant cette date.',
        '/warranties', r.deadline_date, 'return:' || r.id || ':' || r.deadline_date)
      on conflict (dedupe_key) do nothing;
      get diagnostics v_row = row_count; v_count := v_count + v_row;
    end loop;
  end if;

  if v_war then
    for r in select w.id, w.product_name, w.end_date from public.warranties w
      where w.user_id = p_uid and w.end_date is not null and w.end_date between current_date and current_date + v_days loop
      insert into public.notifications (user_id, category, title, body, link, due_date, dedupe_key)
      values (p_uid, 'warranty', 'Garantie bientôt expirée : ' || r.product_name,
        'La garantie enregistrée pour « ' || r.product_name || ' » se termine le ' || to_char(r.end_date, 'DD/MM/YYYY') || '. Conserve ta facture et vérifie tes conditions.',
        '/warranties', r.end_date, 'warranty:' || r.id || ':' || r.end_date)
      on conflict (dedupe_key) do nothing;
      get diagnostics v_row = row_count; v_count := v_count + v_row;
    end loop;
  end if;

  if v_doc then
    for r in select p.id, p.product_name, p.purchase_date from public.purchases p
      where p.user_id = p_uid and p.purchase_date >= current_date - 30 and p.purchase_date <= current_date
        and not exists (select 1 from public.documents d where d.purchase_id = p.id) loop
      insert into public.notifications (user_id, category, title, body, link, due_date, dedupe_key)
      values (p_uid, 'document', 'Document à compléter : ' || r.product_name,
        'Ajoute le ticket ou la facture de cet achat du ' || to_char(r.purchase_date, 'DD/MM/YYYY') || ' pour suivre garanties et retours.',
        '/purchases', null, 'document:' || r.id)
      on conflict (dedupe_key) do nothing;
      get diagnostics v_row = row_count; v_count := v_count + v_row;
    end loop;
  end if;

  return v_count;
end; $$;

create or replace function public.generate_notifications() returns integer
language sql security definer set search_path = public as $$
  select public._generate_notifications(auth.uid());
$$;

create or replace function public.generate_all_notifications() returns integer
language plpgsql security definer set search_path = public as $$
declare r record; v_total integer := 0;
begin
  for r in select id from public.profiles loop
    v_total := v_total + public._generate_notifications(r.id);
  end loop;
  return v_total;
end; $$;

revoke all on function public._generate_notifications(uuid) from public, anon, authenticated;
revoke all on function public.generate_notifications() from public, anon;
grant execute on function public.generate_notifications() to authenticated;
revoke all on function public.generate_all_notifications() from public, anon, authenticated;
grant execute on function public.generate_all_notifications() to service_role;
