import type { Artisan } from "./artisans-data";
import { categoryForCraft, type ProductCategory } from "./products-data";

// AI product-onboarding (SIMULATED by default).
//
// There is no AI key wired into the client (and there must never be — keys are
// server-only). This module generates a plausible listing locally so the demo
// works offline. If a real model is added later, do it behind a server route /
// Supabase edge function (reading process.env on the server) and call it from
// `generateListing` — keeping the same return shape. `isAiConfigured()` below
// is the single switch the UI uses to label "AI" vs "simulated".

export interface ListingInput {
  artisan: Artisan;
  craft: string;
  materials: string;
  priceHint?: number;
  exportReady?: boolean;
  photoName?: string;
}

export interface GeneratedListing {
  title: string;
  category: ProductCategory;
  description: string;
  keywords: string[];
  titleHi: string;
  descriptionHi: string;
  simulated: boolean;
}

const ITEM_BY_CATEGORY: Record<ProductCategory, string> = {
  Paintings: "wall art",
  Metalcraft: "figurine",
  Textiles: "handwoven piece",
  Pottery: "pottery piece",
  Basketry: "woven basket",
  Woodcraft: "carved piece",
  Jewellery: "jewellery piece",
  Handicrafts: "craft piece",
};

const CATEGORY_HI: Record<ProductCategory, string> = {
  Paintings: "चित्रकला",
  Metalcraft: "धातुशिल्प",
  Textiles: "वस्त्र",
  Pottery: "मृद्भांड",
  Basketry: "टोकरी-शिल्प",
  Woodcraft: "काष्ठशिल्प",
  Jewellery: "आभूषण",
  Handicrafts: "हस्तशिल्प",
};

const titleCase = (s: string) => s.replace(/\b\w/g, (m) => m.toUpperCase());

/** Whether a real server-side AI model is available. Client never sees keys;
 *  the build only exposes this public flag. Default false → simulated. */
export function isAiConfigured(): boolean {
  return import.meta.env.VITE_AI_ENABLED === "true";
}

/** Generate a marketplace listing from a few inputs (simulated locally). */
export function generateListing(input: ListingInput): GeneratedListing {
  const { artisan, craft, materials } = input;
  const category = categoryForCraft(craft || artisan.craft);
  const item = ITEM_BY_CATEGORY[category];
  const matList = materials
    .split(/[,;]/)
    .map((m) => m.trim())
    .filter(Boolean);
  const matText = matList.length ? matList.join(" and ") : "natural materials";

  const title = titleCase(`Handmade ${craft || artisan.craft} ${item}`);
  const description =
    `A handcrafted ${item} in the ${craft || artisan.craft} tradition, made by ${artisan.name} of the ${artisan.tribe} community in ${artisan.village}, ${artisan.state}. ` +
    `Each piece is made by hand from ${matText}, carrying motifs and techniques passed down across generations. ` +
    `A one-of-a-kind, sustainable addition that supports a verified tribal artisan directly.`;

  const keywords = Array.from(
    new Set(
      [
        craft || artisan.craft,
        category,
        "handmade",
        "tribal art",
        "Indian handicraft",
        artisan.state,
        artisan.tribe,
        ...matList,
        "GI-region craft",
      ]
        .filter(Boolean)
        .map((k) => k.toLowerCase()),
    ),
  );

  const catHi = CATEGORY_HI[category];
  const titleHi = `हस्तनिर्मित ${craft || artisan.craft} ${catHi}`;
  const descriptionHi =
    `${artisan.state} के ${artisan.tribe} समुदाय के सत्यापित कारीगर ${artisan.name} द्वारा हाथ से बनाई गई ${catHi}। ` +
    `प्राकृतिक सामग्री से निर्मित, पीढ़ियों से चली आ रही पारंपरिक तकनीक के साथ।`;

  return {
    title,
    category,
    description,
    keywords,
    titleHi,
    descriptionHi,
    simulated: !isAiConfigured(),
  };
}
