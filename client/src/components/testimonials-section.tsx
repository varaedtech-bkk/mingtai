import { useLanguage } from "./language-context";

export function TestimonialsSection() {
  const { t } = useLanguage();

  const testimonials = [
    {
      name: "Tommy Tang",
      roleEn: "CEO & Founder, TEDA Law Firm",
      roleTh: "ซีอีโอ และผู้ก่อตั้ง TEDA Law Firm",
      roleZh: "首席执行官兼创始人，TEDA律师事务所",
      testimonialEn:
        "Mingtai Group is very professional, pragmatic and trustworthy. We are willing to be the most loyal partner in terms of company cooperation.",
      testimonialTh:
        "Mingtai Group มีความเป็นมืออาชีพ เป็นจริง และน่าเชื่อถือมาก เรายินดีที่จะเป็นพันธมิตรที่ซื่อสัตย์ที่สุดในแง่ของความร่วมมือของบริษัท",
      testimonialZh:
        "Mingtai集团非常专业、务实和值得信赖。在公司合作方面，我们愿意成为最忠诚的合作伙伴。",
      initial: "T",
    },
    {
      name: "Sunjay Kumar",
      roleEn: "CEO & Founder, VARA Edtech",
      roleTh: "ซีอีโอ และผู้ก่อตั้ง VARA Edtech",
      roleZh: "首席执行官兼创始人，VARA教育科技",
      testimonialEn:
        "Mingtai Commercial Group is simply outstanding. Their team is reliable and dedicated—we couldn't be happier with their support on our business needs.",
      testimonialTh:
        "Mingtai Commercial Group นั้นยอดเยี่ยมจริงๆ ทีมงานน่าเชื่อถือและทุ่มเท เราพึงพอใจอย่างมากกับการสนับสนุนด้านธุรกิจ",
      testimonialZh:
        "Mingtai商业集团表现出色。团队可靠且专注——我们对他们在业务需求上的支持非常满意。",
      initial: "S",
    },
    {
      name: "Mr. Liu",
      roleEn: "CEO, Yongan CPA Firm",
      roleTh: "ซีอีโอ Yongan CPA Firm",
      roleZh: "永安会计师事务所首席执行官",
      testimonialEn:
        "Whether visas, company registration, vehicles, or property, Mingtai provides efficient, careful service while safeguarding client rights and privacy.",
      testimonialTh:
        "ไม่ว่าจะเป็นวีซ่า การจดทะเบียนบริษัท รถยนต์ หรืออสังหาฯ Mingtai ให้บริการอย่างมีประสิทธิภาพและรอบคอบ พร้อมปกป้องสิทธิและความเป็นส่วนตัวของลูกค้า",
      testimonialZh:
        "无论是签证、公司注册、车辆还是房产，Mingtai都能提供高效细致的服务，并保障客户权益与隐私。",
      initial: "L",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,hsl(208,70%,96%)_0%,hsl(42,80%,96%)_100%)] py-16 sm:py-20 md:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-[70%] -translate-x-1/2 rounded-full bg-[hsla(42,95%,55%,0.18)] blur-3xl" />
      <div className="container relative z-10 mx-auto px-4">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[hsl(42,85%,38%)]">
            {t("Testimonials", "เสียงจากลูกค้า", "客户评价")}
          </p>
          <h2 className="font-display text-3xl text-mingtai-blue sm:text-4xl md:text-5xl">
            {t("What our clients say", "ลูกค้าพูดถึงเรา", "客户评价")}
          </h2>
          <p className="mt-4 text-base text-[hsl(213,25%,38%)] sm:text-lg">
            {t(
              "Partners who trust Mingtai with their work in Thailand",
              "พันธมิตรที่ไว้วางใจ Mingtai ในการดำเนินงานในประเทศไทย",
              "信任 Mingtai 处理其在泰事务的合作伙伴",
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-6">
          {testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.name}
              className="relative rounded-xl border border-[hsla(213,50%,40%,0.1)] bg-white/90 p-5 shadow-blue sm:p-7"
            >
              <span
                className="font-display text-5xl leading-none text-mingtai-gold/80"
                aria-hidden="true"
              >
                “
              </span>
              <p className="mt-2 font-display text-xl md:text-[1.35rem] leading-snug text-mingtai-blue">
                {t(
                  testimonial.testimonialEn,
                  testimonial.testimonialTh,
                  testimonial.testimonialZh,
                )}
              </p>
              <footer className="mt-6 flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-mingtai-blue to-[hsl(210,85%,42%)] text-white font-semibold shadow-blue"
                  aria-hidden="true"
                >
                  {testimonial.initial}
                </div>
                <div>
                  <cite className="not-italic font-semibold text-mingtai-dark">
                    {testimonial.name}
                  </cite>
                  <p className="text-sm text-[hsl(213,20%,42%)]">
                    {t(
                      testimonial.roleEn,
                      testimonial.roleTh,
                      testimonial.roleZh,
                    )}
                  </p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
