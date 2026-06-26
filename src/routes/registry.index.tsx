import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useArtisans } from "@/lib/artisans-context";
import { STATES } from "@/lib/artisans-data";
import { Search, CheckCircle2, XCircle, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/registry/")({
  head: () => ({ meta: [{ title: "Registry — Adi Setu" }, { name: "description", content: "Searchable directory of artisans in the Adi Setu prototype registry." }] }),
  component: RegistryPage,
});

const PAGE_SIZE = 12;

function Badge({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${ok ? "bg-gov-green/10 text-gov-green" : "bg-muted text-muted-foreground"}`}>
      {ok ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
      {label}
    </span>
  );
}

function RegistryPage() {
  const { artisans } = useArtisans();
  const [q, setQ] = useState("");
  const [state, setState] = useState("");
  const [craft, setCraft] = useState("");
  const [channel, setChannel] = useState("");
  const [source, setSource] = useState("");
  const [verified, setVerified] = useState("");
  const [page, setPage] = useState(1);

  const allCrafts = useMemo(() => Array.from(new Set(artisans.map(a => a.craft))).sort(), [artisans]);

  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return artisans.filter(a =>
      (!qq || a.name.toLowerCase().includes(qq) || a.id.toLowerCase().includes(qq) || a.village.toLowerCase().includes(qq)) &&
      (!state || a.state === state) &&
      (!craft || a.craft === craft) &&
      (!channel || a.channel === channel) &&
      (!source || a.source === source) &&
      (!verified || (verified === "yes" ? a.aadhaarVerified : !a.aadhaarVerified))
    );
  }, [artisans, q, state, craft, channel, source, verified]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const selectCls = "rounded-md border border-border bg-white px-2 py-2 text-sm";

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <nav className="text-sm text-muted-foreground mb-3"><Link to="/" className="hover:underline">Home</Link> / Registry</nav>
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold">Artisan registry</h1>
          <p className="text-muted-foreground">{filtered.length.toLocaleString("en-IN")} of {artisans.length.toLocaleString("en-IN")} records</p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-border bg-white p-4">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input value={q} onChange={e => { setQ(e.target.value); setPage(1); }} placeholder="Search name, Adi Setu ID or village" aria-label="Search" className="w-full rounded-md border border-border pl-9 pr-3 py-2 text-sm" />
          </div>
          <select aria-label="State" className={selectCls} value={state} onChange={e => { setState(e.target.value); setPage(1); }}>
            <option value="">All states</option>
            {STATES.map(s => <option key={s.code} value={s.state}>{s.state}</option>)}
          </select>
          <select aria-label="Craft" className={selectCls} value={craft} onChange={e => { setCraft(e.target.value); setPage(1); }}>
            <option value="">All crafts</option>
            {allCrafts.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select aria-label="Channel" className={selectCls} value={channel} onChange={e => { setChannel(e.target.value); setPage(1); }}>
            <option value="">All channels</option>
            {["WhatsApp", "IVR", "Assisted"].map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select aria-label="Source" className={selectCls} value={source} onChange={e => { setSource(e.target.value); setPage(1); }}>
            <option value="">All sources</option>
            {["TRIFED", "PM Vishwakarma", "Van Dhan", "Handicrafts", "New"].map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="mt-3 flex items-center gap-3 text-sm">
          <label className="flex items-center gap-2">
            <span className="text-muted-foreground">Verified:</span>
            <select aria-label="Verified" className={selectCls} value={verified} onChange={e => { setVerified(e.target.value); setPage(1); }}>
              <option value="">Any</option><option value="yes">Yes</option><option value="no">No</option>
            </select>
          </label>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-border bg-white overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gov-blue-tint text-ink">
            <tr>
              {["Adi Setu ID", "Name", "Craft", "State / District", "Tribe", "Lang", "Channel", "Verified", "Consent", "Source", "Dedup"].map(h => (
                <th key={h} className="text-left font-semibold px-3 py-2 whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageItems.map(a => (
              <tr key={a.id} className="border-t border-border hover:bg-gov-blue-tint/60">
                <td className="px-3 py-2 font-mono text-xs"><Link to="/registry/$id" params={{ id: a.id }} className="text-gov-blue hover:underline">{a.id}</Link></td>
                <td className="px-3 py-2 font-medium">{a.name}</td>
                <td className="px-3 py-2">{a.craft}</td>
                <td className="px-3 py-2">{a.state}<div className="text-xs text-muted-foreground">{a.district}</div></td>
                <td className="px-3 py-2">{a.tribe}</td>
                <td className="px-3 py-2">{a.language}</td>
                <td className="px-3 py-2">{a.channel}</td>
                <td className="px-3 py-2"><Badge ok={a.aadhaarVerified} label={a.aadhaarVerified ? "Verified" : "Pending"} /></td>
                <td className="px-3 py-2"><Badge ok={a.consentRecorded} label={a.consentRecorded ? "Recorded" : "—"} /></td>
                <td className="px-3 py-2"><span className="inline-flex rounded-full bg-gov-blue-tint text-gov-blue border border-border px-2 py-0.5 text-xs">{a.source}</span></td>
                <td className="px-3 py-2">
                  {a.dedupStatus === "Merged"
                    ? <span className="inline-flex items-center gap-1 text-warn text-xs"><ShieldCheck className="h-3 w-3" /> Merged</span>
                    : <span className="text-xs text-muted-foreground">Unique</span>}
                </td>
              </tr>
            ))}
            {pageItems.length === 0 && (
              <tr><td colSpan={11} className="text-center px-3 py-8 text-muted-foreground">No artisans match these filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm">
        <div className="text-muted-foreground">Page {page} of {totalPages}</div>
        <div className="flex gap-2">
          <button className="rounded border border-border px-3 py-1.5 disabled:opacity-50" disabled={page <= 1} onClick={() => setPage(p => Math.max(1, p - 1))}>Previous</button>
          <button className="rounded border border-border px-3 py-1.5 disabled:opacity-50" disabled={page >= totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))}>Next</button>
        </div>
      </div>
    </div>
  );
}
