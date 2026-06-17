import { createFileRoute, Link } from "@tanstack/react-router";
import { ImageCredits } from "@/components/ImageCredits";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Adi Setu — How it works" },
      {
        name: "description",
        content:
          "How Adi Setu integrates existing Government infrastructure to register and empower India's tribal artisans.",
      },
    ],
  }),
  component: AboutPage,
});

function ArchDiagram() {
  return (
    <svg
      viewBox="0 0 800 220"
      className="w-full h-auto"
      role="img"
      aria-label="Architecture diagram: artisan to WhatsApp / IVR to Bhashini to field app to master registry to ministry dashboard"
    >
      {[
        { x: 20, label: "Artisan", color: "#FF671F" },
        { x: 160, label: "WhatsApp / IVR", color: "#13448F" },
        { x: 320, label: "Bhashini (voice + translate)", color: "#13448F" },
        { x: 500, label: "Field Capture App", color: "#13448F" },
        { x: 640, label: "Master Registry", color: "#0F7A06" },
      ].map((n, i, arr) => (
        <g key={n.label}>
          <rect
            x={n.x}
            y={80}
            width={130}
            height={60}
            rx={8}
            fill="#fff"
            stroke={n.color}
            strokeWidth={2}
          />
          <text
            x={n.x + 65}
            y={115}
            textAnchor="middle"
            fontSize="12"
            fontWeight="600"
            fill="#1F2937"
          >
            {n.label}
          </text>
          {i < arr.length - 1 && (
            <line
              x1={n.x + 130}
              y1={110}
              x2={arr[i + 1].x}
              y2={110}
              stroke="#13448F"
              strokeWidth={2}
              markerEnd="url(#arr)"
            />
          )}
        </g>
      ))}
      <rect
        x={300}
        y={170}
        width={200}
        height={36}
        rx={8}
        fill="#F4F6FB"
        stroke="#13448F"
        strokeWidth={2}
      />
      <text x={400} y={193} textAnchor="middle" fontSize="12" fontWeight="600" fill="#13448F">
        Ministry Dashboard
      </text>
      <line
        x1={705}
        y1={140}
        x2={500}
        y2={180}
        stroke="#0F7A06"
        strokeWidth={2}
        markerEnd="url(#arr)"
      />
      <defs>
        <marker
          id="arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="#13448F" />
        </marker>
      </defs>
    </svg>
  );
}

function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <nav className="text-sm text-muted-foreground mb-4">
        <Link to="/" className="hover:underline">
          Home
        </Link>{" "}
        / About
      </nav>
      <h1 className="text-3xl font-bold">How Adi Setu works</h1>
      <p className="mt-2 text-muted-foreground">
        A national tribal artisan registry built on Government of India infrastructure.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-bold">The principle</h2>
        <p className="mt-2 text-ink">
          <em>Integrate. Don't rebuild.</em> We modernise the Ministry's existing effort rather than
          start a parallel one.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold mb-4">Architecture</h2>
        <div className="rounded-xl border border-border bg-white p-6">
          <ArchDiagram />
        </div>
      </section>

      <section className="mt-10 grid md:grid-cols-3 gap-4">
        {[
          {
            phase: "Phase 1",
            title: "Registry & onboarding",
            body: "Voice-first onboarding via WhatsApp/IVR, field-assisted verification, deduplication across existing schemes.",
          },
          {
            phase: "Phase 2",
            title: "Market access & income",
            body: "Connect verified artisans to GeM, TRIFED retail, and digital marketplaces. Direct UPI settlement.",
          },
          {
            phase: "Phase 3",
            title: "Scale & sustainability",
            body: "Open APIs for State governments, design-resource libraries, and an artisan-led council.",
          },
        ].map((p) => (
          <div key={p.phase} className="rounded-xl border border-border bg-white p-5">
            <div className="text-xs font-semibold text-saffron">{p.phase}</div>
            <h3 className="mt-1 font-bold">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
          </div>
        ))}
      </section>

      <section className="mt-10 rounded-xl border border-border bg-gov-blue-tint p-6">
        <h2 className="text-xl font-bold">SYMB Consultancy Services Pvt. Ltd.</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          A concept proposed to the Ministry of Tribal Affairs, Government of India.
          <br />
          Contact: hello@symb.in
        </p>
        <p className="mt-4 text-xs font-semibold text-warn">
          This is a demonstration prototype built by SYMB for evaluation purposes. It is not a live
          Government of India system and processes no real personal data.
        </p>
      </section>

      <ImageCredits />
    </div>
  );
}
