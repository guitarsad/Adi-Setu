import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useState } from "react";
import {
  Globe,
  Store,
  MapPin,
  BadgeCheck,
  ArrowLeft,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { useProducts } from "@/lib/products-context";
import { useArtisans } from "@/lib/artisans-context";
import { CraftImage } from "@/components/CraftImage";
import { formatINR } from "@/components/ProductCard";

export const Route = createFileRoute("/market/$id")({
  head: ({ params }) => ({ meta: [{ title: `Product ${params.id} — Adi Setu Marketplace` }] }),
  component: ProductDetail,
});

function ProductDetail() {
  const { id } = useParams({ from: "/market/$id" });
  const { products } = useProducts();
  const { artisans } = useArtisans();
  const [enquired, setEnquired] = useState(false);

  const p = products.find((x) => x.id === id);
  if (!p) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Link to="/market" className="mt-4 inline-block text-gov-blue hover:underline">
          Back to marketplace
        </Link>
      </div>
    );
  }
  const artisan = artisans.find((a) => a.id === p.artisanId);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <nav className="text-sm text-muted-foreground mb-3">
        <Link to="/" className="hover:underline">
          Home
        </Link>{" "}
        /{" "}
        <Link to="/market" className="hover:underline">
          Marketplace
        </Link>{" "}
        / {p.name}
      </nav>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-border bg-white overflow-hidden">
          <CraftImage
            category={p.category}
            craft={p.craft}
            seed={p.imageSeed}
            label={p.name}
            className="w-full aspect-square"
          />
        </div>

        <div>
          <div className="text-sm text-muted-foreground">
            {p.category} · {p.craft}
          </div>
          <h1 className="mt-1 text-2xl font-bold">{p.name}</h1>
          <div className="mt-2 text-3xl font-bold text-gov-blue">{formatINR(p.priceInr)}</div>

          <div className="mt-3 flex flex-wrap gap-2">
            {p.marketplaceReady && (
              <span className="inline-flex items-center gap-1 rounded-full bg-gov-blue-tint text-gov-blue px-2.5 py-1 text-xs font-medium">
                <Store className="h-3 w-3" /> Marketplace-ready
              </span>
            )}
            {p.exportReady && (
              <span className="inline-flex items-center gap-1 rounded-full bg-gov-green/10 text-gov-green px-2.5 py-1 text-xs font-medium">
                <Globe className="h-3 w-3" /> Export-ready
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-full bg-gov-blue-tint text-gov-blue px-2.5 py-1 text-xs font-medium">
              <MapPin className="h-3 w-3" /> {p.state}
            </span>
          </div>

          <p className="mt-4 text-sm text-ink leading-relaxed">{p.description}</p>

          {p.materials.length > 0 && (
            <div className="mt-4 text-sm">
              <span className="font-semibold">Materials: </span>
              <span className="text-muted-foreground">{p.materials.join(", ")}</span>
            </div>
          )}

          {/* Buyer actions (demo) */}
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => setEnquired(true)}
              disabled={enquired}
              className="inline-flex items-center gap-2 rounded-md bg-gov-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-gov-blue-dark disabled:opacity-60"
            >
              {enquired ? (
                <>
                  <CheckCircle2 className="h-4 w-4" /> Enquiry sent (demo)
                </>
              ) : (
                <>
                  <MessageCircle className="h-4 w-4" /> Enquire to artisan
                </>
              )}
            </button>
            {artisan && (
              <a
                href={`/p/${artisan.id}`}
                className="inline-flex items-center gap-2 rounded-md border-2 border-gov-blue px-5 py-2.5 text-sm font-semibold text-gov-blue hover:bg-gov-blue-tint"
              >
                View artisan
              </a>
            )}
          </div>
          {enquired && (
            <p className="mt-2 text-xs text-muted-foreground">
              Demo only — no message is actually sent.
            </p>
          )}
        </div>
      </div>

      {/* Artisan card */}
      {artisan && (
        <div className="mt-8 rounded-xl border border-border bg-white p-5 flex items-center gap-4 flex-wrap">
          <div className="h-12 w-12 rounded-full bg-gov-blue-tint flex items-center justify-center text-lg font-bold text-gov-blue">
            {artisan.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-[180px]">
            <div className="font-bold flex items-center gap-2">
              {artisan.name}
              {artisan.aadhaarVerified && <BadgeCheck className="h-4 w-4 text-gov-green" />}
            </div>
            <div className="text-sm text-muted-foreground">
              {artisan.craft} · {artisan.tribe} · {artisan.village}, {artisan.state}
            </div>
          </div>
          <Link
            to="/registry/$id"
            params={{ id: artisan.id }}
            className="inline-flex items-center gap-1 text-sm font-medium text-gov-blue hover:underline"
          >
            Registry profile
          </Link>
        </div>
      )}

      <Link
        to="/market"
        className="mt-8 inline-flex items-center gap-1 text-sm text-gov-blue hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Back to marketplace
      </Link>
    </div>
  );
}
