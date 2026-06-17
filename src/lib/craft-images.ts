import type { ProductCategory } from "./products-data";

// Real, license-free craft imagery (Wikimedia Commons — CC BY-SA / CC0, and the
// repo's craft-*.jpg category photos). Products map to a craft-specific photo
// where one exists, else a category photo. See ImageCredits for attribution.

const CATEGORY_IMG: Record<ProductCategory, string> = {
  Paintings: "/images/craft-painting.jpg",
  Textiles: "/images/craft-weaving.jpg",
  Metalcraft: "/images/craft-metal.jpg",
  Pottery: "/images/craft-pottery.jpg",
  Basketry: "/images/craft-bamboo.jpg",
  Woodcraft: "/images/products/woodcraft.jpg",
  Jewellery: "/images/products/jewellery.jpg",
  Handicrafts: "/images/craft-painting.jpg",
};

// Craft-name rules (checked first, in order) → specific photo.
const CRAFT_RULES: [RegExp, string][] = [
  [/warli/i, "/images/products/warli.jpg"],
  [/madhubani|mithila/i, "/images/products/madhubani.jpg"],
  [/pattachitra|patachitra/i, "/images/products/pattachitra.jpg"],
  [/dhokra|dokra/i, "/images/products/dhokra.jpg"],
  [/blue pottery/i, "/images/products/bluepottery.jpg"],
  [/channapatna|etikoppaka|kondapalli|\btoy/i, "/images/products/woodcraft.jpg"],
  [/jewel|necklace|bangle|kundan|meenakari|ornament/i, "/images/products/jewellery.jpg"],
  // generic keyword fallbacks
  [/terracotta|pottery|clay|ceramic/i, "/images/craft-pottery.jpg"],
  [/bamboo|cane|grass|basket|reed|sabai/i, "/images/craft-bamboo.jpg"],
  [
    /silk|weav|saree|ikat|pashmina|shawl|textile|chikankari|embroider|kantha|patola|phulkari|durrie/i,
    "/images/craft-weaving.jpg",
  ],
  [/metal|brass|bell|bidri|bronze|dhokra|copper/i, "/images/craft-metal.jpg"],
  [/wood|carv|lacquer/i, "/images/products/woodcraft.jpg"],
  [
    /paint|kalamkari|gond|saura|sohrai|khovar|pithora|thangka|cheriyal|phad|aipan|rumal|art/i,
    "/images/craft-painting.jpg",
  ],
];

export function productImageFor(craft: string | undefined, category: ProductCategory): string {
  if (craft) {
    for (const [re, img] of CRAFT_RULES) if (re.test(craft)) return img;
  }
  return CATEGORY_IMG[category] ?? CATEGORY_IMG.Handicrafts;
}
