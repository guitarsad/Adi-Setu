import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { useArtisans } from "@/lib/artisans-context";
import { useProducts } from "@/lib/products-context";
import { formatINR } from "@/components/ProductCard";
import { IndiaCraftMap } from "@/components/IndiaCraftMap";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  Legend,
} from "recharts";
import {
  Users,
  ShieldCheck,
  FileCheck,
  Languages,
  ShoppingBag,
  Store,
  Globe,
  IndianRupee,
} from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Adi Setu" },
      { name: "description", content: "Administrator dashboard for the Adi Setu prototype." },
    ],
  }),
  component: Dashboard,
});

const COLORS = ["#13448F", "#FF671F", "#0F7A06", "#000080", "#B8552F", "#5C6B7A"];

function Kpi({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-white p-5">
      <div className="flex items-center justify-between">
        <span className="chip-icon">{icon}</span>
      </div>
      <div className="mt-3 text-3xl font-bold text-ink">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="mt-2 text-xs text-gov-green">{sub}</div>
    </div>
  );
}

function Dashboard() {
  const { artisans } = useArtisans();
  const { products } = useProducts();

  // Economic-platform metrics
  const productCount = products.length;
  const marketplaceReady = products.filter((p) => p.marketplaceReady).length;
  const exportReady = products.filter((p) => p.exportReady).length;
  const catalogueValue = products
    .filter((p) => p.marketplaceReady)
    .reduce((s, p) => s + p.priceInr, 0);
  const byCategory = useMemo(() => {
    const m: Record<string, number> = {};
    products.forEach((p) => {
      m[p.category] = (m[p.category] || 0) + 1;
    });
    return Object.entries(m)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [products]);

  const total = artisans.length;
  const verifiedPct = total
    ? Math.round((artisans.filter((a) => a.aadhaarVerified).length / total) * 100)
    : 0;
  const consentPct = total
    ? Math.round((artisans.filter((a) => a.consentRecorded).length / total) * 100)
    : 0;
  const langs = new Set(artisans.map((a) => a.language)).size;

  const byState = useMemo(() => {
    const m: Record<string, number> = {};
    artisans.forEach((a) => {
      m[a.state] = (m[a.state] || 0) + 1;
    });
    return Object.entries(m)
      .map(([state, count]) => ({ state, count }))
      .sort((a, b) => b.count - a.count);
  }, [artisans]);

  const byCraft = useMemo(() => {
    const m: Record<string, number> = {};
    artisans.forEach((a) => {
      m[a.craft] = (m[a.craft] || 0) + 1;
    });
    return Object.entries(m)
      .map(([craft, count]) => ({ craft, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
  }, [artisans]);

  const byChannel = useMemo(() => {
    const m: Record<string, number> = {};
    artisans.forEach((a) => {
      m[a.channel] = (m[a.channel] || 0) + 1;
    });
    return Object.entries(m).map(([name, value]) => ({ name, value }));
  }, [artisans]);

  const byMonth = useMemo(() => {
    const m: Record<string, number> = {};
    artisans.forEach((a) => {
      const d = new Date(a.onboardedDate);
      const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      m[k] = (m[k] || 0) + 1;
    });
    return Object.entries(m)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, count]) => ({ month, count }));
  }, [artisans]);

  const byLanguage = useMemo(() => {
    const m: Record<string, number> = {};
    artisans.forEach((a) => {
      m[a.language] = (m[a.language] || 0) + 1;
    });
    return Object.entries(m)
      .map(([language, count]) => ({ language, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
  }, [artisans]);

  const recent = useMemo(
    () => [...artisans].sort((a, b) => b.onboardedDate.localeCompare(a.onboardedDate)).slice(0, 8),
    [artisans],
  );

  const duplicates = artisans.filter((a) => a.dedupStatus === "Merged").length;
  const pending = artisans.filter((a) => !a.aadhaarVerified).length;
  const completeness = total
    ? Math.round(
        (artisans.filter((a) => a.aadhaarVerified && a.consentRecorded).length / total) * 100,
      )
    : 0;

  const card = "rounded-xl border border-border bg-white p-5";

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <nav className="text-sm text-muted-foreground mb-3">
        <Link to="/" className="hover:underline">
          Home
        </Link>{" "}
        / Dashboard
      </nav>
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold">Ministry dashboard</h1>
          <p className="text-muted-foreground">
            Demo data · updates live as artisans are onboarded in this session
          </p>
        </div>
        <span className="text-xs rounded-full bg-gov-blue-tint text-gov-blue border border-border px-3 py-1">
          Demo login: any officer
        </span>
      </div>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <Kpi
          icon={<Users className="h-5 w-5" />}
          label="Total artisans profiled"
          value={total.toLocaleString("en-IN")}
          sub="↑ last 30 days"
        />
        <Kpi
          icon={<ShieldCheck className="h-5 w-5" />}
          label="Aadhaar verified"
          value={`${verifiedPct}%`}
          sub="Target ≥ 90%"
        />
        <Kpi
          icon={<FileCheck className="h-5 w-5" />}
          label="Consent recorded"
          value={`${consentPct}%`}
          sub="DPDP aligned"
        />
        <Kpi
          icon={<Languages className="h-5 w-5" />}
          label="Languages live"
          value={String(langs)}
          sub="via Bhashini"
        />
      </div>

      {/* Economic platform metrics */}
      <div className="mt-8 flex items-center gap-2">
        <ShoppingBag className="h-5 w-5 text-gov-blue" />
        <h2 className="text-lg font-bold">Economic platform</h2>
        <span className="text-xs text-muted-foreground">— from registry to market</span>
      </div>
      <div className="mt-3 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Kpi
          icon={<ShoppingBag className="h-5 w-5" />}
          label="Products listed"
          value={productCount.toLocaleString("en-IN")}
          sub="across all artisans"
        />
        <Kpi
          icon={<Store className="h-5 w-5" />}
          label="Marketplace-ready"
          value={marketplaceReady.toLocaleString("en-IN")}
          sub={`${productCount ? Math.round((marketplaceReady / productCount) * 100) : 0}% of catalogue`}
        />
        <Kpi
          icon={<Globe className="h-5 w-5" />}
          label="Export-ready"
          value={exportReady.toLocaleString("en-IN")}
          sub="GeM / global markets"
        />
        <Kpi
          icon={<IndianRupee className="h-5 w-5" />}
          label="Catalogue value"
          value={formatINR(catalogueValue)}
          sub="listed, marketplace-ready"
        />
      </div>

      <div className="mt-4 grid lg:grid-cols-3 gap-4">
        <div className={`${card} lg:col-span-1`}>
          <h2 className="text-lg font-bold mb-3">Products by category</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={byCategory}
                dataKey="value"
                nameKey="name"
                innerRadius={45}
                outerRadius={85}
                paddingAngle={2}
              >
                {byCategory.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className={`${card} lg:col-span-2`}>
          <h2 className="text-lg font-bold mb-3">Market readiness</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart
              data={[
                { stage: "Listed", count: productCount },
                { stage: "Marketplace-ready", count: marketplaceReady },
                { stage: "Export-ready", count: exportReady },
              ]}
            >
              <CartesianGrid stroke="#eef2f7" />
              <XAxis dataKey="stage" stroke="#5C6B7A" fontSize={12} />
              <YAxis stroke="#5C6B7A" fontSize={12} />
              <Tooltip />
              <Bar dataKey="count" fill="#13448F" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Artisans & crafts across India */}
      <div className="mt-8 flex items-center gap-2">
        <h2 className="text-lg font-bold">Artisans &amp; signature crafts across India</h2>
        <span className="text-xs text-muted-foreground">— 27 States/UTs</span>
      </div>
      <div className="mt-3">
        <IndiaCraftMap compact />
      </div>

      <div className="mt-6 grid lg:grid-cols-3 gap-4">
        <div className={`${card} lg:col-span-2`}>
          <h2 className="text-lg font-bold mb-3">Artisans by state</h2>
          <div className="text-xs text-muted-foreground mb-2">Ranked view</div>
          <ul className="space-y-1.5 max-h-[360px] overflow-auto pr-2">
            {byState.map((s) => {
              const max = byState[0].count;
              return (
                <li key={s.state} className="flex items-center gap-3 text-sm">
                  <span className="w-40 truncate">{s.state}</span>
                  <div className="flex-1 h-3 rounded bg-gov-blue-tint overflow-hidden">
                    <div
                      className="h-full bg-gov-blue"
                      style={{ width: `${(s.count / max) * 100}%` }}
                    />
                  </div>
                  <span className="w-10 text-right font-medium">{s.count}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <div className={card}>
          <h2 className="text-lg font-bold mb-3">Onboarding channel</h2>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={byChannel}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={90}
                paddingAngle={2}
              >
                {byChannel.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-4 grid lg:grid-cols-2 gap-4">
        <div className={card}>
          <h2 className="text-lg font-bold mb-3">Top crafts</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={byCraft} layout="vertical" margin={{ left: 30 }}>
              <CartesianGrid stroke="#eef2f7" />
              <XAxis type="number" stroke="#5C6B7A" fontSize={12} />
              <YAxis type="category" dataKey="craft" stroke="#5C6B7A" fontSize={11} width={130} />
              <Tooltip />
              <Bar dataKey="count" fill="#13448F" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className={card}>
          <h2 className="text-lg font-bold mb-3">Onboardings per month</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={byMonth}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF671F" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#FF671F" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#eef2f7" />
              <XAxis dataKey="month" stroke="#5C6B7A" fontSize={12} />
              <YAxis stroke="#5C6B7A" fontSize={12} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="count"
                stroke="#FF671F"
                strokeWidth={2}
                fill="url(#g1)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-4 grid lg:grid-cols-3 gap-4">
        <div className={`${card} lg:col-span-2`}>
          <h2 className="text-lg font-bold mb-3">Top languages used</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={byLanguage}>
              <CartesianGrid stroke="#eef2f7" />
              <XAxis dataKey="language" stroke="#5C6B7A" fontSize={12} />
              <YAxis stroke="#5C6B7A" fontSize={12} />
              <Tooltip />
              <Bar dataKey="count" fill="#0F7A06" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className={card}>
          <h2 className="text-lg font-bold mb-3">Data quality</h2>
          <div className="grid grid-cols-1 gap-3">
            <Stat label="Profile completeness" value={`${completeness}%`} tone="green" />
            <Stat label="Duplicates resolved" value={String(duplicates)} tone="blue" />
            <Stat label="Pending verification" value={String(pending)} tone="warn" />
          </div>
        </div>
      </div>

      <div className={`${card} mt-4`}>
        <h2 className="text-lg font-bold mb-3">Recent onboardings</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground">
              <tr>
                <th className="py-2 px-2">ID</th>
                <th className="px-2">Name</th>
                <th className="px-2">Craft</th>
                <th className="px-2">State</th>
                <th className="px-2">Channel</th>
                <th className="px-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((a) => (
                <tr key={a.id} className="border-t border-border">
                  <td className="py-2 px-2 font-mono text-xs">
                    <Link
                      to="/registry/$id"
                      params={{ id: a.id }}
                      className="text-gov-blue hover:underline"
                    >
                      {a.id}
                    </Link>
                  </td>
                  <td className="px-2">{a.name}</td>
                  <td className="px-2">{a.craft}</td>
                  <td className="px-2">{a.state}</td>
                  <td className="px-2">{a.channel}</td>
                  <td className="px-2">{new Date(a.onboardedDate).toLocaleDateString("en-IN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "green" | "blue" | "warn";
}) {
  const map = { green: "text-gov-green", blue: "text-gov-blue", warn: "text-warn" };
  return (
    <div className="rounded-lg bg-gov-blue-tint p-3">
      <div className={`text-2xl font-bold ${map[tone]}`}>{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}
