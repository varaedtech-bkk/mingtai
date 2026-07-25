import { useLanguage } from "./language-context";
import { Button } from "@/components/ui/button";
import { scrollToSection } from "@/lib/scroll";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[100svh] flex items-end md:items-center text-white overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/bg/bg.jpeg"
          alt=""
          className="h-full w-full object-cover object-center hero-image-motion brightness-[1.05] contrast-[1.05] saturate-[1.15]"
        />
        <div className="absolute inset-0 bg-mingtai-hero" />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsla(213,58%,10%,0.55)] via-transparent to-[hsla(210,70%,35%,0.15)]" />
        <div className="pointer-events-none absolute -right-16 top-24 h-64 w-64 rounded-full bg-[hsla(42,95%,55%,0.2)] blur-3xl" />
        <div className="pointer-events-none absolute bottom-10 left-10 h-48 w-48 rounded-full bg-[hsla(200,90%,55%,0.18)] blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-4 pb-10 pt-28 sm:pb-16 md:pb-24 md:pt-32">
        <div className="max-w-3xl">
          <p className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight text-white hero-reveal drop-shadow-[0_2px_20px_rgba(0,0,0,0.25)]">
            Mingtai
          </p>
          <div className="mt-3 h-1 w-24 rounded-full bg-gradient-to-r from-mingtai-gold to-[hsl(42,100%,72%)] hero-reveal" />

          <h1 className="mt-5 max-w-2xl font-display text-2xl sm:text-3xl md:mt-6 md:text-4xl lg:text-[2.75rem] leading-tight text-white hero-reveal hero-reveal-delay-1 text-balance">
            {t(
              "Visa, legal, and business support in Thailand",
              "บริการวีซ่า กฎหมาย และธุรกิจในประเทศไทย",
              "泰国签证、法律与商业服务支持",
            )}
          </h1>

          <p className="mt-5 max-w-xl text-base md:text-lg text-white/90 leading-relaxed hero-reveal hero-reveal-delay-2">
            {t(
              "Clear guidance for individuals and companies navigating Thailand’s processes—with care, transparency, and follow-through.",
              "คำแนะนำที่ชัดเจนสำหรับบุคคลและบริษัทในการดำเนินการในประเทศไทย ด้วยความใส่ใจ ความโปร่งใส และการติดตามจนเสร็จ",
              "为在泰国办理事务的个人与企业提供清晰指引——细致、透明、跟进到底。",
            )}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row hero-reveal hero-reveal-delay-3">
            <Button
              className="w-full cta-glow bg-mingtai-gold hover:bg-[hsl(42,100%,48%)] text-[hsl(213,58%,12%)] px-7 py-6 rounded-md font-semibold text-base sm:w-auto"
              onClick={() => scrollToSection("contact")}
            >
              {t("Get a consultation", "รับคำปรึกษา", "获取咨询")}
            </Button>
            <Button
              variant="outline"
              className="w-full border-2 border-white/80 bg-white/10 text-white hover:bg-white hover:text-mingtai-blue px-7 py-6 rounded-md text-base font-semibold backdrop-blur-sm sm:w-auto"
              onClick={() => scrollToSection("services")}
            >
              {t("Explore services", "ดูบริการ", "了解服务")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
