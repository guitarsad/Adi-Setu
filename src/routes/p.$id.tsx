import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { ShieldCheck, FileCheck, MapPin, BadgeCheck, ArrowLeft } from "lucide-react";
import { useArtisans } from "@/lib/artisans-context";
import { StorefrontTab } from "@/components/artisan/StorefrontTab";
import { PlaceholderCrest } from "@/components/layout/PlaceholderCrest";

export const Route = createFileRoute("/p/$id")({
  head: ({ params }) => ({
    meta: [
      { title: `Verified artisan ${params.id} — Adi Setu` },
      {
        name: "description",
        content:
          "Public verified profile and storefront of a tribal artisan on the Adi Setu registry.",
      },
    ],
  }),
  component: PublicProfile,
});

function PublicProfile() {
  const { id } = useParams({ from: "/p/$id" });
  const { artisans } = useArtisans();
  const a = artisans.find((x) => x.id === id);

  if (!a) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Profile not found</h1>
        <p className="mt-2 text-muted-foreground">This artisan ID isn't in the registry.</p>
        <Link to="/" className="mt-4 inline-block text-gov-blue hover:underline">
          Go to Adi Setu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Verification trust strip */}
      <div className="rounded-xl border border-gov-green/30 bg-gov-green/5 px-4 py-3 flex items-center gap-3">
        <BadgeCheck className="h-6 w-6 text-gov-green shrink-0" />
        <div className="text-sm">
          <span className="font-semibold text-gov-green">Verified by Adi Setu</span>
          <span className="text-muted-foreground">
            {" "}
            — this artisan's identity is on the National Tribal Artisan Registry.
          </span>
        </div>
        <span className="ml-auto font-mono text-xs text-muted-foreground hidden sm:inline">
          {a.id}
        </span>
      </div>

      {/* Verification facts */}
      <div className="mt-4 flex flex-wrap gap-2">
        {a.aadhaarVerified && (
          <span className="inline-flex items-center gap-1 rounded-full bg-gov-green/10 text-gov-green px-2.5 py-1 text-xs font-medium">
            <ShieldCheck className="h-3 w-3" /> Aadhaar verified
          </span>
        )}
        {a.consentRecorded && (
          <span className="inline-flex items-center gap-1 rounded-full bg-gov-green/10 text-gov-green px-2.5 py-1 text-xs font-medium">
            <FileCheck className="h-3 w-3" /> Consent recorded
          </span>
        )}
        <span className="inline-flex items-center gap-1 rounded-full bg-gov-blue-tint text-gov-blue px-2.5 py-1 text-xs font-medium">
          <MapPin className="h-3 w-3" /> {a.village}, {a.state}
        </span>
        <span className="inline-flex rounded-full bg-gov-blue-tint text-gov-blue px-2.5 py-1 text-xs font-medium">
          {a.craft}
        </span>
      </div>

      {/* Storefront (read-only) */}
      <div className="mt-6">
        <StorefrontTab artisan={a} editable={false} />
      </div>

      {/* Footer trust note */}
      <div className="mt-8 rounded-xl border border-border bg-gov-blue-tint p-5 flex items-start gap-3">
        <PlaceholderCrest className="h-10 w-10 shrink-0" />
        <div className="text-sm text-muted-foreground">
          <div className="font-semibold text-ink">
            Government of India (illustrative) · Ministry of Tribal Affairs
          </div>
          This is a demonstration prototype by SYMB. It is not a live Government of India system and
          processes no real personal data.
          <div className="mt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1 text-gov-blue hover:underline font-medium"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> About Adi Setu
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
