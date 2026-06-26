import { createFileRoute, Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import {
  Mic, Phone, MessageCircle, ShieldCheck, Users, ArrowRight, CheckCircle2,
  UserCheck, Eye, EyeOff, Handshake, GraduationCap, Globe, IndianRupee,
  TrendingUp, Building2, Smartphone, Wifi, WifiOff, PhoneCall,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Adi Setu — One identity. One bridge — carrying a village craft to the world." },
      { name: "description", content: "Connect · Verify · Uplift · Reach the world. A proposal to the Ministry of Tribal Affairs, Government of India." },
      { property: "og:title", content: "Adi Setu — National Tribal Artisan Registry" },
      { property: "og:description", content: "When an artisan is seen, a craft lives on." },
    ],
  }),
  component: Landing,
});

function HeroIllustration() {
  return (
    <svg viewBox="0 0 400 320" className="w-full h-auto" role="img" aria-label="Illustration of a tribal artisan with map of India and a speech bubble">
      <path d="M260 50 L320 60 L340 110 L335 160 L355 200 L320 240 L290 270 L270 290 L250 260 L240 220 L255 180 L235 150 L240 110 Z"
        fill="#F4F6FB" stroke="#13448F" strokeWidth="2" />
      <circle cx="120" cy="120" r="36" fill="#FF671F" />
      <circle cx="120" cy="120" r="30" fill="#FCE3D2" />
      <path d="M70 240 Q120 170 170 240 Z" fill="#13448F" />
      <rect x="95" y="180" width="50" height="40" rx="4" fill="#0F7A06" />
      <ellipse cx="60" cy="250" rx="22" ry="10" fill="#B8552F" />
      <path d="M40 250 Q40 220 60 215 Q80 220 80 250 Z" fill="#B8552F" />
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
              <span className="h-2 w-2 rounded-full bg-saffron" /> An Initiative by the Ministry of Tribal Affairs
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl font-bold leading-tight text-ink">
              When an artisan is seen, a craft lives on.
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              One identity. One bridge — carrying a village craft all the way to the world.
            </p>
            <p className="mt-2 text-sm font-semibold text-gov-blue">Connect · Verify · Uplift · Reach the world</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/onboard" className="inline-flex items-center gap-2 rounded-md bg-saffron px-5 py-3 text-sm font-semibold text-white hover:opacity-90">
                {t("hero.tryDemo")} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-md border-2 border-gov-blue px-5 py-3 text-sm font-semibold text-gov-blue hover:bg-gov-blue-tint">
                {t("hero.viewDash")}
              </Link>
            </div>
            <div className="mt-6 text-sm text-muted-foreground">Voice-first · No app needed · Works on any phone · Aadhaar-verified Adi Setu ID</div>
          </div>
          <div className="bg-white rounded-2xl border border-border p-6">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* The Problem — Four walls */}
      <section className="bg-gov-blue text-white py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">THE PROBLEM WE MUST SOLVE</div>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Four walls keep our artisans unseen</h2>
          <p className="text-white/70 max-w-3xl mb-8">
            The Ministry hopes to reach nearly 5,00,000 tribal artisans. Most are still unknown to the systems built to help them — and to the buyers who would love their work.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { Icon: EyeOff, title: "No name on record", body: "The same artisan in many lists — or in none at all. No unique Adi Setu ID." },
              { Icon: Globe, title: "No way to be found", body: "Beautiful work, but buyers can't reach them — middlemen take the gains." },
              { Icon: Handshake, title: "Help they never reach", body: "Schemes and funds meant for them, left unclaimed." },
              { Icon: TrendingUp, title: "No chance to grow", body: "No guidance to price, present, or grow their craft." },
            ].map(({ Icon, title, body }) => (
              <div key={title} className="rounded-xl bg-white/10 p-5">
                <Icon className="h-6 w-6 text-saffron mb-3" />
                <h3 className="font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm text-white/70">{body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-white/60 italic">If the artisan stays invisible, the craft fades — and a piece of India goes quiet with it.</p>
        </div>
      </section>

      {/* The Solution — Four ways */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="text-xs font-semibold uppercase tracking-wider text-saffron mb-2">THE HELP THEY GET</div>
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Four ways an artisan's world opens up</h2>
        <p className="text-muted-foreground mb-8">Built on what already exists — not yet another portal. One simple bridge that brings real, everyday change.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { Icon: UserCheck, title: "One name, one Adi Setu ID", body: "Scattered records brought together and cleared of duplicates — an identity truly their own." },
            { Icon: Eye, title: "Seen by the whole world", body: "Their own page — so buyers from the next town to across the seas can find them and buy direct." },
            { Icon: Building2, title: "Every government scheme, in one place", body: "All the help meant for them in one place — and the freedom to apply themselves, on their own." },
            { Icon: GraduationCap, title: "Learning to run a business", body: "Craft skills and digital know-how — how to use a phone, track sales and read demand." },
          ].map(({ Icon, title, body }) => (
            <div key={title} className="rounded-xl border border-border bg-white p-6">
              <div className="chip-icon mb-3"><Icon className="h-5 w-5" /></div>
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground italic">Exposure, freedom and learning — all in one place, in their own hands.</p>
      </section>

      {/* The Real Magic — Voice-first */}
      <section className="bg-gov-blue-tint py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-gov-blue mb-2">THE REAL MAGIC</div>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Help and dignity, just a phone call away</h2>
          <p className="text-muted-foreground mb-8">The real magic is this: an artisan never has to read or type. They only have to talk — and everything else is taken care of.</p>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { Icon: PhoneCall, title: "Joining is just talking", body: "A simple phone call or a quick QR scan. They hear questions in their own language and answer in their own voice. No app, no form, no reading." },
              { Icon: ShieldCheck, title: "One person, one Adi Setu ID", body: "We gently check each record, so the same artisan is never counted twice. Every identity belongs to a real, single person." },
              { Icon: Globe, title: "Their craft on big platforms", body: "Their products appear where buyers already shop — like Amazon and Flipkart — so they reach the world without learning anything new." },
            ].map(({ Icon, title, body }) => (
              <div key={title} className="rounded-xl border border-border bg-white p-6">
                <div className="chip-icon mb-3"><Icon className="h-5 w-5" /></div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground italic">Build on what already works. Don't make people start over.</p>
        </div>
      </section>

      {/* Three hurdles */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="text-xs font-semibold uppercase tracking-wider text-saffron mb-2">CHALLENGES & HOW WE TACKLE THEM</div>
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Three hurdles on the ground</h2>
        <p className="text-muted-foreground mb-8">Reaching artisans where they live is the real work. Three things make it hard — and we've built a clear answer for each.</p>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { num: "1", Icon: Users, title: "Onboarding", challenge: "Reaching lakhs of artisans, in person, village by village.", answer: "We go to them. A SYMB field team enters each region with local TRIFED members — village by village, face to face. Each artisan walks away with their own Adi Setu ID." },
            { num: "2", Icon: WifiOff, title: "No connectivity", challenge: "Most villages have little or no internet.", answer: "The connection travels with us. Our team's devices capture everything offline. Records sync later. A toll-free voice line works from any phone." },
            { num: "3", Icon: Smartphone, title: "No smartphones", challenge: "Many artisans have never used a phone.", answer: "First we do it for them, then we teach them. Local NGOs run offline, in-village sessions. Soon they open their page and see sales themselves." },
          ].map(({ num, Icon, title, challenge, answer }) => (
            <div key={num} className="rounded-xl border border-border bg-white p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-8 w-8 rounded-full bg-saffron text-white text-sm font-bold flex items-center justify-center">{num}</span>
                <Icon className="h-5 w-5 text-gov-blue" />
              </div>
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{challenge}</p>
              <div className="mt-3 rounded-lg bg-gov-blue-tint p-3">
                <div className="text-xs font-semibold text-gov-blue mb-1">OUR ANSWER</div>
                <p className="text-sm">{answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Business model */}
      <section className="bg-gov-blue-tint py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-gov-blue mb-2">HOW IT WORKS FOR EVERYONE</div>
          <h2 className="text-2xl md:text-3xl font-bold mb-8">We give first. We earn later.</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-border bg-white p-6">
              <div className="text-xs font-semibold text-saffron mb-1">PHASE 1 · NO FEE</div>
              <h3 className="text-lg font-bold">The pilot — we earn nothing</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Phase 1 brings together 2 lakh+ artisans' records — we verify them, assign each a unique Adi Setu ID, and connect them to the government funds meant for them.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">SYMB pays for all of it — the building, the running, the help line.</p>
              <p className="mt-2 text-sm font-semibold text-gov-blue">From the Ministry: only time, trust and a presence on the ground.</p>
            </div>
            <div className="rounded-xl border border-border bg-white p-6">
              <div className="text-xs font-semibold text-gov-green mb-1">WHEN SELLING BEGINS</div>
              <h3 className="text-lg font-bold">Later — a small fee, only on sales</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Once artisans are selling, we take a small fee only when a product sells through our website. The artisan always receives the full price of what they made.
              </p>
              <p className="mt-2 text-sm font-semibold text-gov-blue">No listing fees, no subscription — and never during the pilot.</p>
            </div>
          </div>
          <p className="mt-6 text-sm text-muted-foreground italic">We start by giving, not taking: the first phase is pure service — enrol, verify, and unlock the funds artisans are already owed.</p>
        </div>
      </section>

      {/* Market opportunity */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="text-xs font-semibold uppercase tracking-wider text-saffron mb-2">THE OPPORTUNITY, IN NUMBERS</div>
        <h2 className="text-2xl md:text-3xl font-bold mb-2">A craft economy that already sells</h2>
        <p className="text-muted-foreground mb-8">The buyers are there. The makers are there. They have simply never met.</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { num: "~35 lakh", label: "artisans in India's craft sector" },
            { num: "₹40,500 cr", label: "home craft market (2024)" },
            { num: "~US$3.9 bn", label: "handicraft exports (FY25)" },
            { num: "~US$17–20 bn", label: "global handloom market by 2033" },
          ].map(({ num, label }) => (
            <div key={label} className="rounded-xl border border-border bg-white p-6 text-center">
              <div className="text-3xl md:text-4xl font-bold text-gov-blue">{num}</div>
              <div className="mt-2 text-sm text-muted-foreground">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How we're different */}
      <section className="bg-gov-blue-tint py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-gov-blue mb-2">HOW WE ARE DIFFERENT</div>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Others sell products. We stand by the artisan.</h2>
          <p className="text-muted-foreground mb-6">India already has shops and lists for crafts. But none gives an artisan one trusted Adi Setu ID — and then walks with them all the way to the buyer.</p>
          <div className="rounded-xl border border-border bg-white overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gov-blue text-white">
                <tr>
                  <th className="text-left font-semibold px-4 py-3">Who</th>
                  <th className="text-left font-semibold px-4 py-3">What they offer</th>
                  <th className="text-left font-semibold px-4 py-3">What's still missing</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { who: "Tribes India (TRIFED)", offer: "The Ministry's own craft store.", missing: "A shop for a chosen few — not one trusted identity for every artisan." },
                  { who: "Amazon Karigar", offer: "A handicraft programme, ~1.6M sellers.", missing: "Treats handmade like any other product — no identity, no real support." },
                  { who: "Flipkart Samarth", offer: "An artisan programme, ~1.5M sellers.", missing: "Signs people up through groups, not as individuals — no official Adi Setu ID." },
                  { who: "Curated craft sites", offer: "Okhai, iTokri, GoCoop, GeM, ONDC.", missing: "Lovely but small corners — no single, trusted national family of artisans." },
                ].map(({ who, offer, missing }) => (
                  <tr key={who} className="border-t border-border">
                    <td className="px-4 py-3 font-semibold">{who}</td>
                    <td className="px-4 py-3 text-muted-foreground">{offer}</td>
                    <td className="px-4 py-3 text-muted-foreground">{missing}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm font-semibold text-gov-blue">Our space is the one no one fills: one trusted Adi Setu ID, backed by government, that carries the artisan all the way to the buyer.</p>
        </div>
      </section>

      {/* Impact chain */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold mb-6">{t("impact.title")}</h2>
        <div className="flex flex-col md:flex-row items-stretch gap-3">
          {["Unique Adi Setu ID", "Verified registry", "Market access", "Steady income", "The craft survives"].map((s, i, arr) => (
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
            <h2 className="text-2xl font-bold text-white">See how an artisan gets their Adi Setu ID in under two minutes.</h2>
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
