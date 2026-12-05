-- Mueblería Méndez — esquema de base de datos (Supabase / Postgres)
-- Ejecutar en el SQL Editor del proyecto.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Utilidades
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Tablas
-- ---------------------------------------------------------------------------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  tagline text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.finishes (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  hex text not null,
  description text,
  sort_order int not null default 0,
  is_active boolean not null default true
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category_id uuid not null references public.categories(id) on delete restrict,
  tagline text,
  description text,
  alto_cm numeric,
  ancho_cm numeric,
  profundidad_cm numeric,
  price numeric,
  currency text not null default 'BOB',
  badge text,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_finishes (
  product_id uuid not null references public.products(id) on delete cascade,
  finish_id uuid not null references public.finishes(id) on delete cascade,
  price_override numeric,
  is_available boolean not null default true,
  primary key (product_id, finish_id)
);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null,
  alt text,
  sort_order int not null default 0
);

create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  business_name text,
  whatsapp_number text,
  tagline text,
  hero_title text,
  hero_subtitle text,
  address text,
  hours text,
  instagram text,
  facebook text,
  updated_at timestamptz not null default now()
);

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Índices
-- ---------------------------------------------------------------------------
create index if not exists products_category_idx on public.products(category_id);
create index if not exists products_public_idx on public.products(is_published, is_featured);
create index if not exists product_finishes_finish_idx on public.product_finishes(finish_id);
create index if not exists product_images_product_idx on public.product_images(product_id);

-- ---------------------------------------------------------------------------
-- updated_at
-- ---------------------------------------------------------------------------
drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
before update on public.products
for each row execute function public.set_updated_at();

drop trigger if exists site_settings_set_updated_at on public.site_settings;
create trigger site_settings_set_updated_at
before update on public.site_settings
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Rol admin
-- ---------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------
alter table public.categories enable row level security;
alter table public.finishes enable row level security;
alter table public.products enable row level security;
alter table public.product_finishes enable row level security;
alter table public.product_images enable row level security;
alter table public.site_settings enable row level security;
alter table public.admins enable row level security;

-- Lectura pública
drop policy if exists "categories public read" on public.categories;
create policy "categories public read" on public.categories
for select using (is_active);

drop policy if exists "finishes public read" on public.finishes;
create policy "finishes public read" on public.finishes
for select using (is_active);

drop policy if exists "products public read" on public.products;
create policy "products public read" on public.products
for select using (is_published);

drop policy if exists "product_finishes public read" on public.product_finishes;
create policy "product_finishes public read" on public.product_finishes
for select using (is_available);

drop policy if exists "product_images public read" on public.product_images;
create policy "product_images public read" on public.product_images
for select using (true);

drop policy if exists "site_settings public read" on public.site_settings;
create policy "site_settings public read" on public.site_settings
for select using (true);

-- Escritura solo admin
drop policy if exists "categories admin write" on public.categories;
create policy "categories admin write" on public.categories
for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "finishes admin write" on public.finishes;
create policy "finishes admin write" on public.finishes
for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "products admin write" on public.products;
create policy "products admin write" on public.products
for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "product_finishes admin write" on public.product_finishes;
create policy "product_finishes admin write" on public.product_finishes
for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "product_images admin write" on public.product_images;
create policy "product_images admin write" on public.product_images
for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "site_settings admin write" on public.site_settings;
create policy "site_settings admin write" on public.site_settings
for all using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Storage
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('productos', 'productos', true)
on conflict (id) do update set public = true;

drop policy if exists "productos public read" on storage.objects;
create policy "productos public read" on storage.objects
for select using (bucket_id = 'productos');

drop policy if exists "productos admin write" on storage.objects;
create policy "productos admin write" on storage.objects
for all using (bucket_id = 'productos' and public.is_admin())
with check (bucket_id = 'productos' and public.is_admin());
