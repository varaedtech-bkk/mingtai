import { useEffect } from "react";
import { useLanguage } from "./language-context";
import { ServiceKey } from "./types";
import { getService } from "./services-content";
import { Button } from "@/components/ui/button";
import { scrollToSection } from "@/lib/scroll";

interface ServiceDetailsProps {
  serviceKey: ServiceKey;
  onClose: () => void;
}

export function ServiceDetails({ serviceKey, onClose }: ServiceDetailsProps) {
  const { t } = useLanguage();
  const service = getService(serviceKey);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const goToContact = () => {
    onClose();
    window.setTimeout(() => scrollToSection("contact"), 50);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-[hsla(210,46%,9%,0.72)] backdrop-blur-[2px]"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`service-title-${serviceKey}`}
    >
      <div className="flex h-full items-stretch justify-center sm:items-center sm:px-4 sm:py-6 md:py-10">
        <div className="relative flex h-[100dvh] w-full max-w-5xl flex-col overflow-hidden bg-white shadow-2xl sm:h-auto sm:max-h-[92dvh] sm:rounded-lg lg:flex-row">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-[max(0.75rem,env(safe-area-inset-top))] z-20 inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/95 text-mingtai-dark shadow-md hover:bg-white"
            aria-label={t("Close", "ปิด", "关闭")}
          >
            <i className="fas fa-times text-lg" aria-hidden="true" />
          </button>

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
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-mingtai-gold">
                  {t("Service", "บริการ", "服务")}
                </p>
                <h2
                  id={`service-title-${serviceKey}`}
                  className="mt-2 font-display text-3xl md:text-4xl text-white leading-tight"
                >
                  {t(service.title.en, service.title.th, service.title.zh)}
                </h2>
              </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-7 lg:w-[54%] lg:p-10">
              <p className="text-base md:text-lg leading-relaxed text-[hsl(210,20%,28%)]">
                {t(
                  service.overview.en,
                  service.overview.th,
                  service.overview.zh,
                )}
              </p>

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
                    <li key={index} className="flex gap-3 text-[hsl(210,20%,28%)]">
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
                  className="w-full bg-gradient-to-r from-mingtai-blue to-[hsl(210,85%,42%)] hover:from-[hsl(213,72%,28%)] hover:to-[hsl(210,85%,38%)] text-white rounded-md px-6 py-6 font-semibold shadow-blue sm:w-auto"
                  onClick={goToContact}
                >
                  {t(
                    "Ask about this service",
                    "สอบถามบริการนี้",
                    "咨询此项服务",
                  )}
                </Button>
                <Button
                  variant="outline"
                  className="w-full rounded-md px-6 py-6 border-mingtai-blue/30 text-mingtai-blue sm:w-auto"
                  onClick={onClose}
                >
                  {t("Back to services", "กลับไปบริการ", "返回服务列表")}
                </Button>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
}
