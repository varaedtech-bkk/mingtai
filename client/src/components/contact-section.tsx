import { useEffect, useState } from "react";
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
import type { ServiceKey } from "./types";
import { SERVICE_ORDER, servicesContent } from "./services-content";

const emptyForm: InsertContactSubmission = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

export function ContactSection({
  enquiry,
}: {
  enquiry?: { service: ServiceKey };
}) {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState<InsertContactSubmission>(emptyForm);

  useEffect(() => {
    if (enquiry)
      setFormData((current) => ({ ...current, service: enquiry.service }));
  }, [enquiry]);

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
      className="landing-contact landing-section"
      aria-labelledby="contact-title"
    >
      <div className="landing-container landing-contact-grid">
        <div className="landing-contact-intro">
          <h2 id="contact-title" tabIndex={-1} className="landing-heading">
            {t("Request a consultation", "ขอคำปรึกษา", "预约咨询")}
          </h2>
          <p>
            {t(
              "Tell us what you need in Thailand. We’ll get back to you to discuss the next step.",
              "บอกเราว่าคุณต้องการความช่วยเหลือเรื่องใดในประเทศไทย เราจะติดต่อกลับเพื่อพูดคุยถึงขั้นตอนถัดไป",
              "请告诉我们您在泰国需要什么帮助，我们会联系您讨论下一步。",
            )}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="landing-contact-form"
          noValidate
        >
          <div className="landing-form-pair">
            <div>
              <Label htmlFor="firstName">
                {t("First name *", "ชื่อ *", "名字 *")}
              </Label>
              <Input
                id="firstName"
                autoComplete="given-name"
                type="text"
                value={formData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="lastName">
                {t("Last name *", "นามสกุล *", "姓氏 *")}
              </Label>
              <Input
                id="lastName"
                autoComplete="family-name"
                type="text"
                value={formData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="landing-form-pair">
            <div>
              <Label htmlFor="email">{t("Email *", "อีเมล *", "邮箱 *")}</Label>
              <Input
                id="email"
                autoComplete="email"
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
                autoComplete="tel"
                type="tel"
                value={formData.phone ?? ""}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="+66 ..."
                required
              />
            </div>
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
                  placeholder={t("Select a service", "เลือกบริการ", "选择服务")}
                />
              </SelectTrigger>
              <SelectContent>
                {SERVICE_ORDER.map((key) => {
                  const { title } = servicesContent.items[key];
                  return (
                    <SelectItem key={key} value={key}>
                      {t(title.en, title.th, title.zh)}
                    </SelectItem>
                  );
                })}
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
            className="landing-button landing-button-primary w-full"
          >
            {contactMutation.isPending
              ? t("Sending...", "กำลังส่ง...", "发送中...")
              : t("Send message", "ส่งข้อความ", "发送消息")}
          </Button>
        </form>

        <div className="landing-contact-details">
          <div>
            <h3 className="landing-contact-label">
              {t("Office", "สำนักงาน", "办公地址")}
            </h3>
            <p className="landing-contact-text whitespace-pre-line leading-relaxed">
              {t(
                "5th Floor, Forum Tower\n184 Ratchadaphisek Rd, Huai Khwang\nBangkok 10310, Thailand",
                "ชั้น 5 อาคารฟอรั่ม ทาวเวอร์\n184 ถนนรัชดาภิเษก แขวงห้วยขวาง\nเขตห้วยขวาง กรุงเทพฯ 10310",
                "泰国曼谷怀抗区\n拉差达披色路184号论坛大厦5楼 10310",
              )}
            </p>
          </div>

          <div>
            <h3 className="landing-contact-label">
              {t("Phone", "โทรศัพท์", "电话")}
            </h3>
            <div className="space-y-1 landing-contact-text">
              <a href="tel:+6622455634" className="block hover:text-white">
                +66 (0) 2-245-5634
              </a>
              <a href="tel:+66880907555" className="block hover:text-white">
                +66 (0) 88-090-7555
              </a>
              <a href="tel:+66619516180" className="block hover:text-white">
                +66 (0) 61-951-6180
              </a>
            </div>
          </div>

          <div>
            <h3 className="landing-contact-label">
              {t("Email", "อีเมล", "邮箱")}
            </h3>
            <a
              href="mailto:info@mingtai.org"
              className="landing-contact-text hover:text-white"
            >
              info@mingtai.org
            </a>
          </div>

          <div>
            <h3 className="landing-contact-label">
              {t("Hours", "เวลาทำการ", "营业时间")}
            </h3>
            <p className="landing-contact-text whitespace-pre-line leading-relaxed">
              {t(
                "Mon–Fri: 9:00 AM – 6:00 PM\nSat: 9:00 AM – 1:00 PM\nSun: Closed",
                "จันทร์–ศุกร์: 9:00–18:00\nเสาร์: 9:00–13:00\nอาทิตย์: ปิด",
                "周一至周五：9:00–18:00\n周六：9:00–13:00\n周日：休息",
              )}
            </p>
          </div>

          <SocialLinks inverse />
        </div>
      </div>
    </section>
  );
}
