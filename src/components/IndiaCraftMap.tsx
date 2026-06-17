import { useMemo, useState } from "react";
import { MapPin, BadgeCheck } from "lucide-react";
import { useArtisans } from "@/lib/artisans-context";
import { INDIA_PATH, STATE_CRAFTS, type StateCraft } from "@/lib/state-crafts";

const REGION_COLOR: Record<string, string> = {
  North: "#1A5FB4",
  South: "#0F7A06",
  East: "#C2410C",
  West: "#6D28D9",
  Central: "#B45309",
  Northeast: "#0E7490",
};
const REGIONS = ["North", "South", "East", "West", "Central", "Northeast"];

/** Interactive India map: one dot per State/UT with its signature craft. */
export function IndiaCraftMap({ compact = false }: { compact?: boolean }) {
  const { artisans } = useArtisans();
  const [active, setActive] = useState<StateCraft>(
    () => STATE_CRAFTS.find((s) => s.state === "Uttar Pradesh") ?? STATE_CRAFTS[0],
  );

  const countByState = useMemo(() => {
    const m: Record<string, number> = {};
    artisans.forEach((a) => {
      m[a.state] = (m[a.state] || 0) + 1;
    });
    return m;
  }, [artisans]);

  const totalCrafts = STATE_CRAFTS.reduce((s, x) => s + x.crafts.length, 0);
  const totalGi = STATE_CRAFTS.reduce((s, x) => s + x.giCount, 0);

  return (
    <div className="grid md:grid-cols-[1.2fr_1fr] gap-6 items-start">
      {/* Map */}
      <div className="rounded-xl border border-border bg-white p-4">
        <svg
          viewBox="0 0 410 430"
          className="w-full h-auto"
          role="img"
          aria-label="Map of India showing signature handicrafts of 27 States and Union Territories"
        >
          <path d={INDIA_PATH} fill="#E3ECF7" stroke="#9DB4D4" strokeWidth="1.5" />
          {STATE_CRAFTS.map((s) => {
            const count = countByState[s.state] || 0;
            const r = Math.max(4, Math.min(9, 4 + count / 4));
            const isActive = active.code === s.code;
            return (
              <g
                key={s.code}
                className="cursor-pointer"
                onMouseEnter={() => setActive(s)}
                onClick={() => setActive(s)}
                tabIndex={0}
                onFocus={() => setActive(s)}
                role="button"
                aria-label={`${s.state}: ${s.signatureCraft}`}
              >
                {isActive && (
                  <circle cx={s.x} cy={s.y} r={r + 5} fill={REGION_COLOR[s.region]} opacity="0.2" />
                )}
                <circle
                  cx={s.x}
                  cy={s.y}
                  r={isActive ? r + 1.5 : r}
                  fill={REGION_COLOR[s.region]}
                  stroke="#fff"
                  strokeWidth="1.2"
                  opacity={isActive ? 1 : 0.85}
                >
                  <title>
                    {s.state} — {s.signatureCraft}
                    {count ? ` · ${count} artisans` : ""}
                  </title>
                </circle>
              </g>
            );
          })}
        </svg>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {REGIONS.map((rg) => (
            <span key={rg} className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: REGION_COLOR[rg] }} />{" "}
              {rg}
            </span>
          ))}
        </div>
      </div>

      {/* Detail panel */}
      <div>
        {!compact && (
          <div className="grid grid-cols-3 gap-3 mb-4">
            <Stat value={String(STATE_CRAFTS.length)} label="States / UTs" />
            <Stat value={String(totalCrafts)} label="Craft traditions" />
            <Stat value={String(totalGi)} label="GI-registered" />
          </div>
        )}
        <div className="rounded-xl border border-border bg-white p-5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-gov-blue" /> {active.state}
            <span
              className="ml-auto inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium text-white"
              style={{ background: REGION_COLOR[active.region] }}
            >
              {active.region}
            </span>
          </div>
          <h3 className="mt-2 text-xl font-bold">{active.signatureCraft}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{active.signatureDesc}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {active.crafts.map((c) => (
              <span
                key={c}
                className="rounded-full bg-gov-blue-tint text-gov-blue px-2 py-0.5 text-[11px]"
              >
                {c}
              </span>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-4 text-sm">
            <span className="inline-flex items-center gap-1 text-gov-green font-medium">
              <BadgeCheck className="h-4 w-4" /> {active.giCount} GI craft
              {active.giCount === 1 ? "" : "s"}
            </span>
            {(countByState[active.state] || 0) > 0 && (
              <span className="text-muted-foreground">
                {countByState[active.state]} registered artisans
              </span>
            )}
          </div>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Hover or tap a dot to explore each State's signature craft.
        </p>
      </div>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-border bg-white p-3 text-center">
      <div className="text-2xl font-bold text-gov-blue">{value}</div>
      <div className="text-[11px] text-muted-foreground leading-tight">{label}</div>
    </div>
  );
}
