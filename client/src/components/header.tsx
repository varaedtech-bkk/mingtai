import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLanguage } from "./language-context";

const languages = [
  { code: "en", label: "EN", name: "English", lang: "en" },
  { code: "th", label: "ไทย", name: "ภาษาไทย", lang: "th" },
  { code: "zh", label: "中文", name: "简体中文", lang: "zh-CN" },
] as const;

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const links = [
    { href: "#services", label: t("Services", "บริการ", "服务") },
    { href: "#about", label: t("About", "เกี่ยวกับเรา", "关于我们") },
    { href: "#contact", label: t("Contact", "ติดต่อ", "联系我们") },
  ];

  return (
    <header className="landing-header">
      <a href="#main" className="landing-skip">
        {t("Skip to content", "ข้ามไปยังเนื้อหา", "跳转到主要内容")}
      </a>
      <div className="landing-container landing-nav">
        <a
          href="#top"
          className="landing-brand"
          onClick={() => setMobileMenuOpen(false)}
        >
          <img src="/images/logo512.png" width="40" height="40" alt="" />
          <span>Mingtai</span>
        </a>

        <nav
          className="landing-desktop-links"
          aria-label={t("Main navigation", "เมนูหลัก", "主导航")}
        >
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="landing-nav-actions">
          <div
            className="landing-languages"
            role="group"
            aria-label={t("Language", "ภาษา", "语言")}
          >
            {languages.map((lang) => (
              <button
                type="button"
                key={lang.code}
                lang={lang.lang}
                aria-label={lang.name}
                aria-pressed={language === lang.code}
                onClick={() => setLanguage(lang.code)}
              >
                {lang.label}
              </button>
            ))}
          </div>
          <a
            href="#contact"
            className="landing-button landing-button-primary landing-nav-cta"
          >
            {t("Consultation", "รับคำปรึกษา", "预约咨询")}{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="landing-menu-toggle"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={
              mobileMenuOpen
                ? t("Close menu", "ปิดเมนู", "关闭菜单")
                : t("Open menu", "เปิดเมนู", "打开菜单")
            }
          >
            {mobileMenuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          className="landing-mobile-links"
          aria-label={t("Main navigation", "เมนูหลัก", "主导航")}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
