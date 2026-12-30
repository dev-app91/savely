-- SAVELY — schéma initial
create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  currency text not null default 'EUR' check (char_length(currency) = 3),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  push_enabled boolean not null default false,
  notify_payments boolean not null default true,
  notify_returns boolean not null default true,
  notify_warranties boolean not null default true,
  notify_documents boolean not null default true,
  notify_promotions boolean not null default false,
  notify_savings boolean not null default true,
  reminder_days integer not null default 7 check (reminder_days between 1 and 90),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 120),
  price numeric(12,2) not null default 0 check (price >= 0),
  billing_cycle text not null default 'monthly' check (billing_cycle in ('weekly','monthly','quarterly','semiannual','yearly')),
  category text not null default 'Autre',
  next_payment_date date,
  started_at date,
  status text not null default 'active' check (status in ('active','paused','cancelled')),
  last_used_at date,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists subscriptions_user_idx on public.subscriptions(user_id);
create index if not exists subscriptions_next_payment_idx on public.subscriptions(user_id, next_payment_date) where status = 'active';

create table if not exists public.subscription_payments (
  id uuid primary key default gen_random_uuid(),
  subscription_id uuid not null references public.subscriptions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  amount numeric(12,2) not null check (amount >= 0),
  paid_at date not null default current_date,
  note text,
  created_at timestamptz not null default now()
);
create index if not exists subscription_payments_sub_idx on public.subscription_payments(subscription_id, paid_at desc);
create index if not exists subscription_payments_user_idx on public.subscription_payments(user_id);

create table if not exists public.purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_name text not null check (char_length(trim(product_name)) between 1 and 160),
  store_name text,
  price numeric(12,2) not null default 0 check (price >= 0),
  purchase_date date not null default current_date,
  category text not null default 'Autre',
  photo_path text,
  barcode text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists purchases_user_idx on public.purchases(user_id, purchase_date desc);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  purchase_id uuid references public.purchases(id) on delete set null,
  kind text not null default 'receipt' check (kind in ('receipt','invoice','other')),
  title text not null,
  store_name text,
  document_date date,
  amount numeric(12,2) check (amount is null or amount >= 0),
  file_path text not null unique,
  mime_type text,
  file_size bigint,
  status text not null default 'uploaded' check (status in ('uploaded','processed','confirmed')),
  ai_extract jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists documents_user_idx on public.documents(user_id, created_at desc);
create index if not exists documents_purchase_idx on public.documents(purchase_id);
create index if not exists documents_kind_idx on public.documents(user_id, kind);

-- Vues en lecture seule pour distinguer tickets et factures (elles héritent des règles RLS de public.documents grâce à security_invoker).
create or replace view public.receipts with (security_invoker = true) as select * from public.documents where kind = 'receipt';
create or replace view public.invoices with (security_invoker = true) as select * from public.documents where kind = 'invoice';
revoke all on public.receipts from anon, authenticated;
revoke all on public.invoices from anon, authenticated;
grant select on public.receipts to authenticated;
grant select on public.invoices to authenticated;

create table if not exists public.warranties (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  purchase_id uuid references public.purchases(id) on delete set null,
  product_name text not null check (char_length(trim(product_name)) between 1 and 160),
  store_name text,
  purchase_date date not null,
  warranty_type text not null default 'unknown' check (warranty_type in ('legal','commercial','extended','unknown')),
  duration_months integer check (duration_months is null or duration_months > 0),
  end_date date,
  source_label text,
  source_url text,
  is_user_confirmed boolean not null default false,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint warranty_end_after_purchase check (end_date is null or end_date >= purchase_date)
);
create index if not exists warranties_user_idx on public.warranties(user_id, end_date);

create table if not exists public.return_deadlines (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  purchase_id uuid not null references public.purchases(id) on delete cascade,
  purchase_date date not null,
  deadline_date date not null,
  window_days integer check (window_days is null or window_days > 0),
  source_type text not null default 'unknown' check (source_type in ('merchant_confirmed','merchant_policy','legal','unknown')),
  source_label text,
  source_url text,
  is_user_confirmed boolean not null default false,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint return_after_purchase check (deadline_date >= purchase_date)
);
create index if not exists return_deadlines_user_idx on public.return_deadlines(user_id, deadline_date);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  category text not null check (category in ('payment','return','warranty','document','promo','saving','system')),
  title text not null,
  body text not null,
  link text,
  due_date date,
  dedupe_key text unique,
  is_read boolean not null default false,
  pushed_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists notifications_user_idx on public.notifications(user_id, created_at desc);
create index if not exists notifications_unread_idx on public.notifications(user_id) where is_read = false;

create table if not exists public.promotions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  merchant text,
  description text not null,
  category text not null default 'Autre',
  discount_label text,
  url text,
  promo_code text,
  starts_at date,
  ends_at date,
  is_verified boolean not null default false,
  is_demo boolean not null default false,
  source_url text,
  created_at timestamptz not null default now(),
  constraint promo_not_demo_and_verified check (not (is_demo and is_verified)),
  constraint promo_verified_has_source check ((not is_verified) or (source_url is not null and url is not null))
);
create index if not exists promotions_category_idx on public.promotions(category);

create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  user_agent text,
  created_at timestamptz not null default now()
);
create index if not exists push_subscriptions_user_idx on public.push_subscriptions(user_id);

-- updated_at automatique
create or replace function public.set_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

do $$
declare t text;
begin
  foreach t in array array['profiles','user_preferences','subscriptions','purchases','documents','warranties','return_deadlines'] loop
    execute format('drop trigger if exists set_updated_at on public.%I', t);
    execute format('create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()', t);
  end loop;
end $$;

-- Création automatique du profil et des préférences à l'inscription
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name) values (new.id, coalesce(new.raw_user_meta_data->>'full_name', '')) on conflict (id) do nothing;
  insert into public.user_preferences (user_id) values (new.id) on conflict (user_id) do nothing;
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
