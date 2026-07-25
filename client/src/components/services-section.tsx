import { useState } from "react";
import { useLanguage } from "./language-context";
import { ServiceDetails } from "./services-details";
import { ServiceKey } from "./types";
import { SERVICE_ORDER, servicesContent } from "./services-content";

export function ServicesSection() {
  const [selectedService, setSelectedService] = useState<ServiceKey | null>(
    null,
  );
  const { t } = useLanguage();

  return (
    <section id="services" className="relative overflow-hidden py-16 sm:py-20 md:py-28">
      <div className="absolute inset-0 bg-mingtai-services" />
      <div
        className="pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay"
        style={{
          backgroundImage: "url(/images/bg/bg.jpeg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden="true"
      />

      <div className="container relative z-10 mx-auto px-4">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-mingtai-gold">
            {t("What we do", "สิ่งที่เราทำ", "我们的服务")}
          </p>
          <h2 className="font-display text-3xl text-white sm:text-4xl md:text-5xl">
            {t(
              servicesContent.sectionTitle.en,
              servicesContent.sectionTitle.th,
              servicesContent.sectionTitle.zh,
            )}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/90 sm:text-lg">
            {t(
              servicesContent.sectionDescription.en,
              servicesContent.sectionDescription.th,
              servicesContent.sectionDescription.zh,
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_ORDER.map((key) => {
            const service = servicesContent.items[key];
            return (
              <div
                key={key}
                className="group rounded-xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-mingtai-gold/70 hover:bg-white/18 hover:shadow-[0_16px_40px_hsla(213,70%,10%,0.35)] sm:p-6"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-mingtai-gold to-[hsl(42,100%,62%)] text-[hsl(213,58%,12%)] shadow-gold">
                  <i
                    className={`fas ${service.icon} text-lg`}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {t(service.title.en, service.title.th, service.title.zh)}
                </h3>
                <p className="text-white/80 text-sm leading-relaxed mb-5">
                  {t(
                    service.shortDescription.en,
                    service.shortDescription.th,
                    service.shortDescription.zh,
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedService(key)}
                  className="text-mingtai-gold font-semibold text-sm inline-flex items-center gap-2 group-hover:text-[hsl(42,100%,72%)] transition-colors"
                >
                  {t(
                    servicesContent.learnMore.en,
                    servicesContent.learnMore.th,
                    servicesContent.learnMore.zh,
                  )}
                  <i className="fas fa-arrow-right text-xs" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {selectedService && (
        <ServiceDetails
          serviceKey={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </section>
  );
}
