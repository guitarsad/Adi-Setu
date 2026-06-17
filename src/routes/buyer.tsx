import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Sparkles, Users, RotateCcw } from "lucide-react";
import { useProducts } from "@/lib/products-context";
import { PRODUCT_CATEGORIES } from "@/lib/products-data";
import { STATES } from "@/lib/artisans-data";
import { ProductCard } from "@/components/ProductCard";
import { logBuyerQuery } from "@/lib/supabase";

export const Route = createFileRoute("/buyer")({
  head: () => ({
    meta: [
      { title: "Find artisans — Adi Setu" },
      {
        name: "description",
        content:
          "Tell us what you're sourcing and we'll match you to verified tribal artisans and products.",
      },
    ],
  }),
  component: BuyerMatch,
});

const QUANTITIES = ["Sample (1–10)", "Small batch (10–100)", "Bulk (100+)"];

function BuyerMatch() {
  const { products } = useProducts();
  const [category, setCategory] = useState("");
  const [craft, setCraft] = useState("");
  const [state, setState] = useState("");
  const [quantity, setQuantity] = useState(QUANTITIES[1]);
  const [market, setMarket] = useState<"Domestic" | "Export">("Domestic");
  const [submitted, setSubmitted] = useState(false);

  const crafts = useMemo(
    () => Array.from(new Set(products.map((p) => p.craft))).sort(),
    [products],
  );

  const matches = useMemo(() => {
    if (!submitted) return [];
    const scored = products
      .filter((p) => !category || p.category === category)
      .filter((p) => !craft || p.craft === craft)
      .filter((p) => !state || p.state === state)
      .filter((p) => (market === "Export" ? p.exportReady : true))
      .map((p) => {
        let score = 0;
        if (category && p.category === category) score += 3;
        if (craft && p.craft === craft) score += 3;
        if (state && p.state === state) score += 2;
        if (market === "Export" && p.exportReady) score += 2;
        if (p.marketplaceReady) score += 1;
        return { p, score };
      })
      .sort((a, b) => b.score - a.score);
    return scored.map((s) => s.p);
  }, [submitted, products, category, craft, state, market]);

  const artisanCount = useMemo(() => new Set(matches.map((p) => p.artisanId)).size, [matches]);

  const run = () => {
    logBuyerQuery({
      category: category || "Any",
      craft: craft || "Any",
      geography: state || "Any",
      quantity,
      market,
    });
    setSubmitted(true);
  };
  const reset = () => setSubmitted(false);

  const selectCls = "w-full rounded-md border border-border bg-white px-3 py-2 text-sm";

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
        / Find artisans
      </nav>
      <h1 className="text-3xl font-bold flex items-center gap-2">
        <Sparkles className="h-7 w-7 text-gov-blue" /> Find artisans for your needs
      </h1>
      <p className="text-muted-foreground mt-1">
        Answer five quick questions and we'll match you to verified tribal artisans and products.
      </p>

      <div className="mt-6 grid md:grid-cols-2 gap-5">
        {/* Questions */}
        <div className="rounded-xl border border-border bg-white p-5 space-y-4">
          <Field n={1} label="What are you sourcing?">
            <select
              aria-label="Category"
              className={selectCls}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Any category</option>
              {PRODUCT_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>
          <Field n={2} label="Specific craft or technique?">
            <select
              aria-label="Craft"
              className={selectCls}
              value={craft}
              onChange={(e) => setCraft(e.target.value)}
            >
              <option value="">Any craft</option>
              {crafts.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>
          <Field n={3} label="Preferred region?">
            <select
              aria-label="State"
              className={selectCls}
              value={state}
              onChange={(e) => setState(e.target.value)}
            >
              <option value="">Any state</option>
              {STATES.map((s) => (
                <option key={s.code} value={s.state}>
                  {s.state}
                </option>
              ))}
            </select>
          </Field>
          <Field n={4} label="Order quantity?">
            <select
              aria-label="Quantity"
              className={selectCls}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            >
              {QUANTITIES.map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </select>
          </Field>
          <Field n={5} label="Market?">
            <div className="flex gap-2">
              {(["Domestic", "Export"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={market === m}
                  onClick={() => setMarket(m)}
                  className={`flex-1 rounded-md border-2 px-3 py-2 text-sm font-medium ${market === m ? "border-gov-blue bg-gov-blue-tint text-gov-blue" : "border-border hover:border-gov-blue"}`}
                >
                  {m}
                </button>
              ))}
            </div>
          </Field>
          <div className="flex gap-2 pt-1">
            <button
              onClick={run}
              className="inline-flex items-center gap-2 rounded-md bg-gov-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-gov-blue-dark"
            >
              <Search className="h-4 w-4" /> Find matches
            </button>
            {submitted && (
              <button
                onClick={reset}
                className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium"
              >
                <RotateCcw className="h-4 w-4" /> Start over
              </button>
            )}
          </div>
        </div>

        {/* Summary panel */}
        <div className="rounded-xl border border-border bg-gov-blue-tint p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-gov-blue">
            Your sourcing brief
          </div>
          <dl className="mt-3 space-y-2 text-sm">
            <Brief k="Category" v={category || "Any"} />
            <Brief k="Craft" v={craft || "Any"} />
            <Brief k="Region" v={state || "Any"} />
            <Brief k="Quantity" v={quantity} />
            <Brief k="Market" v={market} />
          </dl>
          {submitted && (
            <div className="mt-4 rounded-lg bg-white p-4 flex items-center gap-3">
              <Users className="h-8 w-8 text-gov-blue" />
              <div>
                <div className="text-2xl font-bold text-gov-blue">{artisanCount}</div>
                <div className="text-xs text-muted-foreground">
                  artisans · {matches.length} products matched
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      {submitted && (
        <div className="mt-8">
          <h2 className="text-xl font-bold">Matched products</h2>
          {matches.length === 0 ? (
            <p className="mt-3 text-muted-foreground">
              No matches for this brief — try widening the craft, region or market.
            </p>
          ) : (
            <div className="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {matches.slice(0, 12).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
          {matches.length > 12 && (
            <p className="mt-4 text-sm text-muted-foreground">
              Showing the top 12 of {matches.length} matches. Refine your brief to narrow further.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function Field({ n, label, children }: { n: number; label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-1.5">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gov-blue text-white text-[11px] font-bold">
          {n}
        </span>
        <label className="text-sm font-medium">{label}</label>
      </div>
      {children}
    </div>
  );
}
function Brief({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted-foreground">{k}</dt>
      <dd className="font-medium text-right">{v}</dd>
    </div>
  );
}
