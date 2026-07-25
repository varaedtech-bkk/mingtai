import { useState } from "react";
import { useLanguage } from "./language-context";
import { Button } from "@/components/ui/button";
import { scrollToSection } from "@/lib/scroll";

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const go = (sectionId: string) => {
    scrollToSection(sectionId);
    setMobileMenuOpen(false);
  };

  const languages = [
    { code: "en" as const, label: "EN" },
    { code: "th" as const, label: "TH" },
    { code: "zh" as const, label: "中" },
  ];

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/15 bg-[hsla(213,70%,22%,0.82)] backdrop-blur-md shadow-[0_8px_30px_hsla(213,70%,20%,0.25)]">
      <nav className="container mx-auto px-3 py-3 sm:px-4">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex min-w-0 shrink-0 items-center gap-2 text-left sm:gap-3"
            aria-label="Mingtai home"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_0_0_2px_hsla(42,95%,52%,0.55)] sm:h-11 sm:w-11">
              <img
                src="/images/logo512.png"
                alt=""
                className="h-8 w-8 rounded-full object-cover sm:h-9 sm:w-9"
              />
            </span>
            <span className="hidden font-display text-2xl tracking-tight text-white min-[390px]:inline">
              Mingtai
            </span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            <button
              type="button"
              onClick={() => go("services")}
              className="text-sm font-medium text-white/90 hover:text-mingtai-gold transition-colors"
            >
              {t("Services", "บริการ", "服务")}
            </button>
            <button
              type="button"
              onClick={() => go("about")}
              className="text-sm font-medium text-white/90 hover:text-mingtai-gold transition-colors"
            >
              {t("About", "เกี่ยวกับเรา", "关于我们")}
            </button>
            <button
              type="button"
              onClick={() => go("contact")}
              className="text-sm font-medium text-white/90 hover:text-mingtai-gold transition-colors"
            >
              {t("Contact", "ติดต่อ", "联系我们")}
            </button>
          </div>

          <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">
            <div
              className="flex items-center gap-0.5 rounded-md border border-white/25 bg-white/10 p-0.5"
              role="group"
              aria-label={t("Language", "ภาษา", "语言")}
            >
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`px-1.5 py-1 text-[11px] font-semibold rounded transition-colors sm:px-2.5 sm:text-xs ${
                    language === lang.code
                      ? "bg-mingtai-gold text-[hsl(213,58%,12%)]"
                      : "text-white/80 hover:text-white"
                  }`}
                  aria-pressed={language === lang.code}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <Button
              className="hidden md:inline-flex bg-mingtai-gold hover:bg-[hsl(42,100%,48%)] text-[hsl(213,58%,12%)] px-4 py-2 rounded-md font-semibold text-sm shadow-gold"
              onClick={() => go("contact")}
            >
              {t("Consultation", "ปรึกษา", "咨询")}
            </Button>

            <button
              type="button"
              className="md:hidden inline-flex h-10 w-10 items-center justify-center text-white"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={
                mobileMenuOpen
                  ? t("Close menu", "ปิดเมนู", "关闭菜单")
                  : t("Open menu", "เปิดเมนู", "打开菜单")
              }
            >
              <i
                className={`fas ${mobileMenuOpen ? "fa-times" : "fa-bars"} text-lg`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            id="mobile-nav"
            className="md:hidden mt-3 border-t border-white/15 pt-4 pb-2"
          >
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => go("services")}
                className="text-left text-white py-2 font-medium"
              >
                {t("Services", "บริการ", "服务")}
              </button>
              <button
                type="button"
                onClick={() => go("about")}
                className="text-left text-white py-2 font-medium"
              >
                {t("About", "เกี่ยวกับเรา", "关于我们")}
              </button>
              <button
                type="button"
                onClick={() => go("contact")}
                className="text-left text-white py-2 font-medium"
              >
                {t("Contact", "ติดต่อ", "联系我们")}
              </button>
              <Button
                className="bg-mingtai-gold hover:bg-[hsl(42,100%,48%)] text-[hsl(213,58%,12%)] rounded-md font-semibold w-full shadow-gold"
                onClick={() => go("contact")}
              >
                {t("Consultation", "ปรึกษา", "咨询")}
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
