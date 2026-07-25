import { useLanguage } from "./language-context";
import SocialLinks from "./ui/social-links";
import { scrollToSection } from "@/lib/scroll";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(160deg,hsl(213,58%,12%)_0%,hsl(213,70%,18%)_55%,hsl(205,55%,20%)_100%)] py-12 text-white sm:py-16">
      <div className="pointer-events-none absolute -right-10 top-0 h-48 w-48 rounded-full bg-[hsla(42,95%,55%,0.15)] blur-3xl" />
      <div className="container relative z-10 mx-auto px-4">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-2">
            <div className="mb-5 flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-[0_0_0_2px_hsla(42,95%,52%,0.45)]">
                <img
                  src="/images/logo512.png"
                  alt=""
                  className="h-10 w-10 rounded-full object-cover"
                />
              </span>
              <span className="font-display text-2xl tracking-tight">
                Mingtai
              </span>
            </div>

            <p className="mb-6 max-w-md text-white/70 leading-relaxed">
              {t(
                "Your partner for visa, legal, banking, and business needs in Thailand.",
                "พันธมิตรสำหรับวีซ่า กฎหมาย การธนาคาร และธุรกิจในประเทศไทย",
                "您在泰国签证、法律、银行与商业事务的合作伙伴。",
              )}
            </p>

            <div className="space-y-2 text-white/70 text-sm">
              <a
                href="tel:+6622455634"
                className="flex items-center gap-2 hover:text-mingtai-gold"
              >
                <i className="fas fa-phone text-mingtai-gold" aria-hidden="true" />
                +66 (0) 2-245-5634
              </a>
              <a
                href="mailto:info@mingtai.org"
                className="flex items-center gap-2 hover:text-mingtai-gold"
              >
                <i
                  className="fas fa-envelope text-mingtai-gold"
                  aria-hidden="true"
                />
                info@mingtai.org
              </a>
              <p className="flex items-start gap-2">
                <i
                  className="fas fa-map-marker-alt text-mingtai-gold mt-1"
                  aria-hidden="true"
                />
                <span>
                  {t(
                    "Forum Tower, Bangkok 10310",
                    "อาคารฟอรั่ม ทาวเวอร์ กรุงเทพฯ 10310",
                    "论坛大厦，曼谷 10310",
                  )}
                </span>
              </p>
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-semibold text-lg">
              {t("Services", "บริการ", "服务")}
            </h3>
            <ul className="space-y-3 text-white/70">
              {(
                [
                  ["Visa", "วีซ่า", "签证"],
                  ["Legal", "กฎหมาย", "法律"],
                  ["Banking", "ธนาคาร", "银行"],
                  ["Business", "ธุรกิจ", "企业"],
                ] as const
              ).map(([en, th, zh]) => (
                <li key={en}>
                  <button
                    type="button"
                    onClick={() => scrollToSection("services")}
                    className="hover:text-mingtai-gold transition-colors"
                  >
                    {t(en, th, zh)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 font-semibold text-lg">
              {t("Explore", "สำรวจ", "导航")}
            </h3>
            <ul className="space-y-3 text-white/70">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection("about")}
                  className="hover:text-mingtai-gold transition-colors"
                >
                  {t("About", "เกี่ยวกับเรา", "关于我们")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection("services")}
                  className="hover:text-mingtai-gold transition-colors"
                >
                  {t("Services", "บริการ", "服务")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  className="hover:text-mingtai-gold transition-colors"
                >
                  {t("Contact", "ติดต่อ", "联系我们")}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:items-center md:flex-row">
          <p className="text-sm text-white/50">
            {t(
              `© ${year} Mingtai. All rights reserved.`,
              `© ${year} Mingtai สงวนลิขสิทธิ์`,
              `© ${year} Mingtai 版权所有`,
            )}
          </p>
          <SocialLinks compact />
        </div>
      </div>
    </footer>
  );
}
