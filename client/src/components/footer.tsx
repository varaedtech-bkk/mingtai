import { useLanguage } from "./language-context";
import SocialLinks from "./ui/social-links";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="landing-footer">
      <div className="landing-container landing-footer-main">
        <div>
          <a href="#top" className="landing-brand">
            <img src="/images/logo512.png" width="40" height="40" alt="" />
            <span>Mingtai</span>
          </a>
          <p>
            {t(
              "Forum Tower, Bangkok 10310",
              "อาคารฟอรั่ม ทาวเวอร์ กรุงเทพฯ 10310",
              "论坛大厦，曼谷 10310",
            )}
          </p>
        </div>

        <nav aria-label={t("Footer navigation", "เมนูส่วนท้าย", "页脚导航")}>
          <a href="#services">{t("Services", "บริการ", "服务")}</a>
          <a href="#about">{t("About", "เกี่ยวกับเรา", "关于我们")}</a>
          <a href="#contact">{t("Contact", "ติดต่อ", "联系我们")}</a>
        </nav>

        <div className="landing-footer-contact">
          <a href="tel:+6622455634">+66 (0) 2-245-5634</a>
          <a href="mailto:info@mingtai.org">info@mingtai.org</a>
        </div>
      </div>
      <div className="landing-container landing-footer-bottom">
        <p>
          {t(
            `© ${year} Mingtai. All rights reserved.`,
            `© ${year} Mingtai สงวนลิขสิทธิ์`,
            `© ${year} Mingtai 版权所有`,
          )}
        </p>
        <SocialLinks compact />
      </div>
    </footer>
  );
}
