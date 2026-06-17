import { createFileRoute, Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import {
  ArrowRight,
  ScanLine,
  Volume2,
  Mic,
  UserCheck,
  FileCheck,
  MessageCircle,
  Phone,
  Users,
} from "lucide-react";
import { IndiaCraftMap } from "@/components/IndiaCraftMap";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Adi Setu — One verified identity for every tribal artisan in India" },
      {
        name: "description",
        content:
          "A demonstration prototype for a national tribal artisan registry. Voice-first onboarding in 22 languages, built on infrastructure the Government already owns.",
      },
      { property: "og:title", content: "Adi Setu — National Tribal Artisan Registry" },
      {
        property: "og:description",
        content: "One verified identity for every tribal artisan in India.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  const { t } = useI18n();
  return (
    <div>
      {/* Hero — real artisan imagery, onboarding-first */}
      <section className="relative">
        <div className="absolute inset-0" aria-hidden="true">
          <img src="/images/hero.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-gov-blue/95 via-gov-blue/80 to-gov-blue/40" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-28">
          <div className="max-w-2xl text-white">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider bg-white/15 border border-white/25 rounded-full px-3 py-1">
              <span className="h-2 w-2 rounded-full bg-saffron" /> A SYMB concept for the Ministry
              of Tribal Affairs
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl font-bold leading-tight text-white">
              {t("hero.h1")}
            </h1>
            <p className="mt-4 text-lg text-white/90">{t("hero.sub")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/onboard"
                className="inline-flex items-center gap-2 rounded-md bg-saffron px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
              >
                {t("hero.tryDemo")} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/market"
                className="inline-flex items-center gap-2 rounded-md border-2 border-white/80 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Explore the crafts
              </Link>
            </div>
            <div className="mt-6 text-sm text-white/80">{t("hero.trust")}</div>
          </div>
        </div>
      </section>

      {/* India & its artisans — living heritage + the map */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold">India's living heritage</h2>
          <p className="mt-2 text-muted-foreground">
            Around <strong className="text-ink">35 lakh</strong> artisans sustain India's craft
            sector — a ₹40,500-crore domestic market and ~US$3.9 billion in handicraft exports. Yet
            many tribal artisans remain unprofiled and invisible to the systems built to help them.
            Adi Setu starts by giving each one a verified identity.
          </p>
        </div>
        <div className="mt-8">
          <IndiaCraftMap />
        </div>
      </section>

      {/* How onboarding works — the guide (homepage focus) */}
      <section className="bg-gov-blue-tint py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold">{t("how.title")}</h2>
            <p className="mt-2 text-muted-foreground">
              Joining is just talking — no app to download, no form to fill, no literacy required.
            </p>
          </div>
          <ol className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { Icon: ScanLine, l: t("how.s1") },
              { Icon: Volume2, l: t("how.s2") },
              { Icon: Mic, l: t("how.s3") },
              { Icon: UserCheck, l: t("how.s4") },
              { Icon: FileCheck, l: t("how.s5") },
            ].map(({ Icon, l }, i) => (
              <li key={i} className="relative rounded-xl border border-border bg-white p-5">
                <div className="chip-icon mb-3">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-xs font-semibold text-saffron">STEP {i + 1}</div>
                <div className="mt-1 text-sm font-medium">{l}</div>
              </li>
            ))}
          </ol>

          {/* Channels — meet the artisan where they are */}
          <div className="mt-6 grid sm:grid-cols-3 gap-4">
            {[
              {
                Icon: MessageCircle,
                title: "WhatsApp",
                body: "A voice note on the app they already use — no install.",
              },
              {
                Icon: Phone,
                title: "Toll-free IVR",
                body: "A missed call brings the registry to any feature phone.",
              },
              {
                Icon: Users,
                title: "Assisted",
                body: "A TRIFED field worker captures details in person.",
              },
            ].map(({ Icon, title, body }) => (
              <div key={title} className="rounded-xl border border-border bg-white p-5 flex gap-3">
                <div className="chip-icon shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-bold">{title}</div>
                  <p className="text-sm text-muted-foreground">{body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              to="/onboard"
              className="inline-flex items-center gap-2 rounded-md bg-gov-blue px-6 py-3 text-sm font-semibold text-white hover:bg-gov-blue-dark"
            >
              {t("hero.tryDemo")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-gov-blue text-white">
        <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-white">{t("cta.title")}</h2>
            <p className="mt-1 text-white/80">
              Try the simulated onboarding — voice-first, in any language.
            </p>
          </div>
          <Link
            to="/onboard"
            className="inline-flex items-center gap-2 rounded-md bg-saffron px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
          >
            {t("hero.tryDemo")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
