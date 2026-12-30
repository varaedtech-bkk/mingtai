import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLanguage } from "./language-context";

export function HeroSection() {
  const { language, t } = useLanguage();

  return (
    <section className="landing-hero" aria-labelledby="landing-title">
      <div className="landing-container landing-hero-grid">
        <div className="landing-hero-copy">
          <p className="landing-location">
            {t("Bangkok, Thailand", "กรุงเทพฯ ประเทศไทย", "泰国曼谷")}
          </p>
          <h1 id="landing-title" className="landing-title">
            {language === "en" ? (
              <>
                Visa, legal and business support <em>in Thailand.</em>
              </>
            ) : (
              t(
                "Visa, legal and business support in Thailand.",
                "บริการด้านวีซ่า กฎหมาย และธุรกิจในประเทศไทย",
                "泰国签证、法律与商业服务",
              )
            )}
          </h1>
          <p className="landing-hero-summary">
            {t(
              "Talk to our Bangkok team about your visa, company setup or paperwork. We’ll help you understand what’s needed and what to do next.",
              "ปรึกษาทีมงานในกรุงเทพฯ เรื่องวีซ่า การจัดตั้งบริษัท หรือการเตรียมเอกสาร เราจะช่วยให้คุณเข้าใจสิ่งที่ต้องเตรียมและขั้นตอนถัดไป",
              "从签证、公司设立到文件准备，欢迎咨询我们的曼谷团队。我们会帮您厘清所需材料和下一步该怎么做。",
            )}
          </p>
          <div className="landing-hero-actions">
            <a
              href="#contact"
              className="landing-button landing-button-primary"
            >
              {t("Request a consultation", "ขอคำปรึกษา", "预约咨询")}{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="landing-button landing-button-outline"
            >
              {t("Explore services", "ดูบริการ", "了解服务")}{" "}
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="landing-hero-image">
          <img
            src="/images/landing/bangkok-1200.webp"
            srcSet="/images/landing/bangkok-640.webp 640w, /images/landing/bangkok-1200.webp 1200w"
            sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1264px) 46vw, 570px"
            width="1200"
            height="900"
            alt={t(
              "Illustration of the Bangkok skyline",
              "ภาพจำลองเส้นขอบฟ้ากรุงเทพฯ",
              "曼谷城市天际线示意图",
            )}
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
