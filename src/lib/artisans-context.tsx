import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { generateSeed, type Artisan } from "./artisans-data";
import {
  supabase,
  isSupabaseEnabled,
  ARTISANS_TABLE,
  rowToArtisan,
  artisanToRow,
} from "./supabase";

interface Ctx {
  artisans: Artisan[];
  addArtisan: (a: Artisan) => void;
  updateArtisan: (id: string, patch: Partial<Artisan>) => void;
  reset: () => void;
}
const ArtisansContext = createContext<Ctx>({
  artisans: [],
  addArtisan: () => {},
  updateArtisan: () => {},
  reset: () => {},
});

const KEY = "adisetu.artisans.v1";

/** localStorage-backed load (used when Supabase isn't configured, or as a fallback). */
function loadLocal(): Artisan[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
    const seed = generateSeed();
    localStorage.setItem(KEY, JSON.stringify(seed));
    return seed;
  } catch {
    return generateSeed();
  }
}

export function ArtisansProvider({ children }: { children: ReactNode }) {
  const [artisans, setArtisans] = useState<Artisan[]>([]);
  const [hydrated, setHydrated] = useState(false);
  // Tracks whether the live data is coming from Supabase (so we don't also
  // mirror it into localStorage and risk serving stale rows later).
  const [usingSupabase, setUsingSupabase] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      if (isSupabaseEnabled && supabase) {
        try {
          const { data, error } = await supabase
            .from(ARTISANS_TABLE)
            .select("*")
            .order("onboarded_date", { ascending: false });
          if (error) throw error;
          if (cancelled) return;

          if (data && data.length > 0) {
            setArtisans(data.map(rowToArtisan));
            setUsingSupabase(true);
            setHydrated(true);
            return;
          }

          // Empty table → seed it once (deterministic ids, so concurrent
          // seeders converge instead of duplicating).
          const seed = generateSeed();
          const { error: seedErr } = await supabase
            .from(ARTISANS_TABLE)
            .upsert(seed.map(artisanToRow), { onConflict: "id", ignoreDuplicates: true });
          if (seedErr) throw seedErr;
          if (cancelled) return;
          setArtisans(seed);
          setUsingSupabase(true);
          setHydrated(true);
          return;
        } catch (e) {
          // Network/RLS/schema issue → fall back so the app still works.
          console.warn("[adisetu] Supabase unavailable, using localStorage fallback:", e);
        }
      }

      if (cancelled) return;
      setArtisans(loadLocal());
      setUsingSupabase(false);
      setHydrated(true);
    }

    init();
    return () => {
      cancelled = true;
    };
  }, []);

  // Mirror to localStorage only when Supabase is NOT the source of truth.
  useEffect(() => {
    if (hydrated && !usingSupabase) {
      try {
        localStorage.setItem(KEY, JSON.stringify(artisans));
      } catch {}
    }
  }, [artisans, hydrated, usingSupabase]);

  const value = useMemo<Ctx>(
    () => ({
      artisans,
      addArtisan: (a) => {
        setArtisans((prev) => [a, ...prev]);
        if (isSupabaseEnabled && supabase) {
          supabase
            .from(ARTISANS_TABLE)
            .insert(artisanToRow(a))
            .then(({ error }) => {
              if (error) console.warn("[adisetu] Failed to persist artisan to Supabase:", error);
            });
        }
      },
      updateArtisan: (id, patch) => {
        setArtisans((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
        if (isSupabaseEnabled && supabase) {
          // Map only the patched fields to row columns (storefront edits).
          const rowPatch: Record<string, unknown> = {};
          if ("tagline" in patch) rowPatch.tagline = patch.tagline ?? null;
          if ("bio" in patch) rowPatch.bio = patch.bio ?? null;
          if (Object.keys(rowPatch).length) {
            supabase
              .from(ARTISANS_TABLE)
              .update(rowPatch)
              .eq("id", id)
              .then(({ error }) => {
                if (error) console.warn("[adisetu] Failed to update artisan in Supabase:", error);
              });
          }
        }
      },
      reset: () => {
        setArtisans(generateSeed());
      },
    }),
    [artisans],
  );

  return <ArtisansContext.Provider value={value}>{children}</ArtisansContext.Provider>;
}

export const useArtisans = () => useContext(ArtisansContext);
