import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Database, Users, Handshake, Heart, ShoppingBag, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Adi Setu — How it works" },
      { name: "description", content: "How Adi Setu gives every tribal artisan one trusted identity and walks with them all the way to the buyer." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <nav className="text-sm text-muted-foreground mb-4"><Link to="/" className="hover:underline">Home</Link> / About</nav>
      <h1 className="text-3xl font-bold">About Adi Setu</h1>
      <p className="mt-2 text-lg text-muted-foreground">One identity. One bridge — carrying a village craft all the way to the world.</p>

      {/* How we reach them */}
      <section className="mt-10">
        <div className="text-xs font-semibold uppercase tracking-wider text-saffron mb-2">HOW WE REACH THEM</div>
        <h2 className="text-xl font-bold">We meet artisans where they already are</h2>
        <p className="mt-2 text-muted-foreground mb-6">No new machine to build. Adi Setu rides the Ministry's own trust and channels to reach artisans, one community at a time.</p>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { num: "1", title: "Through systems they already trust", body: "We start from the records the government already keeps — so artisans never have to register all over again." },
            { num: "2", title: "A friendly voice on the phone", body: "A toll-free line and a helping call sign people up by voice — even on a simple phone, even if they cannot read." },
            { num: "3", title: "Faces they know, on the ground", body: "Ministry ground officers and tribal markets bring trust in person, village by village." },
          ].map(({ num, title, body }) => (
            <div key={num} className="rounded-xl border border-border bg-white p-5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gov-blue text-white text-sm font-bold">{num}</span>
              <h3 className="mt-3 font-bold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground italic">When the Government of India says "join here," people come. No private platform can earn that trust.</p>
      </section>

      {/* How we upskill */}
      <section className="mt-10">
        <div className="text-xs font-semibold uppercase tracking-wider text-gov-blue mb-2">HOW WE UPSKILL</div>
        <h2 className="text-xl font-bold">Taught in the village, in person</h2>
        <p className="mt-2 text-muted-foreground mb-6">Local NGOs run simple, offline sessions right in the village — no travel, no internet needed.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-border bg-white p-5">
            <h3 className="font-bold text-gov-blue mb-3">Digital skills</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-gov-green mt-0.5 shrink-0" />Use a smartphone with confidence</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-gov-green mt-0.5 shrink-0" />See what's selling — and what isn't</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-gov-green mt-0.5 shrink-0" />Read what buyers are asking for</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-gov-green mt-0.5 shrink-0" />Track their own business, day to day</li>
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-white p-5">
            <h3 className="font-bold text-saffron mb-3">Craft skills</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-gov-green mt-0.5 shrink-0" />Design and colour that sells</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-gov-green mt-0.5 shrink-0" />Better quality and finishing</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-gov-green mt-0.5 shrink-0" />New products buyers want today</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-gov-green mt-0.5 shrink-0" />Work that can meet the world</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Assumptions */}
      <section className="mt-10">
        <div className="text-xs font-semibold uppercase tracking-wider text-saffron mb-2">WHAT WE'RE TAKING AS GIVEN</div>
        <h2 className="text-xl font-bold">The assumptions we're making</h2>
        <p className="mt-2 text-muted-foreground mb-6">We'd rather be upfront. For Adi Setu to work, a few things must hold true.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { Icon: Database, title: "Data access", body: "The Ministry opens existing records — Pehchan, PM Vishwakarma, TRIFED — so we unify, not rebuild." },
            { Icon: ShieldCheck, title: "Trust", body: "Government endorsement is what earns artisans' trust and brings them in." },
            { Icon: Users, title: "Identity", body: "Aadhaar plus a simple field check is enough to give each artisan one unique Adi Setu ID." },
            { Icon: Heart, title: "Willingness", body: "Artisans want wider markets, and will take part once we reach them the right way." },
            { Icon: Handshake, title: "Partners", body: "Local partners — TRIFED members and NGOs — can help us reach those who aren't online." },
            { Icon: ShoppingBag, title: "Demand", body: "There is real appetite, at home and abroad, for tribal craft." },
          ].map(({ Icon, title, body }) => (
            <div key={title} className="rounded-xl border border-border bg-white p-5">
              <Icon className="h-5 w-5 text-gov-blue mb-2" />
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground italic">If any of these shift, we adjust together — but our plan is built so the artisan never carries the risk.</p>
      </section>

      {/* Partners */}
      <section className="mt-10">
        <div className="text-xs font-semibold uppercase tracking-wider text-gov-blue mb-2">THE HANDS BEHIND IT</div>
        <h2 className="text-xl font-bold">Two partners, one promise</h2>
        <p className="mt-2 text-muted-foreground mb-6">Adi Setu works because two roles fit together — the trust to welcome artisans, and the hands to build and run it.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="rounded-xl border-2 border-gov-blue bg-gov-blue-tint p-6">
            <h3 className="text-lg font-bold text-gov-blue">Ministry of Tribal Affairs</h3>
            <p className="text-sm text-muted-foreground mt-1">Government of India</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>The trust and the welcome — the blessing that brings artisans in.</li>
              <li>Opens the records and the ground teams that make verification real.</li>
              <li className="font-semibold text-gov-blue">The keeper of trust and of the public good.</li>
            </ul>
          </div>
          <div className="rounded-xl border-2 border-saffron bg-white p-6">
            <h3 className="text-lg font-bold text-saffron">SYMB Consultancy Services</h3>
            <p className="text-sm text-muted-foreground mt-1">The team that builds and runs it</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>Builds and runs the whole platform — sign-up, help line, Adi Setu ID and verification.</li>
              <li>Carries the cost and the risk of the first phase.</li>
              <li className="font-semibold text-saffron">Connects artisans to buyers, in India and abroad.</li>
            </ul>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted-foreground italic">A simple partnership: the Ministry opens the door, SYMB builds the bridge.</p>
      </section>

      {/* Where we are */}
      <section className="mt-10 rounded-xl border border-border bg-gov-blue-tint p-6">
        <div className="text-xs font-semibold uppercase tracking-wider text-gov-blue mb-2">WHERE WE ARE & WHAT'S NEXT</div>
        <h2 className="text-xl font-bold">Built with care. Ready for the first step.</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          <div className="rounded-lg bg-white p-4">
            <div className="text-xs font-semibold text-gov-green mb-1">DONE</div>
            <h3 className="font-bold">The idea is ready</h3>
            <p className="text-sm text-muted-foreground">Proposal, name and the artisan's journey — designed and tested.</p>
          </div>
          <div className="rounded-lg bg-white p-4">
            <div className="text-xs font-semibold text-saffron mb-1">IN PROGRESS</div>
            <h3 className="font-bold">The platform is taking shape</h3>
            <p className="text-sm text-muted-foreground">Demo getting pilot-ready: sign-up, Adi Setu ID profiles and product pages.</p>
          </div>
          <div className="rounded-lg bg-white p-4">
            <div className="text-xs font-semibold text-gov-blue mb-1">NEXT</div>
            <h3 className="font-bold">The pilot</h3>
            <p className="text-sm text-muted-foreground">Enrol, verify and connect 2 lakh+ artisans to the funds meant for them.</p>
          </div>
        </div>
        <div className="mt-6">
          <h3 className="font-bold">All we ask of the Ministry</h3>
          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
            <li>• Your blessing — a launch that tells artisans this is real.</li>
            <li>• A door to the data — records and ground officers to verify.</li>
            <li>• One pilot community — and we fund the rest.</li>
          </ul>
        </div>
        <p className="mt-4 text-sm font-semibold text-gov-blue">Adi Setu — one Adi Setu ID, and a craft that lives on.</p>
      </section>

      {/* Disclaimer */}
      <section className="mt-6 text-xs font-semibold text-warn">
        This is a demonstration prototype built by SYMB for evaluation purposes. It is not a live Government of India system and processes no real personal data.
      </section>
    </div>
  );
}
