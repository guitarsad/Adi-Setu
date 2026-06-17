import { createFileRoute, Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { Mic, Phone, MessageCircle, ShieldCheck, Building2, Languages, Users, ArrowRight, CheckCircle2, ScanLine, Volume2, UserCheck, FileCheck } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Adi Setu — One verified identity for every tribal artisan in India" },
      { name: "description", content: "A demonstration prototype for a national tribal artisan registry. Voice-first, 22 languages, built on infrastructure the Government already owns." },
      { property: "og:title", content: "Adi Setu — National Tribal Artisan Registry" },
      { property: "og:description", content: "One verified identity for every tribal artisan in India." },
    ],
  }),
  component: Landing,
});

function HeroIllustration() {
  return (
    <svg viewBox="0 0 400 320" className="w-full h-auto" role="img" aria-label="Illustration of a tribal artisan with map of India and a speech bubble">
      {/* India outline simplified */}
      <path d="M260 50 L320 60 L340 110 L335 160 L355 200 L320 240 L290 270 L270 290 L250 260 L240 220 L255 180 L235 150 L240 110 Z"
        fill="#F4F6FB" stroke="#13448F" strokeWidth="2" />
      {/* Person */}
      <circle cx="120" cy="120" r="36" fill="#FF671F" />
      <circle cx="120" cy="120" r="30" fill="#FCE3D2" />
      <path d="M70 240 Q120 170 170 240 Z" fill="#13448F" />
      <rect x="95" y="180" width="50" height="40" rx="4" fill="#0F7A06" />
      {/* Pot */}
      <ellipse cx="60" cy="250" rx="22" ry="10" fill="#B8552F" />
      <path d="M40 250 Q40 220 60 215 Q80 220 80 250 Z" fill="#B8552F" />
      {/* Speech bubble */}
      <rect x="170" y="60" width="120" height="60" rx="12" fill="#fff" stroke="#13448F" strokeWidth="2" />
      <polygon points="180,118 170,135 195,120" fill="#fff" stroke="#13448F" strokeWidth="2" />
      <circle cx="195" cy="90" r="5" fill="#FF671F" />
      <rect x="208" y="86" width="70" height="3" rx="1.5" fill="#13448F" />
      <rect x="208" y="94" width="50" height="3" rx="1.5" fill="#5C6B7A" />
      <rect x="208" y="102" width="60" height="3" rx="1.5" fill="#5C6B7A" />
    </svg>
  );
}

function Landing() {
  const { t } = useI18n();
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-gov-blue-tint to-white">
        <div className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gov-blue bg-white border border-border rounded-full px-3 py-1">
              <span className="h-2 w-2 rounded-full bg-saffron" /> A SYMB concept for the Ministry of Tribal Affairs
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl font-bold leading-tight text-ink">{t("hero.h1")}</h1>
            <p className="mt-4 text-lg text-muted-foreground">{t("hero.sub")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/onboard" className="inline-flex items-center gap-2 rounded-md bg-saffron px-5 py-3 text-sm font-semibold text-white hover:opacity-90">
                {t("hero.tryDemo")} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-md border-2 border-gov-blue px-5 py-3 text-sm font-semibold text-gov-blue hover:bg-gov-blue-tint">
                {t("hero.viewDash")}
              </Link>
            </div>
            <div className="mt-6 text-sm text-muted-foreground">{t("hero.trust")}</div>
          </div>
          <div className="bg-white rounded-2xl border border-border p-6">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* Stakes */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold mb-6">{t("stakes.title")}</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { n: "~5 lakh", l: t("stakes.1") },
            { n: "1 gen.", l: t("stakes.2") },
          ].map((s, i) => (
            <div key={i} className="rounded-xl border border-border bg-white p-8">
              <div className="text-5xl font-bold text-gov-blue">{s.n}</div>
              <div className="mt-2 text-lg text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Problem */}
      <section className="bg-gov-blue-tint py-14">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">{t("problem.title")}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-border bg-white p-6">
              <div className="chip-icon mb-4"><Building2 className="h-5 w-5" /></div>
              <h3 className="text-lg font-bold">{t("problem.fragTitle")}</h3>
              <p className="mt-2 text-muted-foreground">{t("problem.fragBody")}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                {["TRIFED", "PM Vishwakarma", "Van Dhan", "Handicrafts"].map(s => (
                  <span key={s} className="rounded-full bg-gov-blue-tint text-gov-blue border border-border px-3 py-1">{s}</span>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-white p-6">
              <div className="chip-icon mb-4"><Users className="h-5 w-5" /></div>
              <h3 className="text-lg font-bold">{t("problem.excTitle")}</h3>
              <p className="mt-2 text-muted-foreground">{t("problem.excBody")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold mb-8">{t("how.title")}</h2>
        <ol className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { Icon: ScanLine, l: t("how.s1") },
            { Icon: Volume2, l: t("how.s2") },
            { Icon: Mic, l: t("how.s3") },
            { Icon: UserCheck, l: t("how.s4") },
            { Icon: FileCheck, l: t("how.s5") },
          ].map(({ Icon, l }, i) => (
            <li key={i} className="rounded-xl border border-border bg-white p-5 text-center">
              <div className="mx-auto chip-icon mb-3"><Icon className="h-5 w-5" /></div>
              <div className="text-xs font-semibold text-saffron">STEP {i + 1}</div>
              <div className="mt-1 text-sm font-medium">{l}</div>
            </li>
          ))}
        </ol>
      </section>

      {/* Infrastructure */}
      <section className="bg-gov-blue-tint py-14">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">{t("infra.title")}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { Icon: Languages, title: "Bhashini", body: "Free, 22-language voice AI from Government of India." },
              { Icon: MessageCircle, title: "WhatsApp + IVR", body: "Reach artisans where they already are." },
              { Icon: Users, title: "TRIFED field network", body: "Existing manpower for on-the-ground verification." },
              { Icon: ShieldCheck, title: "Aadhaar", body: "Verified identity and deduplication." },
            ].map(({ Icon, title, body }) => (
              <div key={title} className="rounded-xl border border-border bg-white p-5">
                <div className="chip-icon mb-3"><Icon className="h-5 w-5" /></div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold mb-6">{t("impact.title")}</h2>
        <div className="flex flex-col md:flex-row items-stretch gap-3">
          {["Verified registry", "Market access", "Steady income", "The craft survives"].map((s, i, arr) => (
            <div key={s} className="flex-1 flex items-center">
              <div className="flex-1 rounded-xl border border-border bg-white p-5 text-center">
                <CheckCircle2 className="h-5 w-5 text-gov-green mx-auto mb-2" />
                <div className="font-semibold">{s}</div>
              </div>
              {i < arr.length - 1 && <ArrowRight className="hidden md:block h-5 w-5 mx-2 text-gov-blue" />}
            </div>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-gov-blue text-white">
        <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-white">{t("cta.title")}</h2>
            <p className="mt-1 text-white/80">Try the simulated onboarding — voice-first, in any language.</p>
          </div>
          <Link to="/onboard" className="inline-flex items-center gap-2 rounded-md bg-saffron px-6 py-3 text-sm font-semibold text-white hover:opacity-90">
            {t("hero.tryDemo")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
