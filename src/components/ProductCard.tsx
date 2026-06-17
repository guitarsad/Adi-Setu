import { Globe, Store } from "lucide-react";
import type { Product } from "@/lib/products-data";
import { CraftImage } from "./CraftImage";

export function formatINR(n: number): string {
  return `₹${n.toLocaleString("en-IN")}`;
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <a
      href={`/market/${product.id}`}
      className="group rounded-xl border border-border bg-white overflow-hidden flex flex-col hover:border-gov-blue focus-visible:border-gov-blue"
    >
      <div className="aspect-[4/3] w-full overflow-hidden">
        <CraftImage
          category={product.category}
          craft={product.craft}
          seed={product.imageSeed}
          label={product.name}
          className="w-full h-full"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <div className="text-xs text-muted-foreground">
          {product.craft} · {product.state}
        </div>
        <div className="mt-1 font-semibold leading-snug group-hover:text-gov-blue">
          {product.name}
        </div>
        <div className="mt-2 flex items-center gap-1.5 flex-wrap">
          {product.marketplaceReady && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gov-blue-tint text-gov-blue px-2 py-0.5 text-[11px] font-medium">
              <Store className="h-3 w-3" /> Marketplace-ready
            </span>
          )}
          {product.exportReady && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gov-green/10 text-gov-green px-2 py-0.5 text-[11px] font-medium">
              <Globe className="h-3 w-3" /> Export-ready
            </span>
          )}
        </div>
        <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
          <span className="font-bold text-gov-blue">{formatINR(product.priceInr)}</span>
          <span className="text-xs text-muted-foreground">
            by {product.artisanName.split(" ")[0]}
          </span>
        </div>
      </div>
    </a>
  );
}
