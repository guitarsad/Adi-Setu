import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Globe, ShoppingBag } from "lucide-react";
import { useProducts } from "@/lib/products-context";
import { PRODUCT_CATEGORIES } from "@/lib/products-data";
import { STATES } from "@/lib/artisans-data";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/market/")({
  head: () => ({
    meta: [
      { title: "Marketplace — Adi Setu" },
      {
        name: "description",
        content:
          "Browse handmade tribal crafts from verified artisans on the Adi Setu marketplace.",
      },
    ],
  }),
  component: Marketplace,
});

const PAGE_SIZE = 24;

function Marketplace() {
  const { products } = useProducts();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [state, setState] = useState("");
  const [craft, setCraft] = useState("");
  const [exportOnly, setExportOnly] = useState(false);
  const [page, setPage] = useState(1);

  const crafts = useMemo(
    () => Array.from(new Set(products.map((p) => p.craft))).sort(),
    [products],
  );

  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return products.filter(
      (p) =>
        (!qq ||
          p.name.toLowerCase().includes(qq) ||
          p.craft.toLowerCase().includes(qq) ||
          p.artisanName.toLowerCase().includes(qq)) &&
        (!category || p.category === category) &&
        (!state || p.state === state) &&
        (!craft || p.craft === craft) &&
        (!exportOnly || p.exportReady),
    );
  }, [products, q, category, state, craft, exportOnly]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const reset = () => setPage(1);
  const selectCls = "rounded-md border border-border bg-white px-2 py-2 text-sm";

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <nav className="text-sm text-muted-foreground mb-3">
        <Link to="/" className="hover:underline">
          Home
        </Link>{" "}
        / Marketplace
      </nav>
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <ShoppingBag className="h-7 w-7 text-gov-blue" /> Marketplace
          </h1>
          <p className="text-muted-foreground">
            {filtered.length.toLocaleString("en-IN")} handmade products from verified tribal
            artisans
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <a
            href="/sell"
            className="inline-flex items-center gap-2 rounded-md border-2 border-gov-blue px-4 py-2 text-sm font-semibold text-gov-blue hover:bg-gov-blue-tint"
          >
            List a product (AI)
          </a>
          <a
            href="/buyer"
            className="inline-flex items-center gap-2 rounded-md bg-gov-blue px-4 py-2 text-sm font-semibold text-white hover:bg-gov-blue-dark"
          >
            Find artisans for my needs
          </a>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-border bg-white p-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                reset();
              }}
              placeholder="Search product, craft or artisan"
              aria-label="Search"
              className="w-full rounded-md border border-border pl-9 pr-3 py-2 text-sm"
            />
          </div>
          <select
            aria-label="Category"
            className={selectCls}
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              reset();
            }}
          >
            <option value="">All categories</option>
            {PRODUCT_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            aria-label="State"
            className={selectCls}
            value={state}
            onChange={(e) => {
              setState(e.target.value);
              reset();
            }}
          >
            <option value="">All states</option>
            {STATES.map((s) => (
              <option key={s.code} value={s.state}>
                {s.state}
              </option>
            ))}
          </select>
          <select
            aria-label="Craft"
            className={selectCls}
            value={craft}
            onChange={(e) => {
              setCraft(e.target.value);
              reset();
            }}
          >
            <option value="">All crafts</option>
            {crafts.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <label className="mt-3 inline-flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={exportOnly}
            onChange={(e) => {
              setExportOnly(e.target.checked);
              reset();
            }}
            className="accent-gov-blue h-4 w-4"
          />
          <Globe className="h-4 w-4 text-gov-green" /> Export-ready only
        </label>
      </div>

      {pageItems.length === 0 ? (
        <p className="mt-8 text-center text-muted-foreground">No products match these filters.</p>
      ) : (
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {pageItems.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      <div className="mt-6 flex items-center justify-between text-sm">
        <div className="text-muted-foreground">
          Page {page} of {totalPages}
        </div>
        <div className="flex gap-2">
          <button
            className="rounded border border-border px-3 py-1.5 disabled:opacity-50"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </button>
          <button
            className="rounded border border-border px-3 py-1.5 disabled:opacity-50"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
