-- SalvaBocado initial schema. Apply only to the new SalvaBocado Supabase project.
create extension if not exists pgcrypto;
create type public.app_role as enum ('customer','restaurant','courier','admin');
create type public.offer_kind as enum ('surprise_box','identified_product');
create type public.offer_status as enum ('draft','published','paused','sold_out','expired');
create type public.order_status as enum ('pending_payment','paid','preparing','ready_for_pickup','on_the_way','delivered','cancelled','refunded');

create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 full_name text not null,
 phone text,
 role public.app_role not null default 'customer',
 created_at timestamptz not null default now()
);
create table public.restaurants (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references public.profiles(id),
 name text not null,
 description text,
 address text not null,
 city text not null default 'Ibagué',
 latitude double precision,
 longitude double precision,
 phone text,
 is_verified boolean not null default false,
 created_at timestamptz not null default now()
);
create table public.offers (
 id uuid primary key default gen_random_uuid(),
 restaurant_id uuid not null references public.restaurants(id),
 title text not null,
 description text,
 kind public.offer_kind not null,
 price_cop integer not null check(price_cop > 0),
 original_price_cop integer check(original_price_cop is null or original_price_cop >= price_cop),
 quantity integer not null check(quantity >= 0),
 available_until timestamptz,
 status public.offer_status not null default 'draft',
 image_path text,
 ingredients text,
 allergen_info text,
 storage_instructions text,
 created_at timestamptz not null default now()
);
create table public.orders (
 id uuid primary key default gen_random_uuid(),
 customer_id uuid not null references public.profiles(id),
 restaurant_id uuid not null references public.restaurants(id),
 status public.order_status not null default 'pending_payment',
 food_subtotal_cop integer not null check(food_subtotal_cop > 0),
 delivery_fee_cop integer not null default 0 check(delivery_fee_cop >= 0),
 platform_fee_cop integer not null default 0 check(platform_fee_cop >= 0),
 delivery_address text not null,
 created_at timestamptz not null default now()
);
create table public.order_items (
 id uuid primary key default gen_random_uuid(),
 order_id uuid not null references public.orders(id) on delete cascade,
 offer_id uuid not null references public.offers(id),
 quantity integer not null check(quantity > 0),
 unit_price_cop integer not null check(unit_price_cop > 0)
);
create index offers_restaurant_status_idx on public.offers(restaurant_id,status);
create index orders_customer_created_idx on public.orders(customer_id,created_at desc);

alter table public.profiles enable row level security;
alter table public.restaurants enable row level security;
alter table public.offers enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "Public reads verified restaurants" on public.restaurants
 for select using(is_verified = true);
create policy "Public reads published offers" on public.offers
 for select using(status = 'published' and quantity > 0);
create policy "Users read own profile" on public.profiles
 for select to authenticated using(auth.uid() = id);
create policy "Users update own profile" on public.profiles
 for update to authenticated using(auth.uid() = id) with check(auth.uid() = id);
create policy "Customers read own orders" on public.orders
 for select to authenticated using(auth.uid() = customer_id);
create policy "Customers read items from own orders" on public.order_items
 for select to authenticated using(exists(select 1 from public.orders o where o.id = order_id and o.customer_id = auth.uid()));

-- Inserts, inventory updates, payment confirmations and role administration
-- must be implemented by trusted server-side functions after payment setup.
