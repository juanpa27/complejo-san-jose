// Tipos para el contenido del sitio
export interface SiteConfig {
  site: SiteInfo;
  hours: Hours;
  booking: BookingConfig;
  whatsappMessages: WhatsAppMessages;
  poolPrices: PoolPrices;
  benefits: string[];
  services: Service[];
  promos: Promo[];
  faq: FAQ[];
  seo: SEOMetadata;
  content: ContentSections;
}

export interface SiteInfo {
  name: string;
  url: string;
  city: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  email: string;
  mapsUrl: string;
  mapsEmbedUrl: string;
  address: string;
  geo: {
    latitude: string;
    longitude: string;
  };
  social: {
    facebook?: string;
    instagram?: string;
  };
}

export interface Hours {
  weekdays: Schedule;
  weekend: Schedule;
  special?: string;
}

export interface Schedule {
  label: string;
  time: string;
}

export type BookingSlug = "futbol" | "padel";

export interface BookingService {
  label: string;
  /** Características que muestra la tarjeta de la sección Turnos */
  highlights: string[];
  /** Foto de la tarjeta de Turnos; si falta se usa cardImage del servicio */
  photo?: string;
  /** Solo si el servicio atiende otro número; si falta se usa site.whatsapp */
  whatsapp?: string;
  courts: string[];
  slots: Record<"weekday" | "weekend", { from: string; to: string }>;
  players: { min: number; max: number; default: number };
}

export interface BookingConfig {
  daysAhead: number;
  timeZone: string;
  services: Record<BookingSlug, BookingService>;
  section: ServicesContent & { cardCta: string };
  texts: Record<
    | "title"
    | "cardButton"
    | "step"
    | "back"
    | "close"
    | "next"
    | "today"
    | "busy"
    | "noSlots"
    | "stepService"
    | "stepCourt"
    | "stepDay"
    | "stepTime"
    | "stepPlayers"
    | "stepSummary"
    | "morePlayers"
    | "lessPlayers"
    | "person"
    | "people"
    | "labelCourt"
    | "labelDay"
    | "labelTime"
    | "labelPlayers"
    | "disclaimer"
    | "send"
    | "message",
    string
  >;
}

export interface WhatsAppMessages {
  default: string;
  reserva: string;
  consulta: string;
  indicaciones: string;
  piscina: string;
}

export interface PoolPrices {
  badge: string;
  title: string;
  tiers: {
    label: string;
    items: { label: string; price: string }[];
  }[];
  cta: string;
  footnote: string;
}

export interface Service {
  slug: string;
  title: string;
  description: string;
  icon: string;
  bullets: string[];
  priceText: string;
  ctaMessage: string;
  ctaMobile: string;
  cardImage: string;
  gallery: string[];
  featured?: boolean;
}

export interface Promo {
  id: string;
  title: string;
  description: string;
  discount?: string;
  validUntil?: string;
  terms?: string[];
}

export interface FAQ {
  question: string;
  answer: string;
  category?: string;
}

export interface SEOMetadata {
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
}

export interface ContentSections {
  hero: HeroContent;
  services: ServicesContent;
  benefits: BenefitsContent;
  hours: HoursContent;
  location: LocationContent;
  faq: FAQContent;
}

export interface HeroContent {
  title: string;
  image: string;
  imageAlt: string;
  subtitle: string;
  tagline: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface ServicesContent {
  badge: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
}

export interface BenefitsContent {
  badge: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
}

export interface HoursContent {
  badge: string;
  title: string;
  titleHighlight?: string;
  subtitle: string;
}

export interface LocationContent {
  badge: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  cta: string;
}

export interface FAQContent {
  badge: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
}
