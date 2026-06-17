import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useArtisans } from "@/lib/artisans-context";
import {
  CheckCircle2,
  MapPin,
  Phone,
  Languages,
  Calendar,
  FileCheck,
  ShieldCheck,
  Download,
  User,
  ExternalLink,
  IdCard,
  Store,
  BadgeCheck,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { StorefrontTab } from "@/components/artisan/StorefrontTab";
import { ArtisanIdCard } from "@/components/artisan/ArtisanIdCard";

export const Route = createFileRoute("/registry/$id")({
  head: ({ params }) => ({ meta: [{ title: `Artisan ${params.id} — Adi Setu` }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const { id } = useParams({ from: "/registry/$id" });
  const { artisans } = useArtisans();
  const a = artisans.find((x) => x.id === id);

  if (!a) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Artisan not found</h1>
        <Link to="/registry" className="mt-4 inline-block text-gov-blue hover:underline">
          Back to registry
        </Link>
      </div>
    );
  }

  const exportRecord = () => {
    const blob = new Blob([JSON.stringify(a, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${a.id}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const date = new Date(a.onboardedDate).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <nav className="text-sm text-muted-foreground mb-3">
        <Link to="/" className="hover:underline">
          Home
        </Link>{" "}
        /{" "}
        <Link to="/registry" className="hover:underline">
          Registry
        </Link>{" "}
        / {a.id}
      </nav>

      <div className="rounded-xl border border-border bg-white p-6 flex flex-col md:flex-row gap-5 items-start">
        <div className="h-20 w-20 rounded-full bg-gov-blue-tint flex items-center justify-center text-gov-blue">
          <User className="h-10 w-10" />
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold">{a.name}</h1>
            <span className="font-mono text-sm text-muted-foreground">{a.id}</span>
          </div>
          <div className="mt-1 text-muted-foreground">
            {a.craft} · {a.tribe}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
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
            <span className="inline-flex rounded-full bg-gov-blue-tint text-gov-blue px-2.5 py-1 text-xs font-medium">
              Channel: {a.channel}
            </span>
            <span className="inline-flex rounded-full bg-gov-blue-tint text-gov-blue px-2.5 py-1 text-xs font-medium">
              Source: {a.source}
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <a
            href={`/p/${a.id}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border-2 border-gov-blue px-4 py-2 text-sm font-semibold text-gov-blue hover:bg-gov-blue-tint"
          >
            <ExternalLink className="h-4 w-4" /> View public page
          </a>
          <button
            onClick={exportRecord}
            className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-gov-blue-tint"
          >
            <Download className="h-4 w-4" /> Export record (demo)
          </button>
        </div>
      </div>

      {/* Tri-fold identity: verified profile · digital storefront · QR ID card */}
      <Tabs defaultValue="profile" className="mt-6">
        <TabsList>
          <TabsTrigger value="profile">
            <BadgeCheck className="h-4 w-4 mr-1.5" /> Verified profile
          </TabsTrigger>
          <TabsTrigger value="storefront">
            <Store className="h-4 w-4 mr-1.5" /> Storefront
          </TabsTrigger>
          <TabsTrigger value="idcard">
            <IdCard className="h-4 w-4 mr-1.5" /> ID card
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-5">
          <div className="grid md:grid-cols-2 gap-4">
            <Section title="Craft & tribe">
              <Row k="Primary craft" v={a.craft} />
              <Row k="Tribe" v={a.tribe} />
              <Row k="Gender" v={a.gender === "F" ? "Female" : "Male"} />
            </Section>
            <Section title="Location" icon={<MapPin className="h-4 w-4" />}>
              <Row k="Village" v={a.village} />
              <Row k="District" v={a.district} />
              <Row k="State" v={a.state} />
            </Section>
            <Section title="Contact" icon={<Phone className="h-4 w-4" />}>
              <Row k="Phone" v={a.phoneMasked} />
              <Row k="UPI" v={a.upiMasked} />
            </Section>
            <Section title="Onboarding" icon={<Calendar className="h-4 w-4" />}>
              <Row k="Channel" v={a.channel} />
              <Row k="Language" v={a.language} />
              <Row k="Date" v={date} />
              <Row k="Field worker" v="Demo Officer" />
            </Section>
            <Section title="Source & dedup lineage" icon={<CheckCircle2 className="h-4 w-4" />}>
              <Row k="Base source" v={a.source} />
              <Row k="Dedup status" v={a.dedupStatus} />
              {a.mergedFrom && <Row k="Merged from" v={a.mergedFrom.join(", ")} />}
            </Section>
            <Section title="Language" icon={<Languages className="h-4 w-4" />}>
              <Row k="Primary" v={a.language} />
              <Row k="Bhashini supported" v="Yes" />
            </Section>
          </div>
        </TabsContent>

        <TabsContent value="storefront" className="mt-5">
          <StorefrontTab artisan={a} editable />
        </TabsContent>

        <TabsContent value="idcard" className="mt-5">
          <ArtisanIdCard artisan={a} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Section({
  title,
  children,
  icon,
}: {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-white p-5">
      <div className="flex items-center gap-2 text-sm font-bold text-gov-blue mb-3">
        {icon}
        {title}
      </div>
      <dl className="space-y-1.5">{children}</dl>
    </div>
  );
}
function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-3 text-sm">
      <dt className="text-muted-foreground">{k}</dt>
      <dd className="font-medium text-right">{v}</dd>
    </div>
  );
}
