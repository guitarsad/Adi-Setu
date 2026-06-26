import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useArtisans } from "@/lib/artisans-context";
import type { Artisan } from "@/lib/artisans-data";
import {
  CheckCircle2, MapPin, Phone, Languages, Calendar, FileCheck, ShieldCheck, Download, User,
  ShoppingBag, Image, BookOpen, Building2, ExternalLink, Clock, Star, IndianRupee, GraduationCap,
  Play, Lock, Award,
} from "lucide-react";

export const Route = createFileRoute("/registry/$id")({
  head: ({ params }) => ({ meta: [{ title: `Adi Setu ID: ${params.id} — Artisan Profile` }] }),
  component: ProfilePage,
});

function hashCode(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function seededRand(seed: string) {
  let s = hashCode(seed);
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 0x100000000; };
}

// Indian artisan profile photos — women in saris, village elders, craftspeople
const PROFILE_PHOTOS_F = [
  "https://images.unsplash.com/photo-1611574557783-9a50bb34e9f5?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1606821355187-de2a1c822bf1?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1724301964759-374723c8ee7d?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1739185127141-bb4aa70ad22a?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1780545311196-f8b507b08b94?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1641749631510-b26becd8a2f3?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1723005315946-4ba11c55de39?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1727179299533-c5fd6092851c?w=200&h=200&fit=crop&crop=face",
];
const PROFILE_PHOTOS_M = [
  "https://images.unsplash.com/photo-1640292343595-889db1c8262e?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1726931535215-e4c6e05a2cff?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1640239259272-6f26a9affb98?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1780541027382-cf422369bdaa?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1712210332599-0cb76e647e43?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1769802104468-4c5ddf151d6b?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1738322212738-40d684b36beb?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1669765428675-efd41841bc80?w=200&h=200&fit=crop&crop=face",
];

// Indian craft product images
const CRAFT_PRODUCT_IMAGES: Record<string, string[]> = {
  "Gond Painting": [
    "https://images.unsplash.com/photo-1771575520248-d1b6dc106326?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1755452540355-b0797e93ea03?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1766585749051-4bebe9356a49?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1766585705105-803ea65bce82?w=400&h=300&fit=crop",
  ],
  "Dhokra": [
    "https://images.unsplash.com/photo-1763475945282-a5e1a1e189df?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1550583074-288b9c016df5?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1726931535215-e4c6e05a2cff?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1771575520248-d1b6dc106326?w=400&h=300&fit=crop",
  ],
  "Warli Painting": [
    "https://images.unsplash.com/photo-1755452540355-b0797e93ea03?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1766585705105-803ea65bce82?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1766585749051-4bebe9356a49?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1766585749270-441fb7a3a11f?w=400&h=300&fit=crop",
  ],
  "Pattachitra": [
    "https://images.unsplash.com/photo-1771575520248-d1b6dc106326?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1773846012620-d941cb45ad58?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1755452540355-b0797e93ea03?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1766585749051-4bebe9356a49?w=400&h=300&fit=crop",
  ],
};

const DEFAULT_PRODUCT_IMAGES = [
  "https://images.unsplash.com/photo-1763475945282-a5e1a1e189df?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1762342345465-d021b8491309?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1620619767323-b95a89183081?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1536266305399-b367feb671f9?w=400&h=300&fit=crop",
];

// Story images — artisans at work, craft making in India
const STORY_IMAGES = [
  "https://images.unsplash.com/photo-1780541027382-cf422369bdaa?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1640292343595-889db1c8262e?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1739185127141-bb4aa70ad22a?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1712210332599-0cb76e647e43?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1640239259272-6f26a9affb98?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1669765428675-efd41841bc80?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1627705954911-940ac915d557?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1739184736115-a3d898e4c2b7?w=600&h=400&fit=crop",
];

// Workspace images — pottery, weaving rooms, craft workshops in India
const WORKSPACE_IMAGES = [
  "https://images.unsplash.com/photo-1640239259272-6f26a9affb98?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1640292343595-889db1c8262e?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1699371830139-cb02e94878f1?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1536266305399-b367feb671f9?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1716222324740-0770c29282b9?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1646344332177-2f96fc946ac3?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1766585749270-441fb7a3a11f?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1627705954911-940ac915d557?w=600&h=400&fit=crop",
];

function generateStory(a: Artisan): string {
  const pronoun = a.gender === "F" ? "she" : "he";
  const possessive = a.gender === "F" ? "her" : "his";
  const honorific = a.gender === "F" ? "Smt." : "Shri";

  const craftStories: Record<string, string> = {
    "Gond Painting": `${honorific} ${a.name} learned the ancient art of Gond painting from ${possessive} grandmother as a child in ${a.village}. Every dot and line in ${possessive} work tells a story of the forests, rivers, and animals that surround the ${a.tribe} community. What began as drawings on mud walls has now become intricate paintings on paper and canvas — each one a window into a tribal worldview that stretches back centuries. Today, ${pronoun} dreams of ${possessive} art reaching galleries and homes across the world, so the next generation knows this tradition is worth carrying forward.`,
    "Dhokra": `In the narrow lanes of ${a.village}, ${honorific} ${a.name} practises Dhokra — a lost-wax metal casting technique that is over 4,000 years old. Each piece begins as a clay core, wrapped in beeswax threads shaped by hand, then encased in clay and fired. The wax melts away and molten brass takes its place. No two pieces are ever identical. ${a.name} learned this from ${possessive} family of ${a.tribe} metalworkers and has spent years perfecting figures of tribal deities, elephants, and horses. ${possessive} hands carry a tradition that museums celebrate but markets barely reach.`,
    "Warli Painting": `${honorific} ${a.name} paints in the Warli style — simple, beautiful figures made of circles, triangles, and lines on mud-coloured backgrounds. Born in ${a.village}, ${a.district}, ${pronoun} grew up watching ${possessive} mother decorate walls for weddings and harvests. The ${a.tribe} community has passed this art through generations, never on paper, always on walls. ${a.name} is now among the first to bring Warli to fabric and canvas, hoping that every painting sold keeps this 3,000-year-old language of shapes alive for one more generation.`,
    "Pattachitra": `The scroll paintings of ${a.village} come alive in the hands of ${honorific} ${a.name}. As a ${a.tribe} artist, ${pronoun} was trained from childhood in the Pattachitra tradition — using natural colours made from stones, flowers, and lamp soot. Every painting tells a mythological story, panel by panel, like a visual song. ${a.name} grinds ${possessive} own colours, prepares ${possessive} own cloth canvas with tamarind paste and chalk, and paints with brushes made from mouse hair. In a world of quick prints, this is art that demands patience, devotion, and a steady hand.`,
  };

  const defaultStory = `${honorific} ${a.name} is a ${a.craft} artisan from ${a.village}, ${a.district}, in ${a.state}. A member of the ${a.tribe} community, ${pronoun} learned this craft from ${possessive} elders and has been practising it for many years. ${possessive} work reflects the deep cultural heritage of the ${a.tribe} people — every piece carrying stories, symbols, and traditions that go back generations. Through Adi Setu, ${a.name} now has a verified identity (${a.id}) and a direct bridge to buyers who value authentic, handmade tribal craft. ${possessive} goal is simple: to keep making beautiful things, earn a fair price, and pass the skill on to the next generation.`;

  return craftStories[a.craft] || defaultStory;
}

function generateProducts(a: Artisan) {
  const rand = seededRand(a.id);
  const craftProducts: Record<string, { name: string; price: number; desc: string }[]> = {
    "Gond Painting": [
      { name: "Tree of Life — Gond painting on handmade paper", price: 3500, desc: "24×18 inch, natural pigments" },
      { name: "Birds of the Forest — Gond wall art", price: 5200, desc: "30×22 inch, acrylic on canvas" },
      { name: "Fish & Water — Small Gond artwork", price: 1200, desc: "12×10 inch, pen & ink" },
      { name: "Peacock Dance — Gond painting set (3 pieces)", price: 8500, desc: "Each 16×12 inch, framed" },
    ],
    "Dhokra": [
      { name: "Tribal Horse — Dhokra brass figurine", price: 2800, desc: "6 inch height, lost-wax cast" },
      { name: "Elephant Pair — Dhokra sculpture", price: 4500, desc: "5 inch each, solid brass" },
      { name: "Tribal Musician Set — Dhokra brass", price: 6200, desc: "Set of 3, 7 inch height" },
      { name: "Dokra Owl — Table decoration", price: 1800, desc: "4 inch, handcast brass" },
    ],
    "Warli Painting": [
      { name: "Harvest Dance — Warli painting on canvas", price: 2200, desc: "20×16 inch, natural earth pigments" },
      { name: "Village Life — Large Warli wall art", price: 6500, desc: "36×24 inch, rice paste on brown wash" },
      { name: "Tarpa Dance — Warli on handmade paper", price: 1500, desc: "14×10 inch, pen work" },
      { name: "Wedding Procession — Warli set of 2", price: 4000, desc: "18×14 inch each, framed" },
    ],
  };
  const defaults = [
    { name: `${a.craft} — Traditional piece (Large)`, price: 3000 + Math.floor(rand() * 4000), desc: "Handmade, authentic tribal craft" },
    { name: `${a.craft} — Medium artwork`, price: 1500 + Math.floor(rand() * 2000), desc: "Traditional techniques, natural materials" },
    { name: `${a.craft} — Small decorative item`, price: 800 + Math.floor(rand() * 1200), desc: "Perfect for gifting" },
    { name: `${a.craft} — Custom commission`, price: 5000 + Math.floor(rand() * 5000), desc: "Made to order, 2-3 weeks" },
  ];
  return craftProducts[a.craft] || defaults;
}

const GOV_SCHEMES = [
  { name: "PM Vishwakarma Yojana", ministry: "Ministry of MSME", benefit: "Up to ₹3 lakh loan at 5% interest + ₹15,000 toolkit grant", eligible: true, status: "Applied" },
  { name: "TRIFED — Tribes India Retail", ministry: "Ministry of Tribal Affairs", benefit: "Products listed on Tribes India stores & website", eligible: true, status: "Eligible" },
  { name: "Van Dhan Vikas Kendra", ministry: "Ministry of Tribal Affairs", benefit: "₹15 lakh per SHG for value addition & processing", eligible: true, status: "Enrolled" },
  { name: "MUDRA Loan — Shishu", ministry: "Ministry of Finance", benefit: "Loan up to ₹50,000 for micro enterprises", eligible: true, status: "Eligible" },
  { name: "National SC/ST Hub", ministry: "Ministry of MSME", benefit: "Market access, incubation, credit support", eligible: false, status: "Not eligible" },
  { name: "One District One Product (ODOP)", ministry: "Ministry of Commerce", benefit: "Branding, marketing & export support for local craft", eligible: true, status: "Eligible" },
  { name: "PM Jan Dhan Yojana", ministry: "Ministry of Finance", benefit: "Zero-balance bank account + RuPay debit card + ₹2 lakh insurance", eligible: true, status: "Availed" },
  { name: "Stand-Up India", ministry: "Ministry of Finance", benefit: "₹10 lakh to ₹1 crore loan for SC/ST entrepreneurs", eligible: true, status: "Eligible" },
];

const COURSES = [
  { title: "Smartphone Basics for Artisans", provider: "Adi Setu + Digital India", duration: "3 days", mode: "In-village, offline", level: "Beginner", status: "open", desc: "Learn to use a smartphone — camera, WhatsApp, and checking your Adi Setu page.", img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop" },
  { title: "Product Photography for Craft", provider: "Adi Setu + NID", duration: "2 days", mode: "In-village, offline", level: "Beginner", status: "open", desc: "Photograph your products with just a phone so buyers see the real beauty of your work.", img: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=400&h=200&fit=crop" },
  { title: "Pricing & Costing Your Craft", provider: "Adi Setu + TRIFED", duration: "1 day", mode: "In-village, offline", level: "Beginner", status: "open", desc: "Learn to calculate material cost, time, and a fair price — so you never undersell.", img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=200&fit=crop" },
  { title: "Selling on Amazon & Flipkart", provider: "Adi Setu + Amazon Karigar", duration: "2 days", mode: "Online + field support", level: "Intermediate", status: "open", desc: "Get your products listed on Amazon Karigar with Adi Setu team support.", img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=200&fit=crop" },
  { title: "Natural Dye Techniques", provider: "Adi Setu + Craft Council", duration: "5 days", mode: "Workshop, in-person", level: "All levels", status: "ongoing", desc: "Traditional and new natural dyeing methods for textiles and paintings.", img: "https://images.unsplash.com/photo-1669765428675-efd41841bc80?w=400&h=200&fit=crop" },
  { title: "Design Trends & What Sells", provider: "Adi Setu + NID Ahmedabad", duration: "3 days", mode: "In-village, offline", level: "Intermediate", status: "upcoming", desc: "What colours, sizes, and products urban and international buyers are looking for.", img: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=200&fit=crop" },
  { title: "Financial Literacy & UPI Payments", provider: "Adi Setu + SBI", duration: "1 day", mode: "In-village, offline", level: "Beginner", status: "completed", desc: "Bank accounts, UPI, and tracking your income digitally.", img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=200&fit=crop" },
  { title: "Export Readiness for Handicrafts", provider: "Adi Setu + EPCH", duration: "3 days", mode: "Regional centre", level: "Advanced", status: "upcoming", desc: "Packaging, labelling, and compliance for selling your craft internationally.", img: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=400&h=200&fit=crop" },
];

function ProfilePage() {
  const { id } = useParams({ from: "/registry/$id" });
  const { artisans } = useArtisans();
  const a = artisans.find(x => x.id === id);
  const [activeTab, setActiveTab] = useState<"story" | "products" | "workspace" | "schemes" | "courses">("story");
  const [enrolledCourses, setEnrolledCourses] = useState<Set<string>>(new Set());

  const story = useMemo(() => a ? generateStory(a) : "", [a]);
  const products = useMemo(() => a ? generateProducts(a) : [], [a]);
  const profilePhoto = useMemo(() => {
    if (!a) return "";
    const photos = a.gender === "F" ? PROFILE_PHOTOS_F : PROFILE_PHOTOS_M;
    return photos[hashCode(a.id) % photos.length];
  }, [a]);

  if (!a) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Artisan not found</h1>
        <Link to="/registry" className="mt-4 inline-block text-gov-blue hover:underline">Back to registry</Link>
      </div>
    );
  }

  const exportRecord = () => {
    const blob = new Blob([JSON.stringify(a, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = `${a.id}.json`; link.click();
    URL.revokeObjectURL(url);
  };

  const date = new Date(a.onboardedDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

  const tabs = [
    { key: "story" as const, label: "Artisan's Story", Icon: BookOpen },
    { key: "products" as const, label: "Products", Icon: ShoppingBag },
    { key: "workspace" as const, label: "Workspace", Icon: Image },
    { key: "schemes" as const, label: "Govt. Schemes", Icon: Building2 },
    { key: "courses" as const, label: "Courses", Icon: GraduationCap },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <nav className="text-sm text-muted-foreground mb-3">
        <Link to="/" className="hover:underline">Home</Link> / <Link to="/registry" className="hover:underline">Registry</Link> / {a.id}
      </nav>

      {/* Profile header */}
      <div className="rounded-xl border border-border bg-white p-6 flex flex-col md:flex-row gap-5 items-start">
        <img
          src={profilePhoto}
          alt={`Photo of ${a.name}`}
          className="h-24 w-24 rounded-full object-cover border-4 border-gov-blue-tint shrink-0"
          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
        />
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{a.name}</h1>
          <div className="mt-1 inline-flex items-center gap-2 rounded-md bg-gov-blue-tint border border-gov-blue/20 px-3 py-1">
            <span className="text-xs font-semibold text-gov-blue">Adi Setu ID</span>
            <span className="font-mono text-sm font-bold text-gov-blue">{a.id}</span>
          </div>
          <div className="mt-2 text-muted-foreground">{a.craft} · {a.tribe} · {a.village}, {a.district}, {a.state}</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {a.aadhaarVerified && <span className="inline-flex items-center gap-1 rounded-full bg-gov-green/10 text-gov-green px-2.5 py-1 text-xs font-medium"><ShieldCheck className="h-3 w-3" /> Aadhaar verified</span>}
            {a.consentRecorded && <span className="inline-flex items-center gap-1 rounded-full bg-gov-green/10 text-gov-green px-2.5 py-1 text-xs font-medium"><FileCheck className="h-3 w-3" /> Consent recorded</span>}
            <span className="inline-flex rounded-full bg-gov-blue-tint text-gov-blue px-2.5 py-1 text-xs font-medium">Channel: {a.channel}</span>
            <span className="inline-flex rounded-full bg-gov-blue-tint text-gov-blue px-2.5 py-1 text-xs font-medium">Onboarded: {date}</span>
          </div>
        </div>
        <button onClick={exportRecord} className="inline-flex items-center gap-2 rounded-md border-2 border-gov-blue px-4 py-2 text-sm font-semibold text-gov-blue hover:bg-gov-blue-tint shrink-0">
          <Download className="h-4 w-4" /> Export
        </button>
      </div>

      {/* Quick info cards */}
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
        <QuickCard icon={<MapPin className="h-4 w-4" />} label="Location" value={`${a.village}, ${a.state}`} />
        <QuickCard icon={<Phone className="h-4 w-4" />} label="Phone" value={a.phoneMasked} />
        <QuickCard icon={<Languages className="h-4 w-4" />} label="Language" value={a.language} />
        <QuickCard icon={<Calendar className="h-4 w-4" />} label="Source" value={a.source} />
      </div>

      {/* Tab navigation */}
      <div className="mt-6 border-b border-border">
        <nav className="flex gap-1 overflow-x-auto" aria-label="Profile sections">
          {tabs.map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition ${activeTab === key ? "border-saffron text-saffron" : "border-transparent text-muted-foreground hover:text-ink hover:border-border"}`}
            >
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab content */}
      <div className="mt-6">
        {activeTab === "story" && <StoryTab artisan={a} story={story} profilePhoto={profilePhoto} />}
        {activeTab === "products" && <ProductsTab artisan={a} products={products} />}
        {activeTab === "workspace" && <WorkspaceTab artisan={a} />}
        {activeTab === "schemes" && <SchemesTab artisan={a} />}
        {activeTab === "courses" && <CoursesTab artisan={a} enrolled={enrolledCourses} onEnroll={(title) => setEnrolledCourses(s => new Set(s).add(title))} />}
      </div>
    </div>
  );
}

function QuickCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-white p-3">
      <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">{icon} {label}</div>
      <div className="text-sm font-medium truncate">{value}</div>
    </div>
  );
}

/* ====== STORY TAB ====== */
function StoryTab({ artisan, story, profilePhoto }: { artisan: Artisan; story: string; profilePhoto: string }) {
  const h = hashCode(artisan.id);
  const imgs = [
    STORY_IMAGES[h % STORY_IMAGES.length],
    STORY_IMAGES[(h + 2) % STORY_IMAGES.length],
    STORY_IMAGES[(h + 4) % STORY_IMAGES.length],
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border bg-white p-6">
        <div className="flex items-center gap-3 mb-5">
          <img src={profilePhoto} alt={artisan.name} className="h-14 w-14 rounded-full object-cover border-2 border-saffron/30" />
          <div>
            <h2 className="text-lg font-bold">The story of {artisan.name}</h2>
            <span className="text-xs rounded-full bg-gov-blue-tint text-gov-blue px-2 py-0.5">AI-generated from profile data</span>
          </div>
        </div>
        <div className="prose prose-sm max-w-none">
          <p className="text-ink leading-relaxed text-[15px]">{story}</p>
        </div>
        <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1"><Award className="h-3 w-3" /> Adi Setu ID: <strong className="font-mono text-gov-blue">{artisan.id}</strong></span>
          <span>·</span>
          <span>{artisan.craft}</span>
          <span>·</span>
          <span>{artisan.tribe} community</span>
          <span>·</span>
          <span>{artisan.village}, {artisan.state}</span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {[
          `${artisan.name} — Portrait`,
          `${artisan.name} at work`,
          `${artisan.craft} — Close-up`,
        ].map((caption, i) => (
          <div key={i} className="rounded-xl border border-border overflow-hidden bg-white">
            <img src={imgs[i]} alt={caption} className="w-full h-48 object-cover" loading="lazy" />
            <div className="px-3 py-2 text-xs text-muted-foreground">{caption}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ====== PRODUCTS TAB ====== */
function ProductsTab({ artisan, products }: { artisan: Artisan; products: { name: string; price: number; desc: string }[] }) {
  const imgs = CRAFT_PRODUCT_IMAGES[artisan.craft] || DEFAULT_PRODUCT_IMAGES;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold">Products by {artisan.name}</h2>
        <span className="text-xs text-muted-foreground">{products.length} items · Adi Setu ID: <strong className="font-mono text-gov-blue">{artisan.id}</strong></span>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {products.map((p, i) => (
          <div key={i} className="rounded-xl border border-border bg-white overflow-hidden group">
            <img src={imgs[i % imgs.length]} alt={p.name} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
            <div className="p-4">
              <h3 className="text-sm font-semibold leading-tight">{p.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">{p.desc}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-lg font-bold text-gov-blue flex items-center gap-0.5"><IndianRupee className="h-4 w-4" />{p.price.toLocaleString("en-IN")}</span>
                <button className="text-xs rounded-md bg-saffron text-white px-3 py-1.5 font-semibold hover:opacity-90">Buy (demo)</button>
              </div>
              <div className="mt-2 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className={`h-3 w-3 ${j < 4 ? "text-saffron fill-saffron" : "text-border"}`} />
                ))}
                <span className="text-xs text-muted-foreground ml-1">4.0</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground italic">Product listings are illustrative. In production, artisans upload real photos and set their own prices via the Adi Setu platform.</p>
    </div>
  );
}

/* ====== WORKSPACE TAB ====== */
function WorkspaceTab({ artisan }: { artisan: Artisan }) {
  const h = hashCode(artisan.id);
  const workspaceData = [
    { label: `${artisan.name}'s workshop`, caption: "Where the craft comes to life — tools, materials, and workspace." },
    { label: "Raw materials storage", caption: "Natural materials sourced locally — clay, brass, pigments, and fibres." },
    { label: "Work in progress", caption: `A ${artisan.craft} piece being shaped, step by step.` },
    { label: "Finished products shelf", caption: "Ready for sale — quality checked and packaged." },
    { label: "Tools of the trade", caption: `Traditional tools used in ${artisan.craft} making.` },
    { label: "Community workspace", caption: `Artisans from the ${artisan.tribe} community working together.` },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold">Workspace & Craft Room</h2>
        <span className="text-xs text-muted-foreground">Adi Setu ID: <strong className="font-mono text-gov-blue">{artisan.id}</strong></span>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {workspaceData.map((ws, i) => (
          <div key={i} className="rounded-xl border border-border bg-white overflow-hidden">
            <img
              src={WORKSPACE_IMAGES[(h + i) % WORKSPACE_IMAGES.length]}
              alt={ws.label}
              className="w-full h-48 object-cover"
              loading="lazy"
            />
            <div className="p-3">
              <div className="text-sm font-semibold">{ws.label}</div>
              <p className="text-xs text-muted-foreground mt-1">{ws.caption}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground italic">Workspace images are demo placeholders. In production, field workers photograph the artisan's actual workspace during onboarding.</p>
    </div>
  );
}

/* ====== SCHEMES TAB ====== */
function SchemesTab({ artisan }: { artisan: Artisan }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold">Government Schemes</h2>
          <p className="text-sm text-muted-foreground">Schemes available to {artisan.name} · Adi Setu ID: <strong className="font-mono text-gov-blue">{artisan.id}</strong></p>
        </div>
      </div>
      <div className="space-y-3">
        {GOV_SCHEMES.map((scheme) => (
          <div key={scheme.name} className={`rounded-xl border bg-white p-5 ${scheme.eligible ? "border-border" : "border-border opacity-60"}`}>
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bold">{scheme.name}</h3>
                  <StatusBadge status={scheme.status} />
                </div>
                <p className="text-xs text-muted-foreground mt-1">{scheme.ministry}</p>
                <p className="text-sm mt-2">{scheme.benefit}</p>
              </div>
              <div className="shrink-0">
                {scheme.eligible && scheme.status === "Eligible" && (
                  <button className="inline-flex items-center gap-2 rounded-md bg-gov-blue text-white px-4 py-2 text-sm font-semibold hover:opacity-90">
                    Apply now <ExternalLink className="h-3 w-3" />
                  </button>
                )}
                {scheme.status === "Applied" && (
                  <span className="inline-flex items-center gap-1 text-sm text-saffron font-medium"><Clock className="h-4 w-4" /> Application pending</span>
                )}
                {scheme.status === "Enrolled" && (
                  <span className="inline-flex items-center gap-1 text-sm text-gov-green font-medium"><CheckCircle2 className="h-4 w-4" /> Active benefit</span>
                )}
                {scheme.status === "Availed" && (
                  <span className="inline-flex items-center gap-1 text-sm text-gov-green font-medium"><CheckCircle2 className="h-4 w-4" /> Already availed</span>
                )}
                {!scheme.eligible && (
                  <span className="inline-flex items-center gap-1 text-sm text-muted-foreground"><Lock className="h-4 w-4" /> Not eligible</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground italic">Scheme eligibility is illustrative. In production, eligibility is determined automatically based on the artisan's Adi Setu ID profile, location, tribe, and craft.</p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Eligible: "bg-gov-blue/10 text-gov-blue",
    Applied: "bg-saffron/10 text-saffron",
    Enrolled: "bg-gov-green/10 text-gov-green",
    Availed: "bg-gov-green/10 text-gov-green",
    "Not eligible": "bg-muted text-muted-foreground",
  };
  return <span className={`text-xs font-medium rounded-full px-2 py-0.5 ${styles[status] || "bg-muted text-muted-foreground"}`}>{status}</span>;
}

/* ====== COURSES TAB ====== */
function CoursesTab({ artisan, enrolled, onEnroll }: { artisan: Artisan; enrolled: Set<string>; onEnroll: (title: string) => void }) {
  const statusLabels: Record<string, { label: string; color: string }> = {
    open: { label: "Open for enrolment", color: "bg-gov-green/10 text-gov-green" },
    ongoing: { label: "Ongoing", color: "bg-saffron/10 text-saffron" },
    upcoming: { label: "Upcoming", color: "bg-gov-blue/10 text-gov-blue" },
    completed: { label: "Completed", color: "bg-muted text-muted-foreground" },
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold">Courses & Skill Development</h2>
          <p className="text-sm text-muted-foreground">For {artisan.name} · Adi Setu ID: <strong className="font-mono text-gov-blue">{artisan.id}</strong></p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {COURSES.map((course) => {
          const isEnrolled = enrolled.has(course.title);
          const st = statusLabels[course.status];
          return (
            <div key={course.title} className="rounded-xl border border-border bg-white overflow-hidden">
              <img src={course.img} alt={course.title} className="w-full h-36 object-cover" loading="lazy" />
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-sm">{course.title}</h3>
                      <span className={`text-xs font-medium rounded-full px-2 py-0.5 ${st.color}`}>{st.label}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{course.provider}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-2">{course.desc}</p>
                <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {course.duration}</span>
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {course.mode}</span>
                  <span className="inline-flex items-center gap-1"><GraduationCap className="h-3 w-3" /> {course.level}</span>
                </div>
                <div className="mt-4">
                  {course.status === "open" && !isEnrolled && (
                    <button onClick={() => onEnroll(course.title)} className="inline-flex items-center gap-2 rounded-md bg-saffron text-white px-4 py-2 text-sm font-semibold hover:opacity-90">
                      <Play className="h-4 w-4" /> Enrol now
                    </button>
                  )}
                  {course.status === "open" && isEnrolled && (
                    <span className="inline-flex items-center gap-2 rounded-md bg-gov-green/10 text-gov-green px-4 py-2 text-sm font-semibold">
                      <CheckCircle2 className="h-4 w-4" /> Enrolled successfully
                    </span>
                  )}
                  {course.status === "ongoing" && (
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-medium text-saffron">In progress</span>
                        <span className="text-xs text-muted-foreground">60% complete</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-gov-blue-tint overflow-hidden">
                        <div className="h-full bg-saffron rounded-full" style={{ width: "60%" }} />
                      </div>
                    </div>
                  )}
                  {course.status === "upcoming" && (
                    <span className="text-xs text-gov-blue font-medium">Registration opens soon</span>
                  )}
                  {course.status === "completed" && (
                    <span className="inline-flex items-center gap-1 text-xs text-gov-green font-medium"><Award className="h-3 w-3" /> Certificate earned</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-muted-foreground italic">Courses are illustrative. In production, local NGOs deliver training in-village on behalf of Adi Setu, and progress is tracked against each artisan's Adi Setu ID.</p>
    </div>
  );
}
