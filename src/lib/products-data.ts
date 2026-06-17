import type { Artisan } from "./artisans-data";

// Product catalogue for the marketplace. Products are derived deterministically
// from the verified artisan registry (each artisan lists a few pieces of their
// craft), so the catalogue stays consistent with whoever is in the registry —
// including newly onboarded artisans. New listings (e.g. via AI onboarding) are
// added on top and persisted alongside.

export type ProductCategory =
  | "Paintings"
  | "Metalcraft"
  | "Textiles"
  | "Pottery"
  | "Basketry"
  | "Woodcraft"
  | "Jewellery"
  | "Handicrafts";

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Paintings",
  "Metalcraft",
  "Textiles",
  "Pottery",
  "Basketry",
  "Woodcraft",
  "Jewellery",
  "Handicrafts",
];

export interface Product {
  id: string;
  artisanId: string;
  artisanName: string;
  craft: string;
  state: string;
  stateCode: string;
  name: string;
  category: ProductCategory;
  description: string;
  priceInr: number;
  materials: string[];
  imageSeed: number;
  marketplaceReady: boolean;
  exportReady: boolean;
  createdDate: string;
}

// ---- deterministic RNG (so the generated catalogue is stable) ----
function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = <T>(arr: T[], r: () => number): T => arr[Math.floor(r() * arr.length)];

// ---- craft → category mapping (keyword based, handles any craft string) ----
export function categoryForCraft(craft: string): ProductCategory {
  const c = craft.toLowerCase();
  if (/(paint|pattachitra|warli|gond|saura|sohrai|khovar|pithora|madhubani|phad|scroll)/.test(c))
    return "Paintings";
  if (/(dhokra|dokra|metal|wrought iron|bell|bidri|brass|bronze)/.test(c)) return "Metalcraft";
  if (
    /(silk|cotton|weav|tangaliya|tussar|textile|chikankari|embroider|kantha|saree|shawl|wool)/.test(
      c,
    )
  )
    return "Textiles";
  if (/(terracotta|pottery|clay|ceramic)/.test(c)) return "Pottery";
  if (/(bamboo|cane|sabai|grass|basket|reed)/.test(c)) return "Basketry";
  if (/(wood|carv|lacquer)/.test(c)) return "Woodcraft";
  if (/(bead|jewel|ornament|silver)/.test(c)) return "Jewellery";
  return "Handicrafts";
}

const CATEGORY_META: Record<
  ProductCategory,
  { items: string[]; materials: string[]; min: number; max: number }
> = {
  Paintings: {
    items: ["wall panel", "framed artwork", "scroll", "canvas", "story panel"],
    materials: ["natural pigments", "handmade paper", "cotton canvas", "cow-dung wash"],
    min: 800,
    max: 18000,
  },
  Metalcraft: {
    items: ["figurine", "oil lamp", "bowl", "wall hanging", "tribal deity"],
    materials: ["brass", "bell metal", "lost-wax cast"],
    min: 1200,
    max: 24000,
  },
  Textiles: {
    items: ["stole", "saree", "running fabric", "dupatta", "wall textile"],
    materials: ["handspun cotton", "tussar silk", "natural dyes", "wool"],
    min: 900,
    max: 22000,
  },
  Pottery: {
    items: ["pot", "planter", "serving bowl", "decor piece"],
    materials: ["river clay", "terracotta", "natural glaze"],
    min: 400,
    max: 6000,
  },
  Basketry: {
    items: ["basket", "tray", "storage set", "lampshade"],
    materials: ["bamboo", "sabai grass", "cane"],
    min: 350,
    max: 5000,
  },
  Woodcraft: {
    items: ["carved panel", "toy", "utensil", "mask"],
    materials: ["seasoned wood", "natural lacquer"],
    min: 600,
    max: 14000,
  },
  Jewellery: {
    items: ["necklace", "earrings", "bangle set", "pendant"],
    materials: ["glass beads", "brass", "silver", "seed beads"],
    min: 300,
    max: 9000,
  },
  Handicrafts: {
    items: ["craft piece", "home decor", "gift item"],
    materials: ["natural materials", "traditional technique"],
    min: 400,
    max: 8000,
  },
};

function titleCase(s: string): string {
  return s.replace(/\b\w/g, (m) => m.toUpperCase());
}

function makeProduct(a: Artisan, idx: number): Product {
  const id = `PR-${a.id}-${idx + 1}`;
  const r = mulberry32(hashStr(id));
  const category = categoryForCraft(a.craft);
  const meta = CATEGORY_META[category];
  const item = pick(meta.items, r);
  const materials = [...new Set([pick(meta.materials, r), pick(meta.materials, r)])];
  const price = Math.round((meta.min + r() * (meta.max - meta.min)) / 50) * 50;
  const marketplaceReady = r() < 0.7;
  const exportReady = marketplaceReady && r() < 0.45;
  const name = titleCase(`${a.craft} ${item}`);
  const description =
    `Handmade ${item} in the ${a.craft} tradition by ${a.name} of ${a.village}, ${a.state}. ` +
    `Crafted from ${materials.join(" and ")} using techniques passed down within the ${a.tribe} community.`;
  return {
    id,
    artisanId: a.id,
    artisanName: a.name,
    craft: a.craft,
    state: a.state,
    stateCode: a.stateCode,
    name,
    category,
    description,
    priceInr: price,
    materials,
    imageSeed: hashStr(id) % 1000,
    marketplaceReady,
    exportReady,
    createdDate: a.onboardedDate,
  };
}

/** Deterministically generate 1–3 catalogue products for each artisan. */
export function generateProductsFor(artisans: Artisan[]): Product[] {
  const out: Product[] = [];
  for (const a of artisans) {
    const n = 1 + (hashStr(a.id) % 3);
    for (let i = 0; i < n; i++) out.push(makeProduct(a, i));
  }
  return out;
}
