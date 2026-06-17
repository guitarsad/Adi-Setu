import { useEffect, useState } from "react";
import { Download, Link2, Loader2 } from "lucide-react";
import type { Artisan } from "@/lib/artisans-data";
import { qrDataUrl, publicProfileUrl } from "@/lib/qr";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function buildCardSvg(a: Artisan, qr: string): string {
  const initial = esc(a.name.charAt(0).toUpperCase());
  const badges: string[] = [];
  if (a.aadhaarVerified) badges.push("Aadhaar verified");
  if (a.consentRecorded) badges.push("Consent recorded");
  const badgeEls = badges
    .map((b, i) => {
      const x = 150 + i * 168;
      return `<g transform="translate(${x},196)">
        <rect width="160" height="24" rx="12" fill="#0F7A06" opacity="0.1"/>
        <circle cx="14" cy="12" r="5" fill="none" stroke="#0F7A06" stroke-width="1.6"/>
        <path d="M11 12 l2 2 l4 -4" fill="none" stroke="#0F7A06" stroke-width="1.6"/>
        <text x="26" y="16" font-size="11" font-family="Noto Sans, sans-serif" font-weight="600" fill="#0F7A06">${esc(b)}</text>
      </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 420" width="700" height="420" font-family="Noto Sans, system-ui, sans-serif">
    <rect width="700" height="420" rx="16" fill="#FFFFFF" stroke="#D9E1EC" stroke-width="2"/>
    <rect x="2" y="2" width="696" height="6" rx="3" fill="#FF671F"/>
    <rect x="2" y="8" width="696" height="6" fill="#FFFFFF"/>
    <rect x="2" y="14" width="696" height="6" rx="3" fill="#0F7A06"/>
    <rect x="0" y="24" width="700" height="56" fill="#13448F"/>
    <text x="32" y="52" font-size="22" font-weight="700" fill="#FFFFFF">Adi Setu</text>
    <text x="32" y="70" font-size="12" fill="#DCE5F5">National Tribal Artisan Registry — verified identity</text>
    <circle cx="608" cy="52" r="22" fill="#FFFFFF" opacity="0.12"/>
    <text x="608" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">BHARAT</text>

    <circle cx="80" cy="160" r="44" fill="#F4F6FB" stroke="#13448F" stroke-width="2"/>
    <text x="80" y="174" text-anchor="middle" font-size="40" font-weight="700" fill="#13448F">${initial}</text>

    <text x="150" y="128" font-size="26" font-weight="700" fill="#1F2937">${esc(a.name)}</text>
    <text x="150" y="150" font-size="13" font-family="monospace" fill="#5C6B7A">${esc(a.id)}</text>
    <text x="150" y="174" font-size="14" fill="#1F2937">${esc(a.craft)} · ${esc(a.tribe)}</text>
    <text x="150" y="240" font-size="13" fill="#5C6B7A">${esc(a.village)}, ${esc(a.district)}, ${esc(a.state)}</text>
    <text x="150" y="262" font-size="13" fill="#5C6B7A">Language: ${esc(a.language)} · Onboarded via ${esc(a.channel)}</text>
    ${badgeEls}

    <rect x="496" y="118" width="176" height="206" rx="10" fill="#F4F6FB" stroke="#D9E1EC"/>
    <image href="${qr}" x="516" y="130" width="136" height="136"/>
    <text x="584" y="286" text-anchor="middle" font-size="12" font-weight="600" fill="#13448F">Scan to verify</text>
    <text x="584" y="304" text-anchor="middle" font-size="10" fill="#5C6B7A">${esc(publicProfileUrl(a.id).replace(/^https?:\/\//, ""))}</text>

    <line x1="32" y1="356" x2="668" y2="356" stroke="#D9E1EC"/>
    <text x="32" y="380" font-size="10" fill="#8A93A0">Illustrative — demonstration prototype. Not a Government-issued identity document.</text>
    <text x="32" y="396" font-size="10" fill="#8A93A0">Issued by Adi Setu (SYMB concept) · processes no real personal data.</text>
  </svg>`;
}

export function ArtisanIdCard({ artisan }: { artisan: Artisan }) {
  const [qr, setQr] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const url = publicProfileUrl(artisan.id);

  useEffect(() => {
    let ok = true;
    qrDataUrl(url)
      .then((d) => ok && setQr(d))
      .catch(() => {});
    return () => {
      ok = false;
    };
  }, [url]);

  const svg = qr ? buildCardSvg(artisan, qr) : null;

  const downloadPng = () => {
    if (!svg) return;
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const u = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1400;
      canvas.height = 840;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((b) => {
          if (!b) return;
          const a2 = document.createElement("a");
          a2.href = URL.createObjectURL(b);
          a2.download = `${artisan.id}-id-card.png`;
          a2.click();
          URL.revokeObjectURL(a2.href);
        }, "image/png");
      }
      URL.revokeObjectURL(u);
    };
    img.onerror = () => URL.revokeObjectURL(u);
    img.src = u;
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <div>
      <p className="text-sm text-muted-foreground mb-4">
        A QR-verified ID card. The QR links to this artisan's public profile so anyone — a buyer, an
        officer, a scheme — can verify the identity instantly.
      </p>
      <div className="rounded-xl border border-border bg-white p-4 max-w-2xl">
        {svg ? (
          <div
            className="w-full"
            aria-label="Artisan ID card"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : (
          <div className="flex items-center justify-center h-48 text-muted-foreground gap-2">
            <Loader2 className="h-4 w-4 animate-spin" /> Generating ID card…
          </div>
        )}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          onClick={downloadPng}
          disabled={!svg}
          className="inline-flex items-center gap-2 rounded-md bg-gov-blue px-4 py-2 text-sm font-semibold text-white hover:bg-gov-blue-dark disabled:opacity-40"
        >
          <Download className="h-4 w-4" /> Download ID card (PNG)
        </button>
        <button
          onClick={copyLink}
          className="inline-flex items-center gap-2 rounded-md border-2 border-gov-blue px-4 py-2 text-sm font-semibold text-gov-blue hover:bg-gov-blue-tint"
        >
          <Link2 className="h-4 w-4" /> {copied ? "Link copied" : "Copy verify link"}
        </button>
      </div>
    </div>
  );
}
