import { useLanguage } from "./language-context";

export function MissionSection() {
  const { t } = useLanguage();
  const steps = [
    {
      title: t(
        "Tell us what you need",
        "บอกเราว่าคุณต้องการอะไร",
        "告诉我们您的需求",
      ),
      description: t(
        "Share the situation, your timeframe and any documents you already have.",
        "แจ้งสถานการณ์ ระยะเวลาที่ต้องการ และเอกสารที่คุณมีอยู่แล้ว",
        "说明您的情况、时间安排以及手头已有的文件。",
      ),
    },
    {
      title: t(
        "Understand your options",
        "ทำความเข้าใจทางเลือก",
        "了解可行方案",
      ),
      description: t(
        "We’ll explain the available options and what you’ll need to prepare.",
        "เราจะอธิบายทางเลือกที่มีและสิ่งที่คุณต้องเตรียม",
        "我们会说明可行的方案以及需要准备的材料。",
      ),
    },
    {
      title: t("Take the next step", "เริ่มขั้นตอนถัดไป", "推进下一步"),
      description: t(
        "Once you choose how to proceed, we’ll help with the agreed next steps.",
        "เมื่อคุณเลือกแนวทางแล้ว เราจะช่วยดำเนินการตามขั้นตอนที่ตกลงกัน",
        "确定方案后，我们会协助您完成双方约定的后续步骤。",
      ),
    },
  ];

  return (
    <section
      id="about"
      className="landing-about landing-section"
      aria-labelledby="about-title"
    >
      <div className="landing-container landing-about-grid">
        <div>
          <h2 id="about-title" className="landing-heading">
            {t(
              "Local guidance, from our Bangkok office",
              "คำแนะนำจากทีมงานในกรุงเทพฯ",
              "来自曼谷办公室的本地支持",
            )}
          </h2>
          <p className="landing-about-summary">
            {t(
              "Mingtai helps individuals and companies handle practical matters in Thailand, from preparing a visa application to setting up a business. We explain the process in English, Thai or Chinese.",
              "Mingtai ช่วยบุคคลและบริษัทดำเนินเรื่องต่าง ๆ ในประเทศไทย ตั้งแต่การเตรียมคำขอวีซ่าจนถึงการจัดตั้งธุรกิจ เราอธิบายขั้นตอนเป็นภาษาอังกฤษ ไทย หรือจีน",
              "Mingtai 帮助个人和企业办理在泰国的实际事务，从准备签证申请到设立公司。我们可以用英语、泰语或中文说明办理流程。",
            )}
          </p>
        </div>

        <ol className="landing-steps">
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
