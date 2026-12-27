-- =============================================================================
-- Delícias da Nazareth Correia — Esquema PostgreSQL inicial para Supabase
-- Ficheiro de referência arquitectural (não executado automaticamente).
-- Inclui tabelas, relações, índices e políticas de Row Level Security (RLS).
-- =============================================================================

create extension if not exists "pgcrypto";

-- Categorias de produtos (ex.: bolos, doces, salgados, cupcakes, sobremesas)
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  short_description text not null default '',
  description text not null default '',
  image_url text,
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Produtos do catálogo
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete restrict,
  slug text not null unique,
  name text not null,
  subtitle text not null default '',
  description text not null default '',
  serving_options text[] not null default '{}',
  lead_time_notice text not null default 'Sob encomenda prévia',
  price_cents integer, -- NULL significa "Sob consulta"
  currency text not null default 'EUR',
  image_url text,
  gallery_urls text[] not null default '{}',
  allergens text[] not null default '{}',
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Galeria de trabalhos realizados
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  title text not null,
  occasion text not null default '',
  image_url text not null,
  alt_text text not null default '',
  display_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- Promoções e novidades sazonais
create table if not exists public.promotions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text not null,
  details text not null default '',
  image_url text,
  valid_from date,
  valid_until date,
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Configurações globais da marca (registo único)
create table if not exists public.brand_settings (
  id integer primary key check (id = 1),
  brand_name text not null default 'Delícias da Nazareth Correia',
  tagline text not null default '',
  whatsapp_number text,
  contact_email text,
  location_label text,
  service_hours text,
  instagram_url text,
  facebook_url text,
  updated_at timestamptz not null default now()
);

-- Perfis administrativos associados ao auth.users do Supabase
create table if not exists public.admin_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('owner', 'editor')),
  created_at timestamptz not null default now()
);

-- Índices para consultas frequentes
create index if not exists idx_products_category on public.products(category_id);
create index if not exists idx_products_featured on public.products(is_featured) where is_active = true;
create index if not exists idx_gallery_category on public.gallery_items(category_id);
create index if not exists idx_promotions_active on public.promotions(is_active, valid_until);

-- Políticas de Row Level Security (RLS)
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.gallery_items enable row level security;
alter table public.promotions enable row level security;
alter table public.brand_settings enable row level security;
alter table public.admin_profiles enable row level security;

-- Leitura pública apenas para registos activos/publicados
create policy "Public read active categories" on public.categories
  for select using (is_active = true);

create policy "Public read active products" on public.products
  for select using (is_active = true);

create policy "Public read published gallery" on public.gallery_items
  for select using (is_published = true);

create policy "Public read active promotions" on public.promotions
  for select using (is_active = true);

create policy "Public read brand settings" on public.brand_settings
  for select using (true);

-- Escrita reservada a administradores autenticados
create policy "Admins manage categories" on public.categories
  for all using (
    exists (select 1 from public.admin_profiles ap where ap.user_id = auth.uid())
  );

create policy "Admins manage products" on public.products
  for all using (
    exists (select 1 from public.admin_profiles ap where ap.user_id = auth.uid())
  );

create policy "Admins manage gallery" on public.gallery_items
  for all using (
    exists (select 1 from public.admin_profiles ap where ap.user_id = auth.uid())
  );

create policy "Admins manage promotions" on public.promotions
  for all using (
    exists (select 1 from public.admin_profiles ap where ap.user_id = auth.uid())
  );

create policy "Admins manage brand settings" on public.brand_settings
  for all using (
    exists (select 1 from public.admin_profiles ap where ap.user_id = auth.uid())
  );

create policy "Users read own admin profile" on public.admin_profiles
  for select using (user_id = auth.uid());

-- Buckets sugeridos no Supabase Storage:
-- - brand-assets (público para leitura, escrita apenas por admins)
-- - product-images (público para leitura, escrita apenas por admins)
-- - gallery-images (público para leitura, escrita apenas por admins)
