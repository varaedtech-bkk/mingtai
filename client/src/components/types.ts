export type Translation = {
  en: string;
  th: string;
  zh: string;
};

export type ServiceKey =
  | "visa"
  | "legal"
  | "banking"
  | "property"
  | "business"
  | "car"
  | "paperwork"
  | "digital";

export type ServiceItem = {
  key: ServiceKey;
  icon: string;
  image: string;
  title: Translation;
  shortDescription: Translation;
  overview: Translation;
  whoFor: Translation;
  offerings: Translation[];
  process: Translation[];
};

export type ServicesContent = {
  sectionTitle: Translation;
  sectionDescription: Translation;
  learnMore: Translation;
  items: Record<ServiceKey, ServiceItem>;
};
