export type Source = "TRIFED" | "PM Vishwakarma" | "Van Dhan" | "Handicrafts" | "New";
export type Channel = "WhatsApp" | "IVR" | "Assisted";
export type DedupStatus = "Unique" | "Merged";

export interface Artisan {
  id: string;
  name: string;
  gender: "F" | "M";
  craft: string;
  tribe: string;
  village: string;
  district: string;
  state: string;
  stateCode: string;
  language: string;
  phoneMasked: string;
  upiMasked: string;
  aadhaarVerified: boolean;
  consentRecorded: boolean;
  consentTimestamp?: string;
  channel: Channel;
  source: Source;
  dedupStatus: DedupStatus;
  mergedFrom?: Source[];
  onboardedDate: string;
  // Digital storefront (editable; optional — UI falls back to generated copy)
  tagline?: string;
  bio?: string;
}

interface StateDef {
  state: string;
  code: string;
  crafts: string[];
  tribes: string[];
  languages: string[];
  districts: string[];
  villages: string[];
}

export const STATES: StateDef[] = [
  {
    state: "Madhya Pradesh",
    code: "MP",
    crafts: ["Gond Painting", "Dhokra"],
    tribes: ["Gond", "Bhil"],
    languages: ["Hindi"],
    districts: ["Mandla", "Dindori", "Jhabua"],
    villages: ["Patangarh", "Tikari", "Bhilwada"],
  },
  {
    state: "Chhattisgarh",
    code: "CG",
    crafts: ["Dhokra", "Wrought Iron"],
    tribes: ["Ghadwa", "Dhurwa"],
    languages: ["Hindi"],
    districts: ["Bastar", "Kondagaon", "Dantewada"],
    villages: ["Kondagaon", "Narayanpur", "Geedam"],
  },
  {
    state: "Odisha",
    code: "OD",
    crafts: ["Pattachitra", "Saura Painting", "Dhokra"],
    tribes: ["Saura", "Santhal"],
    languages: ["Odia"],
    districts: ["Puri", "Rayagada", "Mayurbhanj"],
    villages: ["Raghurajpur", "Lanjigarh", "Baripada"],
  },
  {
    state: "Jharkhand",
    code: "JH",
    crafts: ["Sohrai Painting", "Khovar Painting", "Tussar Silk"],
    tribes: ["Santhal", "Oraon"],
    languages: ["Santali", "Hindi"],
    districts: ["Hazaribagh", "Dumka", "Ranchi"],
    villages: ["Bhelwara", "Jorakath", "Khunti"],
  },
  {
    state: "West Bengal",
    code: "WB",
    crafts: ["Dhokra", "Patachitra", "Sabai Grass"],
    tribes: ["Santhal", "Munda"],
    languages: ["Bengali"],
    districts: ["Bankura", "Birbhum", "Purulia"],
    villages: ["Bikna", "Naya", "Ayodhya"],
  },
  {
    state: "Maharashtra",
    code: "MH",
    crafts: ["Warli Painting", "Bamboo Craft"],
    tribes: ["Warli", "Kokana"],
    languages: ["Marathi"],
    districts: ["Palghar", "Thane", "Nashik"],
    villages: ["Dahanu", "Jawhar", "Mokhada"],
  },
  {
    state: "Gujarat",
    code: "GJ",
    crafts: ["Pithora Painting", "Tangaliya Weaving"],
    tribes: ["Rathwa", "Bhil"],
    languages: ["Gujarati"],
    districts: ["Chhota Udepur", "Dahod", "Surendranagar"],
    villages: ["Tejgadh", "Limkheda", "Dedadara"],
  },
  {
    state: "Rajasthan",
    code: "RJ",
    crafts: ["Bhil Art", "Phad Painting"],
    tribes: ["Bhil"],
    languages: ["Hindi"],
    districts: ["Udaipur", "Banswara", "Dungarpur"],
    villages: ["Kotda", "Ghatol", "Sagwara"],
  },
  {
    state: "Bihar",
    code: "BR",
    crafts: ["Madhubani Painting", "Sikki Grass Craft"],
    tribes: ["Maithil"],
    languages: ["Maithili", "Hindi"],
    districts: ["Madhubani", "Darbhanga"],
    villages: ["Jitwarpur", "Ranti", "Rasidpur"],
  },
  {
    state: "Telangana",
    code: "TG",
    crafts: ["Cheriyal Scroll", "Banjara Embroidery"],
    tribes: ["Lambani", "Banjara"],
    languages: ["Telugu"],
    districts: ["Warangal", "Adilabad"],
    villages: ["Cheriyal", "Utnoor", "Asifabad"],
  },
  {
    state: "Andhra Pradesh",
    code: "AP",
    crafts: ["Kalamkari", "Etikoppaka Toys"],
    tribes: ["Koya", "Yanadi"],
    languages: ["Telugu"],
    districts: ["Chittoor", "Visakhapatnam"],
    villages: ["Srikalahasti", "Etikoppaka", "Araku"],
  },
  {
    state: "Karnataka",
    code: "KA",
    crafts: ["Lambani Embroidery", "Kinnal Craft"],
    tribes: ["Lambani"],
    languages: ["Kannada"],
    districts: ["Bellary", "Koppal"],
    villages: ["Sandur", "Kinnal", "Hospet"],
  },
  {
    state: "Manipur",
    code: "MN",
    crafts: ["Kauna Grass Craft", "Longpi Pottery"],
    tribes: ["Meitei", "Tangkhul"],
    languages: ["Manipuri"],
    districts: ["Imphal", "Ukhrul"],
    villages: ["Longpi", "Thoubal", "Bishnupur"],
  },
  {
    state: "Meghalaya",
    code: "ML",
    crafts: ["Cane & Bamboo", "Eri Silk"],
    tribes: ["Khasi", "Garo"],
    languages: ["Khasi", "Garo"],
    districts: ["East Khasi Hills", "West Garo Hills"],
    villages: ["Mawlynnong", "Tura", "Nongpoh"],
  },
  {
    state: "Nagaland",
    code: "NL",
    crafts: ["Naga Shawls", "Woodcarving"],
    tribes: ["Ao", "Angami", "Sumi"],
    languages: ["English", "Nagamese"],
    districts: ["Kohima", "Mokokchung"],
    villages: ["Khonoma", "Longkhum", "Tuensang"],
  },
  {
    state: "Tripura",
    code: "TR",
    crafts: ["Risa Textiles", "Cane & Bamboo"],
    tribes: ["Tripuri", "Reang"],
    languages: ["Bengali", "Kokborok"],
    districts: ["West Tripura", "Dhalai"],
    villages: ["Agartala", "Ambassa", "Kanchanpur"],
  },
  {
    state: "Assam",
    code: "AS",
    crafts: ["Bell Metal", "Bamboo & Cane", "Mask Making"],
    tribes: ["Bodo", "Mising"],
    languages: ["Assamese", "Bodo"],
    districts: ["Majuli", "Kokrajhar"],
    villages: ["Sualkuchi", "Majuli", "Hajo"],
  },
  {
    state: "Arunachal Pradesh",
    code: "AR",
    crafts: ["Backstrap Weaving", "Monpa Carpet"],
    tribes: ["Apatani", "Adi", "Nyishi", "Monpa"],
    languages: ["English"],
    districts: ["Tawang", "Ziro"],
    villages: ["Hong", "Tawang", "Pasighat"],
  },
  {
    state: "Tamil Nadu",
    code: "TN",
    crafts: ["Toda Embroidery"],
    tribes: ["Toda"],
    languages: ["Tamil"],
    districts: ["Nilgiris"],
    villages: ["Ooty", "Kotagiri", "Coonoor"],
  },
  {
    state: "Uttarakhand",
    code: "UK",
    crafts: ["Aipan", "Ringaal Bamboo Craft"],
    tribes: ["Bhotia"],
    languages: ["Hindi"],
    districts: ["Pithoragarh", "Almora"],
    villages: ["Munsiyari", "Dharchula", "Ranikhet"],
  },
  {
    state: "Jammu & Kashmir",
    code: "JK",
    crafts: ["Kashmir Pashmina", "Sozni Embroidery", "Papier-mâché"],
    tribes: ["Gujjar", "Bakarwal"],
    languages: ["Kashmiri", "Urdu"],
    districts: ["Srinagar", "Budgam", "Anantnag"],
    villages: ["Kanihama", "Pampore", "Charar-i-Sharief"],
  },
  {
    state: "Himachal Pradesh",
    code: "HP",
    crafts: ["Kullu Shawl", "Chamba Rumal", "Kangra Painting"],
    tribes: ["Gaddi", "Kinnauri"],
    languages: ["Hindi"],
    districts: ["Kullu", "Chamba", "Kangra"],
    villages: ["Naggar", "Bharmour", "Kalga"],
  },
  {
    state: "Punjab",
    code: "PB",
    crafts: ["Phulkari Embroidery", "Punjabi Jutti"],
    tribes: ["—"],
    languages: ["Punjabi"],
    districts: ["Patiala", "Amritsar", "Ludhiana"],
    villages: ["Nabha", "Tarn Taran", "Khanna"],
  },
  {
    state: "Uttar Pradesh",
    code: "UP",
    crafts: ["Lucknow Chikankari", "Banarasi Silk", "Zardozi"],
    tribes: ["—"],
    languages: ["Hindi", "Urdu"],
    districts: ["Lucknow", "Varanasi", "Saharanpur"],
    villages: ["Malihabad", "Ramnagar", "Nakhas"],
  },
  {
    state: "Kerala",
    code: "KL",
    crafts: ["Aranmula Kannadi", "Screw-pine Craft", "Bell Metal"],
    tribes: ["Paniya", "Kurichiya"],
    languages: ["Malayalam"],
    districts: ["Pathanamthitta", "Thiruvananthapuram", "Palakkad"],
    villages: ["Aranmula", "Balaramapuram", "Mannar"],
  },
  {
    state: "Mizoram",
    code: "MZ",
    crafts: ["Mizo Puanchei", "Bamboo Craft"],
    tribes: ["Mizo", "Lai"],
    languages: ["Mizo"],
    districts: ["Aizawl", "Lunglei", "Champhai"],
    villages: ["Thenzawl", "Hnahthial", "Serchhip"],
  },
  {
    state: "Sikkim",
    code: "SK",
    crafts: ["Thangka Painting", "Choktse Carved Tables", "Handmade Paper"],
    tribes: ["Lepcha", "Bhutia"],
    languages: ["Nepali"],
    districts: ["Gangtok", "Namchi", "Pakyong"],
    villages: ["Rumtek", "Pelling", "Ravangla"],
  },
];

const FEMALE_NAMES = [
  "Sunita",
  "Rekha",
  "Lakshmi",
  "Phulwa",
  "Devaki",
  "Kamla",
  "Sita",
  "Meera",
  "Anjali",
  "Rani",
  "Geeta",
  "Sarla",
  "Maya",
  "Parvati",
  "Janki",
  "Radha",
  "Savitri",
  "Urmila",
  "Shanti",
  "Bimla",
  "Pushpa",
  "Anita",
  "Suman",
  "Mangri",
  "Soni",
];
const MALE_NAMES = [
  "Ramesh",
  "Suresh",
  "Mohan",
  "Bira",
  "Kishan",
  "Hari",
  "Govind",
  "Lakhan",
  "Devram",
  "Bhola",
  "Mangal",
  "Raju",
  "Shankar",
  "Madan",
  "Gokul",
  "Birju",
  "Chandan",
  "Nathu",
  "Pratap",
  "Dinesh",
];
const SURNAMES = [
  "Devi",
  "Bai",
  "Kumari",
  "Soren",
  "Murmu",
  "Hansda",
  "Tudu",
  "Oraon",
  "Bhil",
  "Gond",
  "Naik",
  "Rathwa",
  "Lambani",
  "Warli",
  "Tirkey",
  "Khalkho",
  "Mardi",
];

const CHANNELS: Channel[] = ["WhatsApp", "IVR", "Assisted"];
const SOURCES: Source[] = ["TRIFED", "PM Vishwakarma", "Van Dhan", "Handicrafts", "New"];

function pick<T>(arr: T[], r: () => number): T {
  return arr[Math.floor(r() * arr.length)];
}
function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

function pickWeighted<T>(items: { v: T; w: number }[], r: () => number): T {
  const total = items.reduce((a, b) => a + b.w, 0);
  let x = r() * total;
  for (const it of items) {
    x -= it.w;
    if (x <= 0) return it.v;
  }
  return items[items.length - 1].v;
}

export function generateSeed(): Artisan[] {
  const rand = seeded(42);
  const list: Artisan[] = [];
  const now = new Date();

  // Distribute ~150 artisans across states (some more, some less)
  const distribution: Record<string, number> = {
    MP: 14,
    CG: 11,
    OD: 13,
    JH: 12,
    WB: 9,
    MH: 10,
    GJ: 8,
    RJ: 9,
    BR: 8,
    TG: 7,
    AP: 6,
    KA: 6,
    MN: 5,
    ML: 5,
    NL: 5,
    TR: 4,
    AS: 7,
    AR: 4,
    TN: 3,
    UK: 4,
    JK: 8,
    HP: 6,
    PB: 5,
    UP: 12,
    KL: 6,
    MZ: 4,
    SK: 3,
  };

  // monthly trend (most recent months heavier)
  const monthsBack = 6;
  const monthlyWeights = [1, 1.4, 1.8, 2.2, 2.8, 3.4];

  let counter = 0;
  for (const sd of STATES) {
    const count = distribution[sd.code] ?? 6;
    for (let i = 0; i < count; i++) {
      counter++;
      const isFemale = rand() < 0.7;
      const first = pick(isFemale ? FEMALE_NAMES : MALE_NAMES, rand);
      const surname = pick(SURNAMES, rand);
      const id = `AS-${sd.code}-${String(counter).padStart(6, "0")}`;
      const monthIdx = pickWeighted(
        monthlyWeights.map((w, idx) => ({ v: idx, w })),
        rand,
      );
      const date = new Date(now);
      date.setMonth(date.getMonth() - (monthsBack - 1 - monthIdx));
      date.setDate(1 + Math.floor(rand() * 27));

      const channel = pickWeighted<Channel>(
        [
          { v: "WhatsApp", w: 0.45 },
          { v: "Assisted", w: 0.4 },
          { v: "IVR", w: 0.15 },
        ],
        rand,
      );
      const source = pickWeighted<Source>(
        [
          { v: "New", w: 0.3 },
          { v: "TRIFED", w: 0.22 },
          { v: "PM Vishwakarma", w: 0.18 },
          { v: "Van Dhan", w: 0.18 },
          { v: "Handicrafts", w: 0.12 },
        ],
        rand,
      );
      const merged = rand() < 0.12;
      const phoneTail = String(1000 + Math.floor(rand() * 8999));
      const lang = pick(sd.languages, rand);

      list.push({
        id,
        name: `${first} ${surname}`,
        gender: isFemale ? "F" : "M",
        craft: pick(sd.crafts, rand),
        tribe: pick(sd.tribes, rand),
        village: pick(sd.villages, rand),
        district: pick(sd.districts, rand),
        state: sd.state,
        stateCode: sd.code,
        language: lang,
        phoneMasked: `XXXXXX${phoneTail}`,
        upiMasked: `${first.toLowerCase().slice(0, 3)}XXX@upi`,
        aadhaarVerified: rand() < 0.85,
        consentRecorded: rand() < 0.8,
        consentTimestamp: date.toISOString(),
        channel,
        source,
        dedupStatus: merged ? "Merged" : "Unique",
        mergedFrom: merged
          ? [
              pick(
                SOURCES.filter((s) => s !== source && s !== "New"),
                rand,
              ),
            ]
          : undefined,
        onboardedDate: date.toISOString(),
      });
    }
  }
  return list;
}

export const BHASHINI_LANGUAGES = [
  "Hindi",
  "Bengali",
  "Telugu",
  "Marathi",
  "Tamil",
  "Gujarati",
  "Kannada",
  "Odia",
  "Malayalam",
  "Punjabi",
  "Assamese",
  "Santali",
  "Maithili",
  "Manipuri",
  "Bodo",
  "Konkani",
  "Dogri",
  "Kashmiri",
  "Sindhi",
  "Urdu",
  "English",
];
