// Attribution for the freely-licensed imagery used in this prototype.
// Craft photos are from Wikimedia Commons (CC BY / CC BY-SA / CC0); the
// generated illustrations and map are original to this project.

const CREDITS: { title: string; license: string }[] = [
  { title: "Warli painting", license: "CC BY-SA 4.0" },
  { title: "Asha Jha — Madhubani painting, Bihar", license: "CC0" },
  { title: "Pattachitra artist at work, Odisha", license: "CC BY-SA 4.0" },
  { title: "Dhokra bell-metal anklets, Odisha", license: "CC BY-SA 4.0" },
  { title: "Blue Pottery, Jaipur", license: "CC BY-SA 4.0" },
  { title: "Channapatna wooden toys", license: "CC BY-SA 3.0" },
  { title: "Kundan necklace, India (British Museum)", license: "CC0" },
];

export function ImageCredits() {
  return (
    <section className="mt-10 rounded-xl border border-border bg-gov-blue-tint p-6">
      <h2 className="text-xl font-bold">Image credits</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        All photographs are freely licensed via Wikimedia Commons (reused under CC BY, CC BY-SA or
        CC0). The India craft map, the QR ID card and product placeholders are original to this
        prototype. The national emblem shown is an illustrative placeholder — replace with the
        official emblem for any formal use.
      </p>
      <ul className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-1 text-xs text-muted-foreground">
        {CREDITS.map((c) => (
          <li key={c.title} className="flex justify-between gap-3">
            <span>{c.title}</span>
            <span className="font-medium text-gov-blue whitespace-nowrap">{c.license}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
