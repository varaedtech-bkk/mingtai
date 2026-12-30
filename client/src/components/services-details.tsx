import { useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useLanguage } from "./language-context";
import { ServiceKey } from "./types";
import { getService } from "./services-content";
import { Button } from "@/components/ui/button";
import { scrollToSection } from "@/lib/scroll";

interface ServiceDetailsProps {
  serviceKey: ServiceKey;
  onClose: () => void;
  onEnquire: () => void;
  returnFocus: HTMLButtonElement | null;
}

export function ServiceDetails({
  serviceKey,
  onClose,
  onEnquire,
  returnFocus,
}: ServiceDetailsProps) {
  const { t } = useLanguage();
  const service = getService(serviceKey);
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
          <Dialog.Close asChild>
            <button
              type="button"
              className="landing-dialog-close"
              aria-label={t("Close", "ปิด", "关闭")}
            >
              <X size={22} aria-hidden="true" />
            </button>
          </Dialog.Close>
          <div className="relative h-56 shrink-0 sm:h-64 lg:h-auto lg:w-[46%]">
            <img
              src={service.image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[hsla(213,72%,18%,0.9)] via-[hsla(210,70%,28%,0.35)] to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-md bg-gradient-to-br from-mingtai-gold to-[hsl(42,100%,62%)] text-[hsl(213,58%,12%)] shadow-gold">
                <i
                  className={`fas ${service.icon} text-lg`}
                  aria-hidden="true"
                />
              </div>
              <Dialog.Title className="mt-2 font-display text-3xl md:text-4xl text-white leading-tight">
                {t(service.title.en, service.title.th, service.title.zh)}
              </Dialog.Title>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-7 lg:w-[54%] lg:p-10">
            <Dialog.Description className="text-base md:text-lg leading-relaxed text-[hsl(210,20%,28%)]">
              {t(service.overview.en, service.overview.th, service.overview.zh)}
            </Dialog.Description>

            <div className="mt-8 border-t border-[hsl(210,20%,90%)] pt-6">
              <h3 className="font-semibold text-mingtai-blue">
                {t("Who this helps", "เหมาะกับใคร", "适合谁")}
              </h3>
              <p className="mt-2 text-[hsl(210,15%,40%)] leading-relaxed">
                {t(service.whoFor.en, service.whoFor.th, service.whoFor.zh)}
              </p>
            </div>

            <div className="mt-8">
              <h3 className="font-semibold text-mingtai-blue">
                {t("What we handle", "สิ่งที่เราดูแล", "我们负责的事项")}
              </h3>
              <ul className="mt-4 space-y-3">
                {service.offerings.map((item, index) => (
                  <li
                    key={index}
                    className="flex gap-3 text-[hsl(210,20%,28%)]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-mingtai-gold"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">
                      {t(item.en, item.th, item.zh)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h3 className="font-semibold text-mingtai-blue">
                {t("How it works", "ขั้นตอนการทำงาน", "办理流程")}
              </h3>
              <ol className="mt-4 space-y-4">
                {service.process.map((step, index) => (
                  <li key={index} className="flex gap-4">
                    <span className="font-display text-2xl leading-none text-mingtai-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="pt-1 leading-relaxed text-[hsl(210,20%,28%)]">
                      {t(step.en, step.th, step.zh)}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-10 flex flex-col gap-3 border-t border-[hsl(210,20%,90%)] pt-6 sm:flex-row">
              <Button
                className="landing-button landing-button-primary w-full sm:w-auto"
                onClick={goToContact}
              >
                {t("Ask about this service", "สอบถามบริการนี้", "咨询此项服务")}
              </Button>
              <Button
                variant="outline"
                className="landing-button landing-button-outline w-full sm:w-auto"
                onClick={onClose}
              >
                {t("Back to services", "กลับไปบริการ", "返回服务列表")}
              </Button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
