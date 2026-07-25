import { useLanguage } from "./language-context";

export function MissionSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative overflow-hidden py-16 sm:py-20 md:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-35"
        style={{ backgroundImage: "url(/images/bg/tag.png)" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-mingtai-mission" />
      <div className="pointer-events-none absolute -left-10 top-8 h-40 w-40 rounded-full bg-[hsla(42,95%,55%,0.25)] blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-52 w-52 rounded-full bg-[hsla(200,90%,55%,0.2)] blur-3xl" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold tracking-[0.2em] uppercase text-[hsl(42,85%,38%)]">
            {t("About", "เกี่ยวกับเรา", "关于我们")}
          </p>
          <h2 className="mt-3 font-display text-3xl text-mingtai-blue sm:text-4xl md:text-5xl">
            {t("Our mission", "พันธกิจของเรา", "我们的使命")}
          </h2>
          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-mingtai-gold to-[hsl(200,85%,55%)]" />
          <p className="mt-6 text-base leading-relaxed text-[hsl(213,35%,28%)] sm:mt-8 sm:text-lg md:text-xl">
            {t(
              "We help individuals and businesses move through Thailand’s visa, legal, banking, and company processes with clarity—reliable guidance, transparent steps, and personal attention until the work is done.",
              "เราช่วยบุคคลและธุรกิจดำเนินการด้านวีซ่า กฎหมาย การธนาคาร และบริษัทในประเทศไทยอย่างชัดเจน ด้วยคำแนะนำที่เชื่อถือได้ ขั้นตอนที่โปร่งใส และความใส่ใจเป็นรายบุคคลจนกว่างานจะเสร็จ",
              "我们帮助个人与企业清晰推进泰国的签证、法律、银行与公司事务——可靠指引、透明流程，并持续跟进直至完成。",
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
