import type { ServicesContent, ServiceKey } from "./types";

const t = (en: string, th: string, zh: string) => ({ en, th, zh });

export const SERVICE_ORDER: ServiceKey[] = [
  "visa",
  "legal",
  "banking",
  "property",
  "business",
  "car",
  "paperwork",
  "digital",
];

export const servicesContent: ServicesContent = {
  sectionTitle: t(
    "Services built for life and work in Thailand",
    "บริการสำหรับชีวิตและการทำงานในประเทศไทย",
    "为在泰国生活与工作打造的服务",
  ),
  sectionDescription: t(
    "Practical support for visas, legal matters, banking, property, and company setup—handled with clear steps and careful follow-through.",
    "การสนับสนุนที่ใช้งานได้จริงด้านวีซ่า กฎหมาย การธนาคาร อสังหาริมทรัพย์ และการตั้งบริษัท ด้วยขั้นตอนที่ชัดเจนและการติดตามอย่างรอบคอบ",
    "在签证、法律、银行、房产与公司设立方面提供务实支持——步骤清晰，跟进到位。",
  ),
  learnMore: t("View details", "ดูรายละเอียด", "查看详情"),
  items: {
    visa: {
      key: "visa",
      icon: "fa-passport",
      image: "/images/services/WechatIMG1.jpg",
      title: t("Visa & work permits", "วีซ่าและใบอนุญาตทำงาน", "签证与工作许可"),
      shortDescription: t(
        "Tourist, business, retirement, and work-permit pathways—prepared carefully so filings are complete the first time.",
        "วีซ่าท่องเที่ยว ธุรกิจ เกษียณ และใบอนุญาตทำงาน—เตรียมเอกสารอย่างรอบคอบเพื่อให้ยื่นครบตั้งแต่ครั้งแรก",
        "旅游、商务、退休与工作许可路径——仔细准备材料，尽量一次提交完整。",
      ),
      overview: t(
        "Thailand’s visa rules change often and small paperwork gaps can delay travel, stay extensions, or employment. Mingtai reviews your situation, maps the right category, prepares the document set, and guides you through Immigration and related agencies until the process is finished.",
        "กฎวีซ่าของไทยมีการเปลี่ยนแปลงบ่อย และเอกสารที่ขาดเพียงเล็กน้อยอาจทำให้การเดินทาง การต่ออายุ หรือการทำงานล่าช้า Mingtai ทบทวนสถานการณ์ของคุณ วางแผนประเภทวีซ่าที่เหมาะสม จัดเตรียมชุดเอกสาร และดูแลขั้นตอนกับตรวจคนเข้าเมืองและหน่วยงานที่เกี่ยวข้องจนเสร็จ",
        "泰国签证规则常有调整，材料缺失可能导致出行、延期或就业延误。Mingtai 会评估您的情况、匹配合适类别、准备完整材料，并跟进移民局及相关部门直至办结。",
      ),
      whoFor: t(
        "Travelers extending stays, professionals starting work, retirees settling in Thailand, and companies sponsoring foreign staff.",
        "นักเดินทางที่ต้องการต่ออายุ ผู้เชี่ยวชาญที่เริ่มทำงาน ผู้เกษียณที่ตั้งถิ่นฐานในไทย และบริษัทที่สนับสนุนพนักงานต่างชาติ",
        "需要延期的旅客、即将入职的专业人士、在泰安居的退休人士，以及为外籍员工担保的企业。",
      ),
      offerings: [
        t(
          "Tourist and non-immigrant visa applications and extensions",
          "ยื่นและต่ออายุวีซ่าท่องเที่ยวและนอนอิมมิแกรนท์",
          "旅游与非移民签证申请及延期",
        ),
        t(
          "Business visa preparation with employer or invitation support",
          "เตรียมวีซ่าธุรกิจพร้อมเอกสารจากนายจ้างหรือหนังสือเชิญ",
          "商务签证材料准备（含雇主/邀请支持）",
        ),
        t(
          "Retirement visa guidance, including financial evidence requirements",
          "คำแนะนำวีซ่าเกษียณ รวมหลักฐานทางการเงินที่ต้องใช้",
          "退休签证指引，含财务证明要求",
        ),
        t(
          "Work permit applications, renewals, and category changes",
          "ยื่น ต่ออายุ และเปลี่ยนประเภทใบอนุญาตทำงาน",
          "工作许可申请、续签与类别变更",
        ),
        t(
          "Visa conversion planning when your stay purpose changes",
          "วางแผนแปลงวีซ่าเมื่อวัตถุประสงค์การพำนักเปลี่ยน",
          "居留目的变化时的签证转换规划",
        ),
      ],
      process: [
        t(
          "Assess eligibility and recommend the strongest pathway",
          "ประเมินคุณสมบัติและแนะนำเส้นทางที่เหมาะสมที่สุด",
          "评估资格并推荐最稳妥的路径",
        ),
        t(
          "Build a document checklist tailored to your case",
          "จัดทำรายการเอกสารเฉพาะกรณีของคุณ",
          "制定针对您个案的材料清单",
        ),
        t(
          "Prepare, review, and file with the correct office",
          "จัดเตรียม ตรวจสอบ และยื่นกับหน่วยงานที่ถูกต้อง",
          "准备、审核并向正确机构提交",
        ),
        t(
          "Track status and advise on next renewals or conditions",
          "ติดตามสถานะและแนะนำการต่ออายุหรือเงื่อนไขถัดไป",
          "跟进进度并提示后续续签或条件",
        ),
      ],
    },
    legal: {
      key: "legal",
      icon: "fa-balance-scale",
      image: "/images/services/WechatIMG2.jpg",
      title: t("Legal & compliance", "กฎหมายและการปฏิบัติตามกฎ", "法律与合规"),
      shortDescription: t(
        "Contracts, company compliance, and regulatory guidance so decisions are clear before you sign or file.",
        "สัญญา การปฏิบัติตามกฎของบริษัท และคำแนะนำด้านกฎระเบียบ เพื่อให้ตัดสินใจชัดเจนก่อนลงนามหรือยื่นเอกสาร",
        "合同、公司合规与法规指引，让您在签署或提交前清楚利弊。",
      ),
      overview: t(
        "Whether you are hiring, leasing, investing, or resolving a dispute, unclear contracts and missed filings create risk. We help you understand Thai legal requirements in plain language, prepare the right documents, and coordinate with licensed counsel when specialist representation is needed.",
        "ไม่ว่าจะเป็นการจ้างงาน เช่า ลงทุน หรือแก้ข้อพิพาท สัญญาที่ไม่ชัดและการยื่นเอกสารที่พลาดไปสร้างความเสี่ยง เราช่วยอธิบายข้อกำหนดทางกฎหมายไทยให้เข้าใจง่าย จัดเตรียมเอกสารที่ถูกต้อง และประสานทนายที่มีใบอนุญาตเมื่อต้องมีตัวแทนเฉพาะทาง",
        "无论是招聘、租赁、投资还是解决争议，合同不清或漏报都会带来风险。我们用通俗语言说明泰国法律要求，准备正确文件，并在需要时协调持牌律师。",
      ),
      whoFor: t(
        "Foreign founders, local companies with overseas partners, property buyers, and individuals needing contract or compliance support.",
        "ผู้ก่อตั้งต่างชาติ บริษัทไทยที่มีพันธมิตรต่างประเทศ ผู้ซื้ออสังหาริมทรัพย์ และบุคคลที่ต้องการความช่วยเหลือด้านสัญญาหรือการปฏิบัติตามกฎ",
        "外国创始人、有海外合作的本地公司、房产买家，以及需要合同或合规支持的个人。",
      ),
      offerings: [
        t(
          "Company registration support and corporate housekeeping",
          "สนับสนุนการจดทะเบียนบริษัทและการดูแลเอกสารองค์กร",
          "公司注册支持与企业文书维护",
        ),
        t(
          "Contract drafting and bilingual review before you sign",
          "ร่างสัญญาและตรวจทานสองภาษา ก่อนลงนาม",
          "签署前的合同起草与双语审阅",
        ),
        t(
          "Work-permit and BOI-related compliance coordination",
          "ประสานงานการปฏิบัติตามกฎด้านใบอนุญาตทำงานและ BOI",
          "工作许可与 BOI 相关合规协调",
        ),
        t(
          "Practical legal consultation for foreign-owned businesses",
          "คำปรึกษาด้านกฎหมายที่ใช้งานได้จริงสำหรับธุรกิจต่างชาติ",
          "外资企业实用法律咨询",
        ),
        t(
          "Dispute preparation and coordination with litigation counsel",
          "เตรียมข้อมูลข้อพิพาทและประสานทนายความด้านคดี",
          "争议材料准备并协调诉讼律师",
        ),
      ],
      process: [
        t(
          "Clarify goals, risks, and deadlines",
          "ทำความเข้าใจเป้าหมาย ความเสี่ยง และกำหนดเวลา",
          "明确目标、风险与时限",
        ),
        t(
          "Outline options and recommended next actions",
          "สรุปทางเลือกและการดำเนินการถัดไปที่แนะนำ",
          "梳理方案并给出建议行动",
        ),
        t(
          "Prepare documents or coordinate specialist counsel",
          "จัดเตรียมเอกสารหรือประสานทนายเฉพาะทาง",
          "准备文件或协调专业律师",
        ),
        t(
          "Support filing, negotiation, or follow-up until closed",
          "สนับสนุนการยื่น การเจรจา หรือติดตามจนจบงาน",
          "支持提交、谈判或跟进直至办结",
        ),
      ],
    },
    banking: {
      key: "banking",
      icon: "fa-university",
      image: "/images/services/WechatIMG3.jpg",
      title: t("Banking support", "บริการด้านการธนาคาร", "银行服务支持"),
      shortDescription: t(
        "Help opening accounts and navigating bank requirements that often trip up newcomers and foreign directors.",
        "ช่วยเปิดบัญชีและทำความเข้าใจข้อกำหนดของธนาคารที่มักทำให้ผู้มาใหม่และกรรมการต่างชาติติดขัด",
        "协助开户并应对常让新来者与外籍董事卡壳的银行要求。",
      ),
      overview: t(
        "Thai banks apply strict KYC rules. Missing address proof, visa pages, or company papers can stall an account for weeks. We prepare you for branch appointments, organize supporting documents, and help you communicate requirements for personal and company banking needs.",
        "ธนาคารไทยใช้กฎ KYC อย่างเข้มงวด หลักฐานที่อยู่ หน้าวีซ่า หรือเอกสารบริษัทที่ขาดอาจทำให้เปิดบัญชีล่าช้าหลายสัปดาห์ เราเตรียมคุณให้พร้อมก่อนไปสาขา จัดเอกสารสนับสนุน และช่วยสื่อสารข้อกำหนดสำหรับบัญชีส่วนบุคคลและบัญชีบริษัท",
        "泰国银行执行严格的 KYC。缺少住址证明、签证页或公司文件可能让开户拖延数周。我们帮您准备网点面签、整理材料，并沟通个人与对公账户要求。",
      ),
      whoFor: t(
        "New residents, foreign employees, company directors, and investors who need reliable Thai banking access.",
        "ผู้อยู่อาศัยใหม่ พนักงานต่างชาติ กรรมการบริษัท และนักลงทุนที่ต้องการเข้าถึงบริการธนาคารไทยอย่างมั่นคง",
        "新居民、外籍员工、公司董事，以及需要稳定泰国银行服务的投资者。",
      ),
      offerings: [
        t(
          "Personal and corporate account opening preparation",
          "เตรียมเปิดบัญชีส่วนบุคคลและบัญชีนิติบุคคล",
          "个人与对公账户开户准备",
        ),
        t(
          "Document packs aligned to common bank checklists",
          "ชุดเอกสารที่สอดคล้องกับรายการตรวจของธนาคารทั่วไป",
          "按常见银行清单整理材料包",
        ),
        t(
          "Guidance on remittances and supporting evidence",
          "คำแนะนำเรื่องการโอนเงินระหว่างประเทศและหลักฐานประกอบ",
          "跨境汇款及证明材料指引",
        ),
        t(
          "Support for credit products where eligibility allows",
          "สนับสนุนผลิตภัณฑ์สินเชื่อเมื่อคุณสมบัติอนุญาต",
          "在符合资格时协助信贷产品申请",
        ),
        t(
          "Introductions and appointment coordination with partner branches",
          "แนะนำและนัดหมายกับสาขาพันธมิตร",
          "协调合作网点预约与对接",
        ),
      ],
      process: [
        t(
          "Confirm bank eligibility for your visa or company type",
          "ยืนยันคุณสมบัติกับธนาคารตามประเภทวีซ่าหรือบริษัท",
          "确认签证或公司类型对应的银行资格",
        ),
        t(
          "Assemble identity, address, and financial documents",
          "รวบรวมเอกสารยืนยันตัวตน ที่อยู่ และการเงิน",
          "整理身份、住址与财务文件",
        ),
        t(
          "Book and prepare for the branch visit",
          "นัดหมายและเตรียมความพร้อมก่อนไปสาขา",
          "预约并准备网点办理",
        ),
        t(
          "Follow up on activation, cards, and online banking",
          "ติดตามการเปิดใช้งาน บัตร และธนาคารออนไลน์",
          "跟进激活、银行卡与网银",
        ),
      ],
    },
    property: {
      key: "property",
      icon: "fa-home",
      image: "/images/services/WechatIMG4.jpg",
      title: t("Property buy, sell & rent", "ซื้อ ขาย และเช่าอสังหาฯ", "房产买卖与租赁"),
      shortDescription: t(
        "Search, due diligence, and transaction support for homes and commercial space across Thailand.",
        "ค้นหา ตรวจสอบ และสนับสนุนการทำธุรกรรมสำหรับที่อยู่อาศัยและพื้นที่เชิงพาณิชย์ทั่วไทย",
        "覆盖泰国住宅与商业空间的寻源、尽调与交易支持。",
      ),
      overview: t(
        "Property decisions involve title checks, foreign-ownership limits, lease terms, and transfer costs. Mingtai helps you evaluate options, understand the paperwork, and move through reservation, contract, and handover with fewer surprises.",
        "การตัดสินใจด้านอสังหาฯ เกี่ยวข้องกับการตรวจโฉนด ข้อจำกัดการถือครองของชาวต่างชาติ เงื่อนไขเช่า และค่าใช้จ่ายโอน Mingtai ช่วยประเมินตัวเลือก ทำความเข้าใจเอกสาร และเดินหน้าตั้งแต่จอง สัญญา ถึงส่งมอบ โดยลดความประหลาดใจระหว่างทาง",
        "房产决策涉及产权核查、外资持有限制、租约条款与过户费用。Mingtai 协助评估选项、理解文件，并推进预订、签约到交房，减少中间意外。",
      ),
      whoFor: t(
        "Buyers, sellers, landlords, and tenants—especially foreigners navigating Thai ownership and lease rules.",
        "ผู้ซื้อ ผู้ขาย เจ้าของบ้าน และผู้เช่า โดยเฉพาะชาวต่างชาติที่ต้องเข้าใจกฎการถือครองและการเช่าในไทย",
        "买家、卖家、房东与租客——尤其是需要理解泰国持有与租赁规则的外国人。",
      ),
      offerings: [
        t(
          "Property search shortlists matched to budget and location",
          "คัดเลือกอสังหาฯ ให้ตรงงบและทำเล",
          "按预算与地段筛选房源短名单",
        ),
        t(
          "Purchase and lease contract review before commitment",
          "ตรวจทานสัญญาซื้อหรือเช่าก่อนตัดสินใจ",
          "承诺前审阅买卖/租赁合同",
        ),
        t(
          "Title deed checks and transfer coordination",
          "ตรวจสอบโฉนดและประสานการโอน",
          "地契核查与过户协调",
        ),
        t(
          "Rental agreement preparation for landlords and tenants",
          "จัดทำสัญญาเช่าสำหรับเจ้าของและผู้เช่า",
          "为房东与租客准备租赁协议",
        ),
        t(
          "Handover support and ongoing property coordination",
          "สนับสนุนการส่งมอบและประสานงานอสังหาฯ ต่อเนื่อง",
          "交房支持与后续物业协调",
        ),
      ],
      process: [
        t(
          "Define requirements, budget, and ownership structure",
          "กำหนดความต้องการ งบประมาณ และโครงสร้างการถือครอง",
          "明确需求、预算与持有结构",
        ),
        t(
          "Shortlist properties and schedule viewings",
          "คัดเลือกอสังหาฯ และนัดชม",
          "筛选房源并安排看房",
        ),
        t(
          "Review contracts and complete due diligence",
          "ตรวจสัญญาและทำ due diligence",
          "审阅合同并完成尽职调查",
        ),
        t(
          "Support transfer, registration, or lease start",
          "สนับสนุนการโอน จดทะเบียน หรือเริ่มต้นสัญญาเช่า",
          "支持过户、登记或租约起租",
        ),
      ],
    },
    business: {
      key: "business",
      icon: "fa-briefcase",
      image: "/images/services/WechatIMG5.jpg",
      title: t("Business setup", "การตั้งธุรกิจ", "企业设立"),
      shortDescription: t(
        "Company formation, licensing, and early compliance so you can operate with a clean foundation.",
        "จัดตั้งบริษัท ขอใบอนุญาต และการปฏิบัติตามกฎช่วงเริ่มต้น เพื่อให้เริ่มดำเนินงานบนฐานที่มั่นคง",
        "公司设立、许可与早期合规，让您以清晰基础开始运营。",
      ),
      overview: t(
        "Starting a company in Thailand means choosing the right structure, registering with DBD, setting up tax accounts, and planning visas for directors and staff. We coordinate the sequence so registration, banking readiness, and work authorization move together instead of in disconnected steps.",
        "การเริ่มบริษัทในไทยต้องเลือกโครงสร้างที่เหมาะสม จดทะเบียนกับกรมพัฒนาธุรกิจการค้า ตั้งบัญชีภาษี และวางแผนวีซ่าสำหรับกรรมการและพนักงาน เราจัดลำดับงานให้การจดทะเบียน ความพร้อมด้านธนาคาร และการอนุญาตทำงานเดินไปด้วยกัน ไม่แยกเป็นขั้นตอนที่ขาดการเชื่อมโยง",
        "在泰国创业需要选择合适结构、向商业发展部注册、开设税务账户，并为董事与员工规划签证。我们统筹节奏，让注册、银行准备与工作许可同步推进。",
      ),
      whoFor: t(
        "Foreign entrepreneurs, expanding overseas brands, and local founders who want a reliable setup partner.",
        "ผู้ประกอบการต่างชาติ แบรนด์ต่างประเทศที่ขยายตลาด และผู้ก่อตั้งไทยที่ต้องการพาร์ทเนอร์จัดตั้งที่เชื่อถือได้",
        "外国创业者、拓展海外品牌的企业，以及需要可靠设立伙伴的本地创始人。",
      ),
      offerings: [
        t(
          "Company structure advice and DBD registration support",
          "คำแนะนำโครงสร้างบริษัทและสนับสนุนจดทะเบียนกรมพัฒนาธุรกิจการค้า",
          "公司结构建议与商业发展部注册支持",
        ),
        t(
          "BOI pathway assessment where investment promotion applies",
          "ประเมินเส้นทาง BOI เมื่อเข้าข่ายส่งเสริมการลงทุน",
          "适用时评估 BOI 投资促进路径",
        ),
        t(
          "Tax ID, VAT, and accounting kickoff coordination",
          "ประสานเลขผู้เสียภาษี VAT และการเริ่มบัญชี",
          "税号、增值税与会计启动协调",
        ),
        t(
          "Director and staff visa / work-permit planning",
          "วางแผนวีซ่าและใบอนุญาตทำงานสำหรับกรรมการและพนักงาน",
          "董事与员工签证/工作许可规划",
        ),
        t(
          "License renewals and ongoing corporate filings",
          "ต่ออายุใบอนุญาตและยื่นเอกสารองค์กรต่อเนื่อง",
          "许可续期与持续企业申报",
        ),
      ],
      process: [
        t(
          "Confirm business model, ownership, and location needs",
          "ยืนยันโมเดลธุรกิจ โครงสร้างผู้ถือหุ้น และความต้องการด้านสถานที่",
          "确认商业模式、股权与场地需求",
        ),
        t(
          "Prepare articles, affidavits, and registration filings",
          "จัดทำข้อบังคับ หนังสือรับรอง และเอกสารจดทะเบียน",
          "准备章程、声明与注册文件",
        ),
        t(
          "Complete company registration and tax setup",
          "จดทะเบียนบริษัทและตั้งระบบภาษีให้เสร็จ",
          "完成公司注册与税务设立",
        ),
        t(
          "Align banking, visas, and first operating licenses",
          "จัดให้ธนาคาร วีซ่า และใบอนุญาตเริ่มต้นสอดคล้องกัน",
          "对齐银行、签证与首批经营许可",
        ),
      ],
    },
    car: {
      key: "car",
      icon: "fa-car",
      image: "/images/services/WechatIMG6.jpg",
      title: t("Vehicle & driving", "รถยนต์และการขับขี่", "车辆与驾驶"),
      shortDescription: t(
        "Purchase support, registration, insurance, and driving-license help for residents and newcomers.",
        "สนับสนุนการซื้อ จดทะเบียน ประกัน และใบขับขี่ สำหรับผู้อยู่อาศัยและผู้มาใหม่",
        "为居民与新来者提供购车、登记、保险与驾照协助。",
      ),
      overview: t(
        "Buying or transferring a car in Thailand involves inspections, blue-book updates, tax, and insurance choices that are easy to get wrong. We help you move from selection to registration with clear paperwork and practical guidance on licensing.",
        "การซื้อหรือโอนรถในไทยมีทั้งการตรวจสภาพ การอัปเดตเล่มทะเบียน ภาษี และทางเลือกประกันที่พลาดได้ง่าย เราช่วยตั้งแต่เลือกคัน จนถึงจดทะเบียน ด้วยเอกสารที่ชัดเจน และคำแนะนำเรื่องใบขับขี่ที่ใช้ได้จริง",
        "在泰国购车或过户涉及检测、车辆登记本更新、税费与保险选择，容易出错。我们协助从选车到登记，材料清晰，并提供实用驾照指引。",
      ),
      whoFor: t(
        "Expats settling in, companies provisioning staff vehicles, and anyone transferring ownership.",
        "ชาวต่างชาติที่ตั้งถิ่นฐาน บริษัทที่จัดหารถให้พนักงาน และผู้ที่ต้องการโอนกรรมสิทธิ์",
        "安居外籍人士、为员工配车的公司，以及需要过户的个人。",
      ),
      offerings: [
        t(
          "New and used vehicle purchase assistance",
          "ช่วยเหลือการซื้อรถใหม่และมือสอง",
          "新车与二手车购买协助",
        ),
        t(
          "Pre-purchase inspection coordination for used cars",
          "ประสานตรวจสภาพก่อนซื้อรถมือสอง",
          "协调二手车购前检测",
        ),
        t(
          "Registration, ownership transfer, and tax filings",
          "จดทะเบียน โอนกรรมสิทธิ์ และยื่นภาษี",
          "登记、过户与税费办理",
        ),
        t(
          "Driving license application guidance",
          "คำแนะนำการสมัครใบขับขี่",
          "驾照申请指引",
        ),
        t(
          "Insurance comparison and policy setup support",
          "เปรียบเทียบประกันและช่วยจัดทำกรมธรรม์",
          "保险比较与保单办理支持",
        ),
      ],
      process: [
        t(
          "Confirm budget, use case, and ownership name",
          "ยืนยันงบ ประเภทการใช้งาน และชื่อผู้ถือกรรมสิทธิ์",
          "确认预算、用途与登记名义",
        ),
        t(
          "Source or inspect the vehicle",
          "จัดหาหรือตรวจสภาพรถ",
          "寻源或检测车辆",
        ),
        t(
          "Prepare transfer and registration documents",
          "จัดเตรียมเอกสารโอนและจดทะเบียน",
          "准备过户与登记文件",
        ),
        t(
          "Complete registration, insurance, and license steps",
          "ดำเนินการจดทะเบียน ประกัน และใบขับขี่ให้ครบ",
          "完成登记、保险与驾照步骤",
        ),
      ],
    },
    paperwork: {
      key: "paperwork",
      icon: "fa-file-alt",
      image: "/images/services/WechatIMG7.jpg",
      title: t("Documents & certifications", "เอกสารและการรับรอง", "文件与认证"),
      shortDescription: t(
        "Translations, legalization, and government form support when accuracy and format matter.",
        "แปลเอกสาร การรับรอง และช่วยกรอกแบบฟอร์มราชการ เมื่อความถูกต้องและรูปแบบสำคัญ",
        "在准确性与格式关键重要时，提供翻译、认证与政府表格支持。",
      ),
      overview: t(
        "Thai agencies reject filings for missing stamps, wrong translations, or incomplete forms. We prepare document packages—translation, notarization, and legalization where required—so submissions meet the receiving office’s expectations.",
        "หน่วยงานไทยปฏิเสธการยื่นเมื่อขาดตราประทับ แปลผิด หรือแบบฟอร์มไม่ครบ เราจัดชุดเอกสาร—แปล รับรองเอกสาร และการรับรองเพิ่มเติมตามที่ต้องการ—ให้ตรงกับข้อกำหนดของหน่วยงานผู้รับ",
        "泰国机构常因缺章、错译或不完整表格拒收。我们按接收机构要求准备材料包——翻译、公证及必要认证。",
      ),
      whoFor: t(
        "Anyone submitting overseas documents in Thailand, or Thai documents for use abroad.",
        "ผู้ที่ต้องใช้เอกสารต่างประเทศในไทย หรือเอกสารไทยเพื่อใช้ต่างประเทศ",
        "需在泰国使用海外文件，或将泰国文件用于境外的个人与企业。",
      ),
      offerings: [
        t(
          "Certified document translation",
          "แปลเอกสารแบบรับรอง",
          "认证文件翻译",
        ),
        t(
          "Legalization and authentication pathways",
          "เส้นทางการรับรองและพิสูจน์เอกสาร",
          "认证与公证路径办理",
        ),
        t(
          "Immigration and civil paperwork packages",
          "ชุดเอกสารด้านตรวจคนเข้าเมืองและงานทะเบียนราษฎร์",
          "移民与民事文件材料包",
        ),
        t(
          "Government form completion and checklist review",
          "กรอกแบบฟอร์มราชการและตรวจรายการเอกสาร",
          "政府表格填写与清单复核",
        ),
        t(
          "Notary and certification coordination",
          "ประสานงานรับรองเอกสารและโนตารี",
          "公证与认证协调",
        ),
      ],
      process: [
        t(
          "Identify the destination office and exact requirements",
          "ระบุหน่วยงานปลายทางและข้อกำหนดที่แท้จริง",
          "确认接收机构与确切要求",
        ),
        t(
          "Collect source documents and translation needs",
          "รวบรวมเอกสารต้นทางและความต้องการแปล",
          "收集源文件与翻译需求",
        ),
        t(
          "Complete translation, stamps, and certifications",
          "ดำเนินการแปล ตราประทับ และการรับรอง",
          "完成翻译、盖章与认证",
        ),
        t(
          "Deliver a submission-ready package",
          "ส่งมอบชุดเอกสารพร้อมยื่น",
          "交付可直接提交的材料包",
        ),
      ],
    },
    digital: {
      key: "digital",
      icon: "fa-laptop",
      image: "/images/services/WechatIMG8.jpg",
      title: t("Digital presence", "การปรากฏตัวดิจิทัล", "数字形象"),
      shortDescription: t(
        "Websites, content, and campaigns that help Thai and regional audiences find and trust your business.",
        "เว็บไซต์ เนื้อหา และแคมเปญที่ช่วยให้ออดิเอนซ์ในไทยและภูมิภาคค้นหาและไว้วางใจธุรกิจของคุณ",
        "网站、内容与投放，帮助泰国及区域受众发现并信任您的业务。",
      ),
      overview: t(
        "A clear online presence supports sales, recruiting, and credibility with partners. We help you define the message, build or improve your website, and run practical digital campaigns—especially useful for companies serving bilingual markets in Thailand.",
        "การปรากฏตัวออนไลน์ที่ชัดเจนช่วยยอดขาย การสรรหา และความน่าเชื่อถือกับพาร์ทเนอร์ เราช่วยกำหนดข้อความ สร้างหรือปรับปรุงเว็บไซต์ และทำแคมเปญดิจิทัลที่ใช้งานได้จริง โดยเฉพาะธุรกิจที่ให้บริการตลาดสองภาษาในไทย",
        "清晰的线上形象有助于销售、招聘与合作信誉。我们协助明确信息、建设或优化网站，并开展务实数字营销——尤其适合服务泰国双语市场的企业。",
      ),
      whoFor: t(
        "Growing companies, professional firms, and founders who need a credible Thai-market digital footprint.",
        "บริษัทที่กำลังเติบโต สำนักงานวิชาชีพ และผู้ก่อตั้งที่ต้องการภาพลักษณ์ดิจิทัลที่น่าเชื่อถือในตลาดไทย",
        "成长型企业、专业服务机构，以及需要可信泰国市场数字形象的创始人。",
      ),
      offerings: [
        t(
          "Website design and development",
          "ออกแบบและพัฒนาเว็บไซต์",
          "网站设计与开发",
        ),
        t(
          "Social content planning for key platforms",
          "วางแผนคอนเทนต์โซเชียลบนแพลตฟอร์มหลัก",
          "主流平台社交内容规划",
        ),
        t(
          "Search visibility improvements (SEO fundamentals)",
          "ปรับปรุงการค้นหา (พื้นฐาน SEO)",
          "搜索可见性优化（SEO 基础）",
        ),
        t(
          "Bilingual content creation and page updates",
          "สร้างคอนเทนต์สองภาษาและอัปเดตหน้าเว็บ",
          "双语内容创作与页面更新",
        ),
        t(
          "Paid campaign setup and performance review",
          "ตั้งค่าแคมเปญโฆษณาและทบทวนผลลัพธ์",
          "付费投放搭建与效果复盘",
        ),
      ],
      process: [
        t(
          "Define audience, offer, and success metrics",
          "กำหนดกลุ่มเป้าหมาย ข้อเสนอ และตัวชี้วัดความสำเร็จ",
          "明确受众、产品主张与成功指标",
        ),
        t(
          "Audit current assets and recommend priorities",
          "ตรวจทรัพย์สินดิจิทัลปัจจุบันและแนะนำลำดับความสำคัญ",
          "盘点现有资产并给出优先级建议",
        ),
        t(
          "Build pages, content, or campaign setups",
          "สร้างหน้าเว็บ คอนเทนต์ หรือตั้งค่าแคมเปญ",
          "搭建页面、内容或投放",
        ),
        t(
          "Launch, measure, and refine with clear reporting",
          "เปิดใช้ วัดผล และปรับแก้พร้อมรายงานที่ชัดเจน",
          "上线、衡量并以清晰报告持续优化",
        ),
      ],
    },
  },
};

export function getService(key: ServiceKey) {
  return servicesContent.items[key];
}
