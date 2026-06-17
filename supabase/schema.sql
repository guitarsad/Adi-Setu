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
