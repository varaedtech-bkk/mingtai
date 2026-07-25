import { useState } from "react";
import { useLanguage } from "./language-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { InsertContactSubmission } from "@shared/schema";
import SocialLinks from "@/components/ui/social-links";

const SERVICES = [
  { value: "visa", labelEn: "Visa Service", labelTh: "บริการวีซ่า", labelZh: "签证服务" },
  { value: "legal", labelEn: "Legal & Regulation", labelTh: "กฎหมายและข้อบังคับ", labelZh: "法律法规" },
  { value: "banking", labelEn: "Banking Service", labelTh: "บริการการธนาคาร", labelZh: "银行服务" },
  { value: "property", labelEn: "Property Sale/Rent", labelTh: "ขาย/เช่าอสังหาริมทรัพย์", labelZh: "房产买卖/租赁" },
  { value: "business", labelEn: "Business Setup", labelTh: "การตั้งธุรกิจ", labelZh: "企业设立" },
  { value: "car", labelEn: "Car Service", labelTh: "บริการรถยนต์", labelZh: "汽车服务" },
  { value: "paperwork", labelEn: "Paperwork Assistance", labelTh: "ความช่วยเหลือด้านเอกสาร", labelZh: "文档协助" },
  { value: "digital", labelEn: "Digital Media", labelTh: "สื่อดิจิทัล", labelZh: "数字媒体" },
] as const;

const emptyForm: InsertContactSubmission = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

export function ContactSection() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState<InsertContactSubmission>(emptyForm);

  const handleInputChange = (
    field: keyof InsertContactSubmission,
    value: string,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContactSubmission) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: t("Message sent", "ส่งข้อความแล้ว", "消息已发送"),
        description: t(
          "Thank you. We will contact you soon.",
          "ขอบคุณ เราจะติดต่อกลับโดยเร็ว",
          "感谢您。我们会尽快与您联系。",
        ),
      });
      setFormData(emptyForm);
    },
    onError: (error) => {
      toast({
        title: t("Could not send message", "ส่งข้อความไม่สำเร็จ", "发送失败"),
        description:
          error.message ||
          t(
            "Something went wrong. Please try again.",
            "เกิดข้อผิดพลาด กรุณาลองอีกครั้ง",
            "出了些问题，请再试一次。",
          ),
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.service?.trim()) {
      toast({
        title: t("Service required", "ต้องเลือกบริการ", "请选择服务"),
        description: t(
          "Please select the service you need.",
          "กรุณาเลือกบริการที่ต้องการ",
          "请选择您需要的服务。",
        ),
        variant: "destructive",
      });
      return;
    }
    if (!formData.message?.trim()) {
      toast({
        title: t("Message required", "ต้องกรอกข้อความ", "请填写留言"),
        description: t(
          "Please tell us a bit about your needs.",
          "กรุณาบอกความต้องการของคุณสั้นๆ",
          "请简要说明您的需求。",
        ),
        variant: "destructive",
      });
      return;
    }
    contactMutation.mutate(formData);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[linear-gradient(160deg,hsl(0,0%,100%)_0%,hsl(208,70%,97%)_45%,hsl(42,80%,96%)_100%)] py-16 sm:py-20 md:py-28"
    >
      <div className="pointer-events-none absolute right-0 top-10 h-56 w-56 rounded-full bg-[hsla(42,95%,55%,0.2)] blur-3xl" />
      <div className="container relative z-10 mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 max-w-2xl sm:mb-14">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[hsl(42,85%,38%)]">
              {t("Contact", "ติดต่อ", "联系")}
            </p>
            <h2 className="font-display text-3xl text-mingtai-blue sm:text-4xl md:text-5xl">
              {t("Get a consultation", "รับคำปรึกษา", "获取咨询")}
            </h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-mingtai-gold to-[hsl(200,85%,55%)]" />
            <p className="mt-5 text-base text-[hsl(213,25%,38%)] sm:text-lg">
              {t(
                "Tell us what you need in Thailand—our team will follow up with clear next steps.",
                "บอกเราว่าคุณต้องการอะไรในประเทศไทย ทีมงานจะติดต่อกลับพร้อมขั้นตอนถัดไปที่ชัดเจน",
                "告诉我们您在泰国的需求——团队会跟进并给出清晰的下一步。",
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-xl border border-[hsla(213,50%,40%,0.12)] bg-white/95 p-4 shadow-blue sm:p-6 md:p-8"
              noValidate
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="firstName">
                    {t("First name *", "ชื่อ *", "名字 *")}
                  </Label>
                <Input
                    id="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={(e) =>
                      handleInputChange("firstName", e.target.value)
                    }
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">
                    {t("Last name *", "นามสกุล *", "姓氏 *")}
                  </Label>
                  <Input
                    id="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={(e) =>
                      handleInputChange("lastName", e.target.value)
                    }
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email">
                  {t("Email *", "อีเมล *", "邮箱 *")}
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                />
              </div>

              <div>
                <Label htmlFor="phone">
                  {t("Phone *", "โทรศัพท์ *", "电话 *")}
                </Label>
                  <Input
                  id="phone"
                  type="tel"
                  value={formData.phone ?? ""}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  placeholder="+66 ..."
                  required
                />
              </div>

              <div>
                <Label htmlFor="service">
                  {t("Service needed *", "บริการที่ต้องการ *", "所需服务 *")}
                </Label>
                <Select
                  value={formData.service ?? undefined}
                  onValueChange={(value) => handleInputChange("service", value)}
                >
                  <SelectTrigger id="service">
                    <SelectValue
                      placeholder={t(
                        "Select a service",
                        "เลือกบริการ",
                        "选择服务",
                      )}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {SERVICES.map((service) => (
                      <SelectItem key={service.value} value={service.value}>
                        {t(service.labelEn, service.labelTh, service.labelZh)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="message">
                  {t("Message *", "ข้อความ *", "留言 *")}
                </Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  placeholder={t(
                    "Tell us about your requirements...",
                    "บอกเราเกี่ยวกับความต้องการของคุณ...",
                    "请告诉我们您的需求...",
                  )}
                  rows={4}
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={contactMutation.isPending}
                className="w-full bg-gradient-to-r from-mingtai-blue to-[hsl(210,85%,42%)] hover:from-[hsl(213,72%,28%)] hover:to-[hsl(210,85%,38%)] text-white py-6 rounded-md font-semibold text-base shadow-blue"
              >
                {contactMutation.isPending
                  ? t("Sending...", "กำลังส่ง...", "发送中...")
                  : t("Send message", "ส่งข้อความ", "发送消息")}
              </Button>
            </form>

            <div className="space-y-8 rounded-xl border border-[hsla(213,50%,40%,0.12)] bg-white/80 p-5 sm:p-6 md:p-8 lg:bg-[hsla(213,72%,32%,0.04)]">
              <div>
                <h3 className="font-semibold text-mingtai-blue mb-2">
                  {t("Office", "สำนักงาน", "办公地址")}
                </h3>
                <p className="text-[hsl(213,25%,38%)] whitespace-pre-line leading-relaxed">
                  {t(
                    "5th Floor, Forum Tower\n184 Ratchadaphisek Rd, Huai Khwang\nBangkok 10310, Thailand",
                    "ชั้น 5 อาคารฟอรั่ม ทาวเวอร์\n184 ถนนรัชดาภิเษก แขวงห้วยขวาง\nเขตห้วยขวาง กรุงเทพฯ 10310",
                    "泰国曼谷怀抗区\n拉差达披色路184号论坛大厦5楼 10310",
                  )}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-mingtai-blue mb-2">
                  {t("Phone", "โทรศัพท์", "电话")}
                </h3>
                <div className="space-y-1 text-[hsl(213,25%,38%)]">
                  <a href="tel:+6622455634" className="block hover:text-mingtai-blue">
                    +66 (0) 2-245-5634
                  </a>
                  <a href="tel:+66880907555" className="block hover:text-mingtai-blue">
                    +66 (0) 88-090-7555
                  </a>
                  <a href="tel:+66619516180" className="block hover:text-mingtai-blue">
                    +66 (0) 61-951-6180
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-mingtai-blue mb-2">
                  {t("Email", "อีเมล", "邮箱")}
                </h3>
                <a
                  href="mailto:info@mingtai.org"
                  className="text-[hsl(213,25%,38%)] hover:text-mingtai-blue"
                >
                  info@mingtai.org
                </a>
              </div>

              <div>
                <h3 className="font-semibold text-mingtai-blue mb-2">
                  {t("Hours", "เวลาทำการ", "营业时间")}
                </h3>
                <p className="text-[hsl(213,25%,38%)] whitespace-pre-line leading-relaxed">
                  {t(
                    "Mon–Fri: 9:00 AM – 6:00 PM\nSat: 9:00 AM – 1:00 PM\nSun: Closed",
                    "จันทร์–ศุกร์: 9:00–18:00\nเสาร์: 9:00–13:00\nอาทิตย์: ปิด",
                    "周一至周五：9:00–18:00\n周六：9:00–13:00\n周日：休息",
                  )}
                </p>
              </div>

              <SocialLinks />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
