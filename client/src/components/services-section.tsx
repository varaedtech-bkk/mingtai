import { useRef, useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CarFront,
  FileBadge,
  Files,
  Globe,
  House,
  Landmark,
  Scale,
} from "lucide-react";
import { useLanguage } from "./language-context";
import { ServiceDetails } from "./services-details";
import type { ServiceKey } from "./types";
import { SERVICE_ORDER, servicesContent } from "./services-content";

const icons = {
  visa: FileBadge,
  legal: Scale,
  banking: Landmark,
  property: House,
  business: BriefcaseBusiness,
  car: CarFront,
  paperwork: Files,
  digital: Globe,
};

export function ServicesSection({
  onEnquire,
}: {
  onEnquire: (service: ServiceKey) => void;
}) {
  const [selectedService, setSelectedService] = useState<ServiceKey | null>(
    null,
  );
  const trigger = useRef<HTMLButtonElement | null>(null);
  const { t } = useLanguage();

  return (
    <section
      id="services"
      className="landing-services landing-section"
      aria-labelledby="services-title"
    >
      <div className="landing-container">
        <div className="landing-section-intro">
          <h2 id="services-title" className="landing-heading">
            {t(
              "Services in Thailand",
              "บริการของเราในประเทศไทย",
              "泰国本地服务",
            )}
          </h2>
          <p>
            {t(
              "Explore the service you need for living, working or doing business in Thailand.",
              "เลือกบริการที่เหมาะกับการอยู่อาศัย ทำงาน หรือดำเนินธุรกิจในประเทศไทย",
              "无论是在泰国生活、工作还是经商，都可以找到所需的服务。",
            )}
          </p>
        </div>

        <div className="landing-service-grid">
          {SERVICE_ORDER.map((key) => {
            const service = servicesContent.items[key];
            const Icon = icons[key];
            const title = t(
              service.title.en,
              service.title.th,
              service.title.zh,
            );
            return (
              <article key={key} className="landing-service-card">
                <span className="landing-service-icon">
                  <Icon size={23} strokeWidth={1.65} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>
                  {t(
                    service.shortDescription.en,
                    service.shortDescription.th,
                    service.shortDescription.zh,
                  )}
                </p>
                <button
                  type="button"
                  className="landing-service-link"
                  aria-label={t(
                    `View details for ${title}`,
                    `ดูรายละเอียด ${title}`,
                    `查看${title}详情`,
                  )}
                  onClick={(event) => {
                    trigger.current = event.currentTarget;
                    setSelectedService(key);
                  }}
                >
                  {t(
                    servicesContent.learnMore.en,
                    servicesContent.learnMore.th,
                    servicesContent.learnMore.zh,
                  )}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {selectedService && (
        <ServiceDetails
          serviceKey={selectedService}
          icon={icons[selectedService]}
          onClose={() => setSelectedService(null)}
          onEnquire={() => onEnquire(selectedService)}
          returnFocus={trigger.current}
        />
      )}
    </section>
  );
}
