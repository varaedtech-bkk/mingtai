import { useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Check, X, type LucideIcon } from "lucide-react";
import { useLanguage } from "./language-context";
import type { ServiceKey } from "./types";
import { getService } from "./services-content";
import { scrollToSection } from "@/lib/scroll";

interface ServiceDetailsProps {
  serviceKey: ServiceKey;
  icon: LucideIcon;
  onClose: () => void;
  onEnquire: () => void;
  returnFocus: HTMLButtonElement | null;
}

export function ServiceDetails({
  serviceKey,
  icon: Icon,
  onClose,
  onEnquire,
  returnFocus,
}: ServiceDetailsProps) {
  const { t } = useLanguage();
  const service = getService(serviceKey);
  const title = useRef<HTMLHeadingElement>(null);
  const enquiring = useRef(false);

  function goToContact() {
    enquiring.current = true;
    onEnquire();
    onClose();
  }

  return (
    <Dialog.Root
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="landing-dialog-overlay" />
        <Dialog.Content
          className="landing-dialog"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            title.current?.focus({ preventScroll: true });
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            if (enquiring.current) {
              document
                .getElementById("contact-title")
                ?.focus({ preventScroll: true });
              scrollToSection("contact");
            } else {
              returnFocus?.focus({ preventScroll: true });
            }
          }}
        >
          <header className="landing-dialog-header">
            <span className="landing-dialog-icon">
              <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <Dialog.Title
              ref={title}
              tabIndex={-1}
              className="landing-dialog-title"
            >
              {t(service.title.en, service.title.th, service.title.zh)}
            </Dialog.Title>
            <img
              className="landing-dialog-thumbnail"
              src={service.image}
              alt=""
              width="96"
              height="60"
              loading="lazy"
            />
            <Dialog.Close asChild>
              <button
                type="button"
                className="landing-dialog-close"
                aria-label={t("Close", "ปิด", "关闭")}
              >
                <X size={21} aria-hidden="true" />
              </button>
            </Dialog.Close>
          </header>

          <div
            className="landing-dialog-body"
            role="region"
            aria-label={t("Service details", "รายละเอียดบริการ", "服务详情")}
            tabIndex={0}
          >
            <Dialog.Description className="landing-dialog-overview">
              {t(service.overview.en, service.overview.th, service.overview.zh)}
            </Dialog.Description>

            <section className="landing-dialog-audience">
              <h3>{t("Who this helps", "เหมาะกับใคร", "适合谁")}</h3>
              <p>
                {t(service.whoFor.en, service.whoFor.th, service.whoFor.zh)}
              </p>
            </section>

            <div className="landing-dialog-detail-grid">
              <section>
                <h3>
                  {t("What we handle", "สิ่งที่เราดูแล", "我们负责的事项")}
                </h3>
                <ul className="landing-dialog-offerings">
                  {service.offerings.map((item) => (
                    <li key={item.en}>
                      <Check size={16} aria-hidden="true" />
                      <span>{t(item.en, item.th, item.zh)}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3>{t("How it works", "ขั้นตอนการทำงาน", "办理流程")}</h3>
                <ol className="landing-dialog-steps">
                  {service.process.map((step) => (
                    <li key={step.en}>{t(step.en, step.th, step.zh)}</li>
                  ))}
                </ol>
              </section>
            </div>
          </div>

          <footer className="landing-dialog-footer">
            <Dialog.Close asChild>
              <button
                type="button"
                className="landing-button landing-button-outline landing-dialog-back"
              >
                {t("Back to services", "กลับไปบริการ", "返回服务列表")}
              </button>
            </Dialog.Close>
            <button
              type="button"
              className="landing-button landing-button-primary"
              onClick={goToContact}
            >
              {t("Ask about this service", "สอบถามบริการนี้", "咨询此项服务")}
              <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
