"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronRight, ChevronDown, Camera, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ImageGalleryModal } from "@/components/ui/image-gallery-modal";
import { getContent, getServiceBySlug, getWhatsAppLink } from "@/lib/content";
import { isBookable } from "@/lib/booking";
import { bookingUIConfig } from "@/lib/services-ui";
import { useBooking } from "@/components/booking/booking-provider";
import type { BookingSlug, Service } from "@/types/content";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ServiceCardProps = {
  service: Service;
  cardRef: (el: HTMLDivElement | null) => void;
  onOpenGallery: (service: Service) => void;
};

function ServiceCard({ service, cardRef, onOpenGallery }: ServiceCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasGallery = service.gallery.length > 0;
  const { openBooking } = useBooking();
  const { texts } = getContent().booking;
  const bookable = isBookable(service.slug) ? service.slug : null;

  return (
    <div
      ref={cardRef}
      className={`group relative bg-white rounded-3xl overflow-hidden shadow-lg transition-[box-shadow,translate] duration-300 hover:shadow-xl hover:-translate-y-1 ${
        service.featured ? "ring-2 ring-amarillo ring-offset-2 ring-offset-cyan-600" : ""
      }`}
    >
      {/* Badge "Más elegido" */}
      {service.featured && (
        <div className="absolute top-3 left-3 z-30 bg-amarillo text-tinta text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
          Más elegido
        </div>
      )}

      {/* Header con imagen real */}
      <button
        onClick={() => onOpenGallery(service)}
        disabled={!hasGallery}
        className="relative w-full aspect-[16/10] overflow-hidden enabled:cursor-pointer"
        aria-label={hasGallery ? `Ver fotos de ${service.title}` : service.title}
      >
        <Image
          src={service.cardImage}
          alt={service.title}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 360px"
          className="object-cover transition-transform duration-300 hover:scale-105"
        />
        {/* Overlay "Ver fotos" discreto */}
        {hasGallery && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent pt-12 pb-3 px-4 opacity-90 md:opacity-0 md:group-hover:opacity-90 transition-opacity duration-300">
            <div className="flex items-center justify-center gap-2 text-white text-sm font-medium">
              <Camera className="w-4 h-4" />
              <span>Ver fotos</span>
            </div>
          </div>
        )}
      </button>

      {/* Card content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-tinta mb-2 group-hover:text-agua transition-colors">
          {service.title}
        </h3>
        <p className="text-gray-700 text-sm mb-4">{service.description}</p>

        {/* Bullets - 2 en mobile, expandible, 3 en desktop */}
        <ul className="space-y-2 mb-4">
          {service.bullets.slice(0, isExpanded ? service.bullets.length : 2).map((bullet, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
              <ChevronRight className="w-4 h-4 text-agua shrink-0" />
              {bullet}
            </li>
          ))}
          {/* Desktop: mostrar todos */}
          {service.bullets.slice(2, isExpanded ? 2 : 3).map((bullet, i) => (
            <li key={i + 2} className="hidden md:flex items-center gap-2 text-sm text-gray-700">
              <ChevronRight className="w-4 h-4 text-agua shrink-0" />
              {bullet}
            </li>
          ))}
        </ul>

        {/* Botón "Ver más" solo en mobile */}
        {service.bullets.length > 2 && !isExpanded && (
          <button
            onClick={() => setIsExpanded(true)}
            className="md:hidden text-sm text-agua font-medium flex items-center gap-1 mb-4 hover:text-agua"
            aria-label={`Ver más detalles de ${service.title}`}
          >
            Ver más <ChevronDown className="w-4 h-4" />
          </button>
        )}

        {/* Price - mejor jerarquía */}
        <div className="mb-4">
          {service.priceText.includes("Desde") ? (
            <div>
              <span className="text-sm text-gray-600 font-medium">Desde </span>
              <span className="text-2xl font-semibold text-agua">
                {service.priceText.replace("Desde ", "")}
              </span>
            </div>
          ) : (
            <div className="text-xl font-semibold text-agua">{service.priceText}</div>
          )}
        </div>

        {/* CTA Button con texto diferente en mobile */}
        <Button
          asChild
          className={`w-full rounded-full bg-sol hover:bg-sol-hover text-tinta font-semibold transition-colors duration-300`}
        >
          {/* Fútbol y pádel abren el modal; el enlace a WhatsApp queda de respaldo sin JavaScript */}
          <a
            href={getWhatsAppLink(service.ctaMessage)}
            onClick={(event) => {
              if (!bookable) return;
              event.preventDefault();
              openBooking(bookable);
            }}
            aria-haspopup={bookable ? "dialog" : undefined}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            {/* Texto variable en mobile, fijo en desktop */}
            <span className="md:hidden">{service.ctaMobile}</span>
            <span className="hidden md:inline">{bookable ? texts.cardButton : "Consultar"}</span>
          </a>
        </Button>
      </div>
    </div>
  );
}

type BookableCardProps = {
  slug: BookingSlug;
  onOpenGallery: (service: Service) => void;
};

// Pádel y fútbol: la tarjeta abre el modal de reserva; la foto abre la galería
function BookableCard({ slug, onOpenGallery }: BookableCardProps) {
  const { openBooking } = useBooking();
  const { section, services } = getContent().booking;
  const service = getServiceBySlug(slug);
  const { icon: Icon, accent, border } = bookingUIConfig[slug];
  const photo = services[slug].photo ?? service?.cardImage;
  const hasGallery = !!service && service.gallery.length > 0;
  const priceText = service?.priceText ?? "";

  return (
    <div
      className={`group isolate flex flex-col overflow-hidden rounded-3xl border-b-4 ${border} bg-sky-950 text-white shadow-lg`}
    >
      <button
        type="button"
        onClick={() => service && onOpenGallery(service)}
        disabled={!hasGallery}
        aria-label={`Ver fotos de ${services[slug].label}`}
        className="relative block aspect-[16/10] w-full overflow-hidden outline-none enabled:cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-inset sm:aspect-[4/3]"
      >
        {photo && (
          <Image
            src={photo}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, 450px"
            className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
          />
        )}
        {hasGallery && (
          <span className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white">
            <Camera className="size-3.5" aria-hidden="true" />
            Ver fotos
          </span>
        )}
      </button>

      {/* El degradé nace del panel y sube sobre la foto: así no queda línea de unión */}
      <div className="relative -mt-0.5 flex flex-1 flex-col bg-sky-950 px-6 pt-6 pb-7 before:pointer-events-none before:absolute before:inset-x-0 before:bottom-[calc(100%-1px)] before:h-24 before:bg-linear-to-t before:from-sky-950 before:to-transparent">
        <div className="flex items-center gap-3">
          <span className={`flex size-9 shrink-0 items-center justify-center rounded-full ${accent}`}>
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <h3 className="text-xl font-semibold">{services[slug].label}</h3>
        </div>
        <ul className="mt-3 flex flex-wrap gap-2">
          {services[slug].highlights.map((highlight) => (
            <li
              key={highlight}
              className="rounded-full bg-white/10 px-3 py-1 text-xs leading-relaxed whitespace-nowrap text-white/80 sm:text-sm"
            >
              {highlight}
            </li>
          ))}
        </ul>
        {priceText && (
          <p className="mt-4">
            {priceText.includes("Desde") && <span className="text-sm text-white/70">Desde </span>}
            <span className="text-xl font-semibold">{priceText.replace("Desde ", "")}</span>
          </p>
        )}
        {/* mt-auto: los botones quedan alineados aunque las etiquetas ocupen distinto */}
        <div className="mt-auto pt-6">
          <button
            type="button"
            onClick={() => openBooking(slug)}
            aria-haspopup="dialog"
            className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-sol text-sm font-semibold text-tinta outline-none transition-colors hover:bg-sol-hover focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-sky-950"
          >
            <CalendarCheck className="size-5" aria-hidden="true" />
            {section.cardCta}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Services() {
  const content = getContent();
  const { services: servicesContent } = content.content;
  const services = content.services.filter((service) => !isBookable(service.slug));
  const bookingSection = content.booking.section;
  const bookingSlugs = Object.keys(content.booking.services) as BookingSlug[];
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const [galleryState, setGalleryState] = useState<{
    isOpen: boolean;
    images: string[];
    serviceTitle: string;
  }>({
    isOpen: false,
    images: [],
    serviceTitle: "",
  });

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        // Animate section title
        gsap.fromTo(
          ".services-title",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            scrollTrigger: {
              trigger: ".services-title",
              start: "top 95%",
            },
          }
        );

        // Animate cards with stagger
        cardsRef.current.forEach((card, index) => {
          gsap.fromTo(
            card,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              delay: index * 0.1,
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
              },
            }
          );
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  const openGallery = ({ gallery, title }: Service) =>
    setGalleryState({ isOpen: true, images: gallery, serviceTitle: title });

  return (
    <div className="relative overflow-hidden bg-linear-to-b from-agua to-agua-oscura">
      {/* Reservar cancha: pádel y fútbol */}
      <section id="turnos" className="relative scroll-mt-20 pt-12 pb-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <span className="mb-4 inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-medium text-white">
              {bookingSection.badge}
            </span>
            <h2 className="mb-4 text-4xl font-semibold text-white text-balance md:text-5xl">
              {bookingSection.title}{" "}
              <span className="text-amarillo">{bookingSection.titleHighlight}</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-cyan-100 text-pretty">
              {bookingSection.subtitle}
            </p>
          </div>
          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
            {bookingSlugs.map((slug) => (
              <BookableCard key={slug} slug={slug} onOpenGallery={openGallery} />
            ))}
          </div>
        </div>
      </section>

      <section id="servicios" ref={sectionRef} className="relative scroll-mt-20 pt-4 pb-24">
        <div className="container mx-auto px-4">
          {/* Section header */}
          <div className="services-title text-center mb-12">
            <span className="inline-block px-4 py-1 bg-white/20 rounded-full text-white text-sm font-medium mb-4">
              {servicesContent.badge}
            </span>
            <h2 className="text-4xl md:text-5xl font-semibold text-white mb-4 text-balance">
              {servicesContent.title}{" "}
              <span className="text-amarillo">{servicesContent.titleHighlight}</span>
            </h2>
            <p className="text-lg text-cyan-100 max-w-2xl mx-auto text-pretty">
              {servicesContent.subtitle}
            </p>
          </div>

          {/* Services grid */}
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ServiceCard
                key={service.slug}
                service={service}
                cardRef={(el) => {
                  if (el) cardsRef.current[index] = el;
                }}
                onOpenGallery={openGallery}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Modal de galería */}
      <ImageGalleryModal
        images={galleryState.images}
        isOpen={galleryState.isOpen}
        onClose={() => setGalleryState({ ...galleryState, isOpen: false })}
        serviceTitle={galleryState.serviceTitle}
      />
    </div>
  );
}
