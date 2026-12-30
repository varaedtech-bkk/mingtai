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
    <section
      className="landing-testimonials landing-section"
      aria-labelledby="testimonials-title"
    >
      <div className="landing-container">
        <h2 id="testimonials-title" className="landing-heading">
          {t(
            "What our clients and partners say",
            "เสียงจากลูกค้าและพันธมิตร",
            "客户与合作伙伴的评价",
          )}
        </h2>

        <div className="landing-quote-grid">
          {testimonials.map((testimonial) => (
            <blockquote key={testimonial.name} className="landing-quote">
              <span className="landing-quote-mark" aria-hidden="true">
                “
              </span>
              <p className="landing-quote-copy">
                {t(
                  testimonial.testimonialEn,
                  testimonial.testimonialTh,
                  testimonial.testimonialZh,
                )}
              </p>
              <footer className="landing-quote-credit">
                <div className="landing-quote-initial" aria-hidden="true">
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
