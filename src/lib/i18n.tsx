import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "hi";

const dict: Record<string, { en: string; hi: string }> = {
  "nav.home": { en: "Home", hi: "मुख्य पृष्ठ" },
  "nav.onboard": { en: "Onboard an Artisan", hi: "कारीगर पंजीकरण" },
  "nav.dashboard": { en: "Dashboard", hi: "डैशबोर्ड" },
  "nav.registry": { en: "Registry", hi: "रजिस्ट्री" },
  "nav.market": { en: "Marketplace", hi: "बाज़ार" },
  "nav.about": { en: "About", hi: "परिचय" },

  "brand.name": { en: "Adi Setu", hi: "आदि सेतु" },
  "brand.tagline": {
    en: "National Tribal Artisan Registry",
    hi: "राष्ट्रीय जनजातीय कारीगर रजिस्ट्री",
  },
  "brand.ministry": { en: "Ministry of Tribal Affairs", hi: "जनजातीय कार्य मंत्रालय" },
  "brand.gov": { en: "Government of India (illustrative)", hi: "भारत सरकार (निदर्शनात्मक)" },

  "a11y.skip": { en: "Skip to main content", hi: "मुख्य सामग्री पर जाएँ" },
  "a11y.fontSmaller": { en: "Decrease font size", hi: "फ़ॉन्ट छोटा करें" },
  "a11y.fontReset": { en: "Reset font size", hi: "फ़ॉन्ट सामान्य" },
  "a11y.fontLarger": { en: "Increase font size", hi: "फ़ॉन्ट बड़ा करें" },
  "a11y.contrast": { en: "Toggle high contrast", hi: "उच्च कंट्रास्ट" },
  "a11y.lang": { en: "Language", hi: "भाषा" },

  "hero.h1": {
    en: "One verified identity for every tribal artisan in India.",
    hi: "भारत के हर जनजातीय कारीगर के लिए एक सत्यापित पहचान।",
  },
  "hero.sub": {
    en: "Profiled in their own voice. Built on infrastructure the Government already owns.",
    hi: "उनकी अपनी आवाज़ में दर्ज। सरकार के मौजूदा बुनियादी ढाँचे पर निर्मित।",
  },
  "hero.tryDemo": { en: "Try the onboarding demo", hi: "ऑनबोर्डिंग डेमो आज़माएँ" },
  "hero.viewDash": { en: "View the dashboard", hi: "डैशबोर्ड देखें" },
  "hero.trust": {
    en: "Voice-first · 22 languages · WhatsApp + IVR · Aadhaar-verified",
    hi: "आवाज़-प्रथम · 22 भाषाएँ · व्हाट्सऐप + IVR · आधार-सत्यापित",
  },

  "stakes.title": { en: "The stakes", hi: "महत्व" },
  "stakes.1": { en: "~5 lakh tribal artisans to reach", hi: "लगभग 5 लाख जनजातीय कारीगर" },
  "stakes.2": {
    en: "One generation from these crafts disappearing",
    hi: "ये शिल्प एक पीढ़ी की दूरी पर लुप्त",
  },

  "problem.title": { en: "The problem today", hi: "आज की समस्या" },
  "problem.fragTitle": { en: "Fragmented data", hi: "बिखरा हुआ डेटा" },
  "problem.fragBody": {
    en: "Records split across TRIFED, PM Vishwakarma, Van Dhan and Handicrafts schemes.",
    hi: "रिकॉर्ड TRIFED, PM विश्वकर्मा, वन धन और हस्तशिल्प योजनाओं में बँटे हैं।",
  },
  "problem.excTitle": { en: "Excluded users", hi: "बहिष्कृत उपयोगकर्ता" },
  "problem.excBody": {
    en: "Poor, largely non-literate artisans. Apps and forms assume literacy and smartphones.",
    hi: "गरीब, अधिकतर निरक्षर कारीगर। ऐप्स और फ़ॉर्म साक्षरता और स्मार्टफ़ोन मानकर चलते हैं।",
  },

  "how.title": { en: "How it works", hi: "यह कैसे काम करता है" },
  "how.s1": { en: "Scan or call", hi: "स्कैन करें या कॉल करें" },
  "how.s2": { en: "Hear prompt in your language", hi: "अपनी भाषा में सुनें" },
  "how.s3": { en: "Speak your details", hi: "अपना विवरण बोलें" },
  "how.s4": { en: "Field worker confirms", hi: "फ़ील्ड कर्मी पुष्टि करता है" },
  "how.s5": { en: "Voice consent · added", hi: "आवाज़ सहमति · दर्ज" },

  "infra.title": {
    en: "Built on Government infrastructure",
    hi: "सरकारी बुनियादी ढाँचे पर निर्मित",
  },

  "impact.title": { en: "The impact", hi: "प्रभाव" },

  "cta.title": {
    en: "See how an artisan joins in under two minutes.",
    hi: "देखें कैसे एक कारीगर दो मिनट से कम में जुड़ता है।",
  },

  "footer.disclaimer": {
    en: "This is a demonstration prototype built by SYMB for evaluation purposes. It is not a live Government of India system and processes no real personal data.",
    hi: "यह SYMB द्वारा निर्मित एक प्रदर्शन प्रोटोटाइप है। यह भारत सरकार की कोई वास्तविक प्रणाली नहीं है और किसी वास्तविक व्यक्तिगत डेटा को संसाधित नहीं करती।",
  },
  "footer.updated": { en: "Last updated", hi: "अंतिम अद्यतन" },
  "footer.tag": {
    en: "Every artisan. One identity. A bridge to the market.",
    hi: "हर कारीगर। एक पहचान। बाज़ार तक एक सेतु।",
  },
};

interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: string) => string;
}
const I18nContext = createContext<Ctx>({ lang: "en", setLang: () => {}, t: (k) => k });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const saved =
      (typeof window !== "undefined" && (localStorage.getItem("adisetu.lang") as Lang | null)) ||
      null;
    if (saved === "en" || saved === "hi") setLangState(saved);
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") {
      localStorage.setItem("adisetu.lang", l);
      document.documentElement.lang = l;
    }
  };
  const t = (k: string) => dict[k]?.[lang] ?? k;
  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
