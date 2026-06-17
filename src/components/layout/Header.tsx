import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { AccessibilityToolbar } from "./AccessibilityToolbar";
import { PlaceholderCrest } from "./PlaceholderCrest";

export function Header() {
  const { t } = useI18n();
  const navLink = "px-3 py-2 text-sm font-medium text-ink hover:text-gov-blue rounded";
  const active = {
    className: "px-3 py-2 text-sm font-bold text-gov-blue border-b-2 border-saffron rounded-none",
  };

  return (
    <header className="bg-white border-b border-border">
      <a href="#main" className="skip-link">
        {t("a11y.skip")}
      </a>
      <div className="tricolor-strip" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-3 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <PlaceholderCrest className="h-7 w-7" />
          <div className="leading-tight">
            <div className="font-semibold text-ink">{t("brand.gov")}</div>
            <div>{t("brand.ministry")}</div>
          </div>
        </div>
        <AccessibilityToolbar />
      </div>
      <div className="max-w-7xl mx-auto px-4 pb-3 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
        <Link to="/" className="flex items-baseline gap-3">
          <span className="text-3xl font-bold text-gov-blue tracking-tight">{t("brand.name")}</span>
          <span className="text-sm text-muted-foreground">{t("brand.tagline")}</span>
        </Link>
        <nav aria-label="Primary" className="flex flex-wrap gap-1">
          <Link to="/" className={navLink} activeOptions={{ exact: true }} activeProps={active}>
            {t("nav.home")}
          </Link>
          <Link to="/onboard" className={navLink} activeProps={active}>
            {t("nav.onboard")}
          </Link>
          <Link to="/dashboard" className={navLink} activeProps={active}>
            {t("nav.dashboard")}
          </Link>
          <Link to="/registry" className={navLink} activeProps={active}>
            {t("nav.registry")}
          </Link>
          <Link to="/market" className={navLink} activeProps={active}>
            {t("nav.market")}
          </Link>
          <Link to="/about" className={navLink} activeProps={active}>
            {t("nav.about")}
          </Link>
        </nav>
      </div>
    </header>
  );
}
