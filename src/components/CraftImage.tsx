import { useState } from "react";
import type { ProductCategory } from "@/lib/products-data";
import { productImageFor } from "@/lib/craft-images";

// Product/craft imagery. Uses a real, license-free photo (Wikimedia Commons /
// repo craft photos) chosen by craft + category; falls back to a generated
// geometric motif if the image fails to load.

const CATEGORY_COLOR: Record<ProductCategory, { bg: string; fg: string }> = {
  Paintings: { bg: "#E8ECF7", fg: "#3B4E8F" },
  Metalcraft: { bg: "#F0ECE2", fg: "#8A6D3B" },
  Textiles: { bg: "#E4F0EE", fg: "#2F7E72" },
  Pottery: { bg: "#F3E9E3", fg: "#A65B3C" },
  Basketry: { bg: "#EEF0E2", fg: "#6E7A3B" },
  Woodcraft: { bg: "#EFE9E2", fg: "#7A5A3B" },
  Jewellery: { bg: "#F0E8F0", fg: "#7A3B6E" },
  Handicrafts: { bg: "#ECEEF1", fg: "#4B5563" },
};

function rng(seed: number) {
  let a = (seed || 1) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function CraftImage({
  category,
  seed,
  craft,
  label,
  className = "",
}: {
  category: ProductCategory;
  seed: number;
  craft?: string;
  label?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const src = productImageFor(craft, category);
  if (src && !failed) {
    return (
      <img
        src={src}
        alt={label ?? `${craft ?? category} craft`}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`${className} object-cover bg-gov-blue-tint`}
      />
    );
  }
  const c = CATEGORY_COLOR[category] ?? CATEGORY_COLOR.Handicrafts;
  const r = rng(seed);
  const shapes = Array.from({ length: 6 }, (_, i) => {
    const x = 20 + r() * 160;
    const y = 20 + r() * 120;
    const s = 10 + r() * 34;
    const kind = Math.floor(r() * 3);
    const op = 0.25 + r() * 0.5;
    if (kind === 0) return <circle key={i} cx={x} cy={y} r={s / 2} fill={c.fg} opacity={op} />;
    if (kind === 1)
      return (
        <path
          key={i}
          d={`M${x} ${y - s / 2} L${x + s / 2} ${y + s / 2} L${x - s / 2} ${y + s / 2} Z`}
          fill={c.fg}
          opacity={op}
        />
      );
    return (
      <rect
        key={i}
        x={x - s / 2}
        y={y - s / 2}
        width={s}
        height={s}
        rx={3}
        fill={c.fg}
        opacity={op}
      />
    );
  });
  return (
    <svg
      viewBox="0 0 200 150"
      className={className}
      role="img"
      aria-label={label ?? `${category} craft illustration`}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="200" height="150" fill={c.bg} />
      {shapes}
      {/* baseline dotted motif */}
      <g fill={c.fg} opacity="0.4">
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={14 + i * 22} cy={138} r="2" />
        ))}
      </g>
    </svg>
  );
}
