import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Artisan } from "./artisans-data";
import type { Product, ProductCategory } from "./products-data";

// Supabase is configured via two public env vars (safe to expose — the anon
// key is protected by Row Level Security). When they are absent the app falls
// back to browser localStorage, so the demo keeps working with no backend.
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseEnabled = Boolean(url && anonKey);

export const supabase: SupabaseClient | null = isSupabaseEnabled
  ? createClient(url as string, anonKey as string, {
      auth: { persistSession: false },
    })
  : null;

export const ARTISANS_TABLE = "artisans";
export const PRODUCTS_TABLE = "products";
export const BUYER_QUERIES_TABLE = "buyer_queries";

/** Log a buyer-matching query (fire-and-forget; no-op when Supabase is off). */
export function logBuyerQuery(q: {
  category?: string;
  craft?: string;
  geography?: string;
  quantity?: string;
  market?: string;
}): void {
  if (!isSupabaseEnabled || !supabase) return;
  supabase
    .from(BUYER_QUERIES_TABLE)
    .insert(q)
    .then(({ error }) => {
      if (error) console.warn("[adisetu] Failed to log buyer query:", error);
    });
}

// Row shape in Postgres (snake_case) <-> Artisan (camelCase).
interface ArtisanRow {
  id: string;
  name: string;
  gender: string;
  craft: string;
  tribe: string;
  village: string;
  district: string;
  state: string;
  state_code: string;
  language: string;
  phone_masked: string;
  upi_masked: string;
  aadhaar_verified: boolean;
  consent_recorded: boolean;
  consent_timestamp: string | null;
  channel: string;
  source: string;
  dedup_status: string;
  merged_from: string[] | null;
  onboarded_date: string;
  tagline: string | null;
  bio: string | null;
}

export function rowToArtisan(r: ArtisanRow): Artisan {
  return {
    id: r.id,
    name: r.name,
    gender: r.gender as Artisan["gender"],
    craft: r.craft,
    tribe: r.tribe,
    village: r.village,
    district: r.district,
    state: r.state,
    stateCode: r.state_code,
    language: r.language,
    phoneMasked: r.phone_masked,
    upiMasked: r.upi_masked,
    aadhaarVerified: r.aadhaar_verified,
    consentRecorded: r.consent_recorded,
    consentTimestamp: r.consent_timestamp ?? undefined,
    channel: r.channel as Artisan["channel"],
    source: r.source as Artisan["source"],
    dedupStatus: r.dedup_status as Artisan["dedupStatus"],
    mergedFrom: (r.merged_from as Artisan["mergedFrom"]) ?? undefined,
    onboardedDate: r.onboarded_date,
    tagline: r.tagline ?? undefined,
    bio: r.bio ?? undefined,
  };
}

export function artisanToRow(a: Artisan): ArtisanRow {
  return {
    id: a.id,
    name: a.name,
    gender: a.gender,
    craft: a.craft,
    tribe: a.tribe,
    village: a.village,
    district: a.district,
    state: a.state,
    state_code: a.stateCode,
    language: a.language,
    phone_masked: a.phoneMasked,
    upi_masked: a.upiMasked,
    aadhaar_verified: a.aadhaarVerified,
    consent_recorded: a.consentRecorded,
    consent_timestamp: a.consentTimestamp ?? null,
    channel: a.channel,
    source: a.source,
    dedup_status: a.dedupStatus,
    merged_from: a.mergedFrom ?? null,
    onboarded_date: a.onboardedDate,
    tagline: a.tagline ?? null,
    bio: a.bio ?? null,
  };
}

// ---- Products ----
interface ProductRow {
  id: string;
  artisan_id: string;
  artisan_name: string;
  craft: string;
  state: string;
  state_code: string;
  name: string;
  category: string;
  description: string;
  price_inr: number;
  materials: string[] | null;
  image_seed: number;
  marketplace_ready: boolean;
  export_ready: boolean;
  created_date: string;
}

export function rowToProduct(r: ProductRow): Product {
  return {
    id: r.id,
    artisanId: r.artisan_id,
    artisanName: r.artisan_name,
    craft: r.craft,
    state: r.state,
    stateCode: r.state_code,
    name: r.name,
    category: r.category as ProductCategory,
    description: r.description,
    priceInr: r.price_inr,
    materials: r.materials ?? [],
    imageSeed: r.image_seed,
    marketplaceReady: r.marketplace_ready,
    exportReady: r.export_ready,
    createdDate: r.created_date,
  };
}

export function productToRow(p: Product): ProductRow {
  return {
    id: p.id,
    artisan_id: p.artisanId,
    artisan_name: p.artisanName,
    craft: p.craft,
    state: p.state,
    state_code: p.stateCode,
    name: p.name,
    category: p.category,
    description: p.description,
    price_inr: p.priceInr,
    materials: p.materials ?? null,
    image_seed: p.imageSeed,
    marketplace_ready: p.marketplaceReady,
    export_ready: p.exportReady,
    created_date: p.createdDate,
  };
}
