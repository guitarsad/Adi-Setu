import { useEffect, useState } from "react";
import { Contrast, Minus, Plus, RotateCcw } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function AccessibilityToolbar() {
  const { t, lang, setLang } = useI18n();
  const [size, setSize] = useState(16);
  const [hc, setHc] = useState(false);

  useEffect(() => {
    const s = parseInt(localStorage.getItem("adisetu.fs") || "16", 10);
    const h = localStorage.getItem("adisetu.hc") === "1";
    setSize(s); setHc(h);
    document.documentElement.style.setProperty("--base-font-size", `${s}px`);
    document.documentElement.classList.toggle("hc", h);
  }, []);

  const apply = (newSize: number, newHc: boolean) => {
    setSize(newSize); setHc(newHc);
    document.documentElement.style.setProperty("--base-font-size", `${newSize}px`);
    document.documentElement.classList.toggle("hc", newHc);
    localStorage.setItem("adisetu.fs", String(newSize));
    localStorage.setItem("adisetu.hc", newHc ? "1" : "0");
  };

  const btn = "inline-flex items-center justify-center h-8 min-w-8 px-2 rounded border border-border bg-white text-ink hover:bg-gov-blue-tint text-sm font-medium";

  return (
    <div className="flex items-center gap-2" role="toolbar" aria-label="Accessibility tools">
      <div className="flex items-center gap-1" aria-label="Font size controls">
        <button type="button" className={btn} aria-label={t("a11y.fontSmaller")} onClick={() => apply(Math.max(12, size - 2), hc)}>
          <Minus className="h-3.5 w-3.5" /> A
        </button>
        <button type="button" className={btn} aria-label={t("a11y.fontReset")} onClick={() => apply(16, hc)}>
          A
        </button>
        <button type="button" className={btn} aria-label={t("a11y.fontLarger")} onClick={() => apply(Math.min(22, size + 2), hc)}>
          <Plus className="h-3.5 w-3.5" /> A
        </button>
      </div>
      <button type="button" className={btn} aria-pressed={hc} aria-label={t("a11y.contrast")} onClick={() => apply(size, !hc)}>
        <Contrast className="h-4 w-4" />
      </button>
      <div className="flex items-center gap-1 ml-1" role="group" aria-label={t("a11y.lang")}>
        <button
          type="button"
          className={`${btn} ${lang === "en" ? "bg-gov-blue text-white border-gov-blue" : ""}`}
          aria-pressed={lang === "en"}
          onClick={() => setLang("en")}
        >EN</button>
        <button
          type="button"
          className={`${btn} ${lang === "hi" ? "bg-gov-blue text-white border-gov-blue" : ""}`}
          aria-pressed={lang === "hi"}
          onClick={() => setLang("hi")}
        >हिन्दी</button>
      </div>
    </div>
  );
}
