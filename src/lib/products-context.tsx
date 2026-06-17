import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useArtisans } from "./artisans-context";
import { generateProductsFor, type Product } from "./products-data";
import {
  supabase,
  isSupabaseEnabled,
  PRODUCTS_TABLE,
  rowToProduct,
  productToRow,
} from "./supabase";

// The marketplace catalogue is the union of:
//  1. a deterministic *base* catalogue generated from the verified artisan
//     registry (always in sync with who's registered, incl. new onboardings), and
//  2. *custom* listings created in-app (e.g. AI product onboarding), which are
//     persisted to Supabase (table `products`) or localStorage as a fallback.
// This keeps the catalogue coherent without seeding hundreds of rows.

interface Ctx {
  products: Product[];
  addProduct: (p: Product) => void;
}
const ProductsContext = createContext<Ctx>({ products: [], addProduct: () => {} });

const KEY = "adisetu.products.custom.v1";

function loadLocal(): Product[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function ProductsProvider({ children }: { children: ReactNode }) {
  const { artisans } = useArtisans();
  const [custom, setCustom] = useState<Product[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [usingSupabase, setUsingSupabase] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function init() {
      if (isSupabaseEnabled && supabase) {
        try {
          const { data, error } = await supabase
            .from(PRODUCTS_TABLE)
            .select("*")
            .order("created_date", { ascending: false });
          if (error) throw error;
          if (cancelled) return;
          setCustom((data ?? []).map(rowToProduct));
          setUsingSupabase(true);
          setHydrated(true);
          return;
        } catch (e) {
          console.warn("[adisetu] Supabase products unavailable, using localStorage:", e);
        }
      }
      if (cancelled) return;
      setCustom(loadLocal());
      setUsingSupabase(false);
      setHydrated(true);
    }
    init();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (hydrated && !usingSupabase) {
      try {
        localStorage.setItem(KEY, JSON.stringify(custom));
      } catch {
        /* storage full or unavailable — non-fatal */
      }
    }
  }, [custom, hydrated, usingSupabase]);

  const base = useMemo(() => generateProductsFor(artisans), [artisans]);

  const products = useMemo(() => {
    // Custom listings first; avoid id collisions with the generated base.
    const customIds = new Set(custom.map((p) => p.id));
    return [...custom, ...base.filter((p) => !customIds.has(p.id))];
  }, [base, custom]);

  const value = useMemo<Ctx>(
    () => ({
      products,
      addProduct: (p) => {
        setCustom((prev) => [p, ...prev]);
        if (isSupabaseEnabled && supabase) {
          supabase
            .from(PRODUCTS_TABLE)
            .insert(productToRow(p))
            .then(({ error }) => {
              if (error) console.warn("[adisetu] Failed to persist product to Supabase:", error);
            });
        }
      },
    }),
    [products],
  );

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}

export const useProducts = () => useContext(ProductsContext);
