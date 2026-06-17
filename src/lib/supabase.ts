import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Artisan } from "./artisans-data";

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
  };
}
