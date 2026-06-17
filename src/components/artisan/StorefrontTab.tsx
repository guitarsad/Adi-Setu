import { useMemo, useState } from "react";
import { Pencil, Save, X, Store } from "lucide-react";
import type { Artisan } from "@/lib/artisans-data";
import { useArtisans } from "@/lib/artisans-context";
import { useProducts } from "@/lib/products-context";
import { ProductCard } from "@/components/ProductCard";

function defaultTagline(a: Artisan) {
  return `${a.craft} from ${a.village}, ${a.state}`;
}
function defaultBio(a: Artisan) {
  return `${a.name} is a ${a.craft} artisan of the ${a.tribe} community in ${a.village}, ${a.state}. Every piece is handmade using techniques passed down across generations.`;
}

export function StorefrontTab({
  artisan,
  editable = false,
}: {
  artisan: Artisan;
  editable?: boolean;
}) {
  const { updateArtisan } = useArtisans();
  const { products } = useProducts();
  const [editing, setEditing] = useState(false);
  const [tagline, setTagline] = useState(artisan.tagline ?? "");
  const [bio, setBio] = useState(artisan.bio ?? "");

  const mine = useMemo(
    () => products.filter((p) => p.artisanId === artisan.id),
    [products, artisan.id],
  );

  const save = () => {
    updateArtisan(artisan.id, {
      tagline: tagline.trim() || undefined,
      bio: bio.trim() || undefined,
    });
    setEditing(false);
  };
  const cancel = () => {
    setTagline(artisan.tagline ?? "");
    setBio(artisan.bio ?? "");
    setEditing(false);
  };

  return (
    <div>
      {/* Storefront banner */}
      <div className="rounded-xl border border-border overflow-hidden bg-white">
        <div className="h-24 bg-gradient-to-r from-gov-blue to-gov-blue-dark relative">
          <div className="absolute inset-0 opacity-20" aria-hidden="true">
            <svg viewBox="0 0 400 96" className="w-full h-full" preserveAspectRatio="none">
              {Array.from({ length: 24 }, (_, i) => (
                <circle key={i} cx={(i * 17) % 400} cy={(i * 29) % 96} r="3" fill="#fff" />
              ))}
            </svg>
          </div>
        </div>
        <div className="px-5 pb-5">
          <div className="-mt-8 mb-2 flex items-end justify-between gap-3 flex-wrap">
            <div className="h-16 w-16 rounded-xl bg-white border border-border flex items-center justify-center text-2xl font-bold text-gov-blue shadow-sm">
              {artisan.name.charAt(0)}
            </div>
            {editable && !editing && (
              <button
                onClick={() => setEditing(true)}
                className="inline-flex items-center gap-2 rounded-md border-2 border-gov-blue px-3 py-1.5 text-sm font-semibold text-gov-blue hover:bg-gov-blue-tint"
              >
                <Pencil className="h-3.5 w-3.5" /> Edit storefront (demo)
              </button>
            )}
          </div>

          {editing ? (
            <div className="space-y-3">
              <div>
                <label
                  className="block text-xs font-medium text-muted-foreground mb-1"
                  htmlFor="sf-tagline"
                >
                  Tagline
                </label>
                <input
                  id="sf-tagline"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder={defaultTagline(artisan)}
                  className="w-full rounded-md border border-border px-3 py-2 text-sm"
                  maxLength={120}
                />
              </div>
              <div>
                <label
                  className="block text-xs font-medium text-muted-foreground mb-1"
                  htmlFor="sf-bio"
                >
                  About
                </label>
                <textarea
                  id="sf-bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder={defaultBio(artisan)}
                  rows={4}
                  className="w-full rounded-md border border-border px-3 py-2 text-sm"
                  maxLength={600}
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={save}
                  className="inline-flex items-center gap-2 rounded-md bg-gov-blue px-4 py-2 text-sm font-semibold text-white hover:bg-gov-blue-dark"
                >
                  <Save className="h-4 w-4" /> Save
                </button>
                <button
                  onClick={cancel}
                  className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium"
                >
                  <X className="h-4 w-4" /> Cancel
                </button>
              </div>
            </div>
          ) : (
            <div>
              <h2 className="text-xl font-bold">{artisan.name}</h2>
              <p className="text-gov-blue font-medium">
                {artisan.tagline?.trim() || defaultTagline(artisan)}
              </p>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                {artisan.bio?.trim() || defaultBio(artisan)}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Products */}
      <div className="mt-6 flex items-center gap-2">
        <Store className="h-4 w-4 text-gov-blue" />
        <h3 className="font-bold">Products ({mine.length})</h3>
      </div>
      {mine.length === 0 ? (
        <p className="mt-3 text-sm text-muted-foreground">No products listed yet.</p>
      ) : (
        <div className="mt-3 grid grid-cols-2 md:grid-cols-3 gap-4">
          {mine.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
