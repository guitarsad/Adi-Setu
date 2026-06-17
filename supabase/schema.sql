-- Adi Setu — Supabase schema for the artisan registry.
-- Run this once in your Supabase project: SQL Editor → paste → Run.
-- (Demo prototype: policies allow public read/insert so the unauthenticated
--  app can seed and onboard. Tighten these before any real-world use.)

create table if not exists public.artisans (
  id                text primary key,
  name              text not null,
  gender            text not null,
  craft             text not null,
  tribe             text not null,
  village           text not null,
  district          text not null,
  state             text not null,
  state_code        text not null,
  language          text not null,
  phone_masked      text not null,
  upi_masked        text not null,
  aadhaar_verified  boolean not null default false,
  consent_recorded  boolean not null default false,
  consent_timestamp timestamptz,
  channel           text not null,
  source            text not null,
  dedup_status      text not null,
  merged_from       text[],
  onboarded_date    timestamptz not null,
  created_at        timestamptz not null default now()
);

create index if not exists artisans_onboarded_date_idx
  on public.artisans (onboarded_date desc);

-- Row Level Security
alter table public.artisans enable row level security;

-- Public read (demo registry is open).
drop policy if exists "Public read access" on public.artisans;
create policy "Public read access"
  on public.artisans for select
  to anon, authenticated
  using (true);

-- Public insert (the demo onboarding flow writes as the anon role).
drop policy if exists "Public insert access" on public.artisans;
create policy "Public insert access"
  on public.artisans for insert
  to anon, authenticated
  with check (true);

-- Public update (the demo lets artisans edit their storefront with no login).
drop policy if exists "Public update access" on public.artisans;
create policy "Public update access"
  on public.artisans for update
  to anon, authenticated
  using (true) with check (true);

-- Editable digital-storefront fields (added by migration; safe to re-run).
alter table public.artisans add column if not exists tagline text;
alter table public.artisans add column if not exists bio text;

-- ---------------------------------------------------------------------------
-- Products: custom marketplace listings created in-app (e.g. AI onboarding).
-- The base catalogue is generated client-side from the registry, so this table
-- only stores NEW listings — it starts empty.
-- ---------------------------------------------------------------------------
create table if not exists public.products (
  id                text primary key,
  artisan_id        text not null,
  artisan_name      text not null,
  craft             text not null,
  state             text not null,
  state_code        text not null,
  name              text not null,
  category          text not null,
  description       text not null,
  price_inr         integer not null,
  materials         text[],
  image_seed        integer not null default 0,
  marketplace_ready boolean not null default true,
  export_ready      boolean not null default false,
  created_date      timestamptz not null,
  created_at        timestamptz not null default now()
);
create index if not exists products_created_date_idx on public.products (created_date desc);

alter table public.products enable row level security;
drop policy if exists "Public read products" on public.products;
create policy "Public read products" on public.products for select to anon, authenticated using (true);
drop policy if exists "Public insert products" on public.products;
create policy "Public insert products" on public.products for insert to anon, authenticated with check (true);

-- ---------------------------------------------------------------------------
-- Buyer queries: a log of the buyer-matching demo (optional analytics).
-- ---------------------------------------------------------------------------
create table if not exists public.buyer_queries (
  id          uuid primary key default gen_random_uuid(),
  category    text,
  craft       text,
  geography   text,
  quantity    text,
  market      text,
  created_at  timestamptz not null default now()
);
alter table public.buyer_queries enable row level security;
drop policy if exists "Public insert buyer_queries" on public.buyer_queries;
create policy "Public insert buyer_queries" on public.buyer_queries for insert to anon, authenticated with check (true);
