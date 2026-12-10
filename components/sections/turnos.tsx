"use client";

import Image from "next/image";
import { useBooking } from "@/components/booking/booking-provider";
import { getContent, getServiceBySlug } from "@/lib/content";
import { bookingUIConfig } from "@/lib/services-ui";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import type { BookingSlug } from "@/types/content";

export function Turnos() {
  const { section, services } = getContent().booking;
  const { openBooking } = useBooking();

  return (
    <section id="turnos" className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <span className="mb-4 inline-block rounded-full bg-cyan-100 px-4 py-1 text-sm font-medium text-cyan-800">
            {section.badge}
          </span>
          <h2 className="mb-4 text-4xl font-bold text-balance text-gray-900 md:text-5xl">
            {section.title} <span className="text-cyan-600">{section.titleHighlight}</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-pretty text-gray-700">{section.subtitle}</p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
          {(Object.keys(services) as BookingSlug[]).map((slug) => {
            const { icon: Icon, accent, border } = bookingUIConfig[slug];
            const photo = getServiceBySlug(slug)?.cardImage;
            return (
              <button
                key={slug}
                type="button"
                onClick={() => openBooking(slug)}
                aria-haspopup="dialog"
                aria-label={`${section.cardCta}: ${services[slug].label}`}
                aria-describedby={`turno-${slug}`}
                className={`group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl border-b-4 ${border} bg-gray-950 text-left text-white shadow-xl outline-none transition-shadow duration-300 hover:shadow-2xl focus-visible:ring-2 focus-visible:ring-cyan-700 focus-visible:ring-offset-2`}
              >
                {/* La foto ocupa la parte de arriba para que el texto no tape a los jugadores */}
                <span className="absolute inset-x-0 top-0 h-3/4 overflow-hidden">
                  {photo && (
                    <Image
                      src={photo}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 140vw, 600px"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
                    />
                  )}
                  <span className="absolute inset-0 bg-linear-to-t from-gray-950 from-5% via-gray-950/35 via-35% to-transparent to-60%" />
                </span>

                <span className="relative block p-5">
                  <span className="mb-2 flex items-center gap-3">
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-full ${accent}`}
                    >
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="text-2xl font-bold">{services[slug].label}</span>
                  </span>
                  <span id={`turno-${slug}`} className="mb-4 block text-sm text-gray-200">
                    {services[slug].highlights.join(" · ")}
                  </span>
                  <span className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-linear-to-r from-orange-500 to-yellow-500 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition-colors group-hover:from-orange-600 group-hover:to-yellow-600">
                    <WhatsAppIcon className="size-5" />
                    {section.cardCta}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
