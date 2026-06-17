import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";
import {
  Sparkles,
  Upload,
  Wand2,
  CheckCircle2,
  Loader2,
  ArrowRight,
  ImageIcon,
} from "lucide-react";
import { useArtisans } from "@/lib/artisans-context";
import { useProducts } from "@/lib/products-context";
import { generateListing, isAiConfigured, type GeneratedListing } from "@/lib/ai-listing";
import { CraftImage } from "@/components/CraftImage";
import { categoryForCraft } from "@/lib/products-data";

export const Route = createFileRoute("/sell")({
  head: () => ({
    meta: [
      { title: "List a product — Adi Setu" },
      {
        name: "description",
        content:
          "AI-assisted product onboarding: turn a photo and a few details into a marketplace listing.",
      },
    ],
  }),
  component: SellPage,
});

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return Math.abs(h) % 1000;
}

function SellPage() {
  const { artisans } = useArtisans();
  const { addProduct } = useProducts();
  const fileRef = useRef<HTMLInputElement>(null);

  const [artisanId, setArtisanId] = useState("");
  const [craft, setCraft] = useState("");
  const [materials, setMaterials] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [exportReady, setExportReady] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState<string>("");

  const [generating, setGenerating] = useState(false);
  const [listing, setListing] = useState<GeneratedListing | null>(null);
  const [title, setTitle] = useState("");
  const [publishedId, setPublishedId] = useState<string | null>(null);

  const artisan = useMemo(() => artisans.find((a) => a.id === artisanId), [artisans, artisanId]);
  const sortedArtisans = useMemo(
    () => [...artisans].sort((a, b) => a.name.localeCompare(b.name)),
    [artisans],
  );

  const onPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setPhotoName(f.name);
    const u = URL.createObjectURL(f);
    setPhoto(u);
  };

  const canGenerate = !!artisan;

  const generate = () => {
    if (!artisan) return;
    setGenerating(true);
    setListing(null);
    // brief delay to convey "AI is working" (simulated)
    setTimeout(() => {
      const g = generateListing({
        artisan,
        craft: craft || artisan.craft,
        materials,
        priceHint: typeof price === "number" ? price : undefined,
        exportReady,
        photoName,
      });
      setListing(g);
      setTitle(g.title);
      if (price === "") setPrice(1500);
      setGenerating(false);
    }, 900);
  };

  const publish = () => {
    if (!artisan || !listing) return;
    const id = `PR-${artisan.id}-c${Date.now().toString(36)}`;
    const category = categoryForCraft(craft || artisan.craft);
    addProduct({
      id,
      artisanId: artisan.id,
      artisanName: artisan.name,
      craft: craft || artisan.craft,
      state: artisan.state,
      stateCode: artisan.stateCode,
      name: title || listing.title,
      category,
      description: listing.description,
      priceInr: typeof price === "number" ? price : 1500,
      materials: materials
        .split(/[,;]/)
        .map((m) => m.trim())
        .filter(Boolean),
      imageSeed: hash(id),
      marketplaceReady: true,
      exportReady,
      createdDate: new Date().toISOString(),
    });
    setPublishedId(id);
  };

  const startOver = () => {
    setListing(null);
    setPublishedId(null);
    setTitle("");
    setMaterials("");
    setPrice("");
    setPhoto(null);
    setPhotoName("");
  };

  const inputCls = "w-full rounded-md border border-border bg-white px-3 py-2 text-sm";

  if (publishedId) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="mx-auto h-16 w-16 rounded-full bg-gov-green/10 flex items-center justify-center text-gov-green">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h1 className="mt-4 text-2xl font-bold">Listing published</h1>
        <p className="mt-1 text-muted-foreground">{title} is now live in the marketplace.</p>
        <div className="mt-6 flex justify-center gap-3 flex-wrap">
          <a
            href={`/market/${publishedId}`}
            className="rounded-md bg-gov-blue px-5 py-2 text-sm font-semibold text-white hover:bg-gov-blue-dark"
          >
            View listing
          </a>
          <button
            onClick={startOver}
            className="rounded-md border-2 border-gov-blue px-5 py-2 text-sm font-semibold text-gov-blue hover:bg-gov-blue-tint"
          >
            List another
          </button>
        </div>
      </div>
    );
  }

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
        / List a product
      </nav>
      <h1 className="text-3xl font-bold flex items-center gap-2">
        <Sparkles className="h-7 w-7 text-gov-blue" /> AI product onboarding
      </h1>
      <p className="text-muted-foreground mt-1">
        A photo and a few details become a full listing — title, description, keywords and {`Hindi`}{" "}
        copy.
        <span className="ml-1 inline-flex items-center rounded-full bg-gov-blue-tint text-gov-blue px-2 py-0.5 text-xs font-medium align-middle">
          {isAiConfigured() ? "AI enabled" : "Simulated (no AI key)"}
        </span>
      </p>

      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {/* Inputs */}
        <div className="rounded-xl border border-border bg-white p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="sell-artisan">
              Artisan
            </label>
            <select
              id="sell-artisan"
              aria-label="Artisan"
              className={inputCls}
              value={artisanId}
              onChange={(e) => {
                setArtisanId(e.target.value);
                setCraft("");
              }}
            >
              <option value="">Select a registered artisan…</option>
              {sortedArtisans.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} — {a.craft} ({a.id})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Product photo (optional)</label>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="w-full rounded-md border-2 border-dashed border-border p-4 text-center hover:border-gov-blue flex flex-col items-center gap-2"
            >
              {photo ? (
                <img src={photo} alt="Selected product" className="max-h-32 rounded" />
              ) : (
                <>
                  <Upload className="h-6 w-6 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Click to upload a photo</span>
                </>
              )}
              {photoName && <span className="text-xs text-gov-green">{photoName}</span>}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={onPhoto}
              className="hidden"
              aria-label="Upload product photo"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="sell-craft">
              Craft / technique
            </label>
            <input
              id="sell-craft"
              className={inputCls}
              value={craft}
              onChange={(e) => setCraft(e.target.value)}
              placeholder={artisan?.craft || "e.g. Warli Painting"}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="sell-mat">
              Materials (comma separated)
            </label>
            <input
              id="sell-mat"
              className={inputCls}
              value={materials}
              onChange={(e) => setMaterials(e.target.value)}
              placeholder="e.g. handmade paper, natural pigments"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="sell-price">
                Price (₹)
              </label>
              <input
                id="sell-price"
                type="number"
                min={0}
                className={inputCls}
                value={price}
                onChange={(e) => setPrice(e.target.value === "" ? "" : Number(e.target.value))}
                placeholder="1500"
              />
            </div>
            <label className="flex items-end gap-2 text-sm pb-2 cursor-pointer">
              <input
                type="checkbox"
                checked={exportReady}
                onChange={(e) => setExportReady(e.target.checked)}
                className="accent-gov-blue h-4 w-4"
              />
              Export-ready
            </label>
          </div>

          <button
            onClick={generate}
            disabled={!canGenerate || generating}
            className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-gov-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-gov-blue-dark disabled:opacity-40"
          >
            {generating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Generating listing…
              </>
            ) : (
              <>
                <Wand2 className="h-4 w-4" /> Generate listing
              </>
            )}
          </button>
          {!canGenerate && (
            <p className="text-xs text-muted-foreground">Select an artisan to begin.</p>
          )}
        </div>

        {/* Generated listing */}
        <div className="rounded-xl border border-border bg-white p-5">
          {!listing ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground py-10">
              <ImageIcon className="h-10 w-10 mb-2" />
              <p className="text-sm">The generated listing will appear here.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="aspect-[4/3] rounded-lg overflow-hidden border border-border">
                {photo ? (
                  <img src={photo} alt="Product" className="w-full h-full object-cover" />
                ) : (
                  <CraftImage
                    category={listing.category}
                    craft={craft || artisan?.craft}
                    seed={hash(craft + materials)}
                    className="w-full h-full"
                  />
                )}
              </div>
              <div>
                <label
                  className="block text-xs font-medium text-muted-foreground mb-1"
                  htmlFor="gen-title"
                >
                  Title (editable)
                </label>
                <input
                  id="gen-title"
                  className={inputCls}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div className="text-sm">
                <span className="font-semibold">AI-detected category: </span>
                <span className="inline-flex rounded-full bg-gov-blue-tint text-gov-blue px-2 py-0.5 text-xs font-medium">
                  {listing.category}
                </span>
              </div>
              <div>
                <div className="text-xs font-medium text-muted-foreground mb-1">Description</div>
                <p className="text-sm text-ink leading-relaxed">{listing.description}</p>
              </div>
              <div>
                <div className="text-xs font-medium text-muted-foreground mb-1">Keywords</div>
                <div className="flex flex-wrap gap-1.5">
                  {listing.keywords.map((k) => (
                    <span
                      key={k}
                      className="rounded-full bg-gov-blue-tint text-gov-blue px-2 py-0.5 text-[11px]"
                    >
                      {k}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-lg bg-gov-blue-tint p-3">
                <div className="text-xs font-semibold text-gov-blue mb-1">
                  हिन्दी (Bhashini — simulated)
                </div>
                <div className="text-sm font-medium">{listing.titleHi}</div>
                <p className="text-sm text-muted-foreground mt-1">{listing.descriptionHi}</p>
              </div>
              <button
                onClick={publish}
                className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-gov-green px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
              >
                Publish to marketplace <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
