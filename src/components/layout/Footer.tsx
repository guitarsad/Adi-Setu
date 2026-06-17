import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();
  const today = new Date().toISOString().slice(0, 10);
  return (
    <footer className="mt-16 bg-gov-blue-tint border-t border-border">
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8 text-sm">
        <div>
          <div className="text-lg font-bold text-gov-blue">{t("brand.name")}</div>
          <p className="mt-2 text-muted-foreground">{t("footer.tag")}</p>
        </div>
        <div>
          <div className="font-semibold mb-2 text-ink">Quick links</div>
          <ul className="space-y-1">
            <li>
              <Link to="/" className="hover:underline">
                {t("nav.home")}
              </Link>
            </li>
            <li>
              <Link to="/onboard" className="hover:underline">
                {t("nav.onboard")}
              </Link>
            </li>
            <li>
              <Link to="/dashboard" className="hover:underline">
                {t("nav.dashboard")}
              </Link>
            </li>
            <li>
              <Link to="/registry" className="hover:underline">
                {t("nav.registry")}
              </Link>
            </li>
            <li>
              <Link to="/market" className="hover:underline">
                {t("nav.market")}
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:underline">
                {t("nav.about")}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2 text-ink">Contact (illustrative)</div>
          <address className="not-italic text-muted-foreground leading-relaxed">
            Ministry of Tribal Affairs
            <br />
            Shastri Bhawan, New Delhi — 110001
            <br />
            contact@adisetu.gov.in
          </address>
        </div>
        <div>
          <div className="font-semibold mb-2 text-ink">Accessibility</div>
          <ul className="space-y-1 text-muted-foreground">
            <li>GIGW 3.0 aligned</li>
            <li>WCAG 2.1 AA targeted</li>
            <li>
              <a href="#" className="hover:underline">
                Accessibility statement
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 text-xs text-muted-foreground flex flex-col md:flex-row justify-between gap-2">
          <div>
            {t("footer.updated")}: {today} · © {new Date().getFullYear()} SYMB Consultancy Services
            Pvt. Ltd.
          </div>
          <div className="font-semibold text-warn">{t("footer.disclaimer")}</div>
        </div>
      </div>
    </footer>
  );
}
