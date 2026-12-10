"use client";

import Image from "next/image";
import { CalendarCheck } from "lucide-react";
import { useBooking } from "@/components/booking/booking-provider";
import { getContent, getServiceBySlug } from "@/lib/content";
import { bookingUIConfig } from "@/lib/services-ui";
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
            const photo = services[slug].photo ?? getServiceBySlug(slug)?.cardImage;
            return (
              <button
                key={slug}
                type="button"
                onClick={() => openBooking(slug)}
                aria-haspopup="dialog"
                aria-label={`${section.cardCta}: ${services[slug].label}`}
                aria-describedby={`turno-${slug}`}
                className={`group flex flex-col overflow-hidden rounded-3xl border-b-4 ${border} bg-sky-950 text-left text-white shadow-xl outline-none transition-shadow duration-300 hover:shadow-2xl focus-visible:ring-2 focus-visible:ring-cyan-700 focus-visible:ring-offset-2`}
              >
                <span className="relative block aspect-[4/3] w-full overflow-hidden">
                  {photo && (
                    <Image
                      src={photo}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, 450px"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
                    />
                  )}
                  <span className="absolute inset-0 bg-linear-to-t from-sky-950 to-transparent to-35%" />
                </span>

                <span className="relative flex flex-1 flex-col px-6 pt-6 pb-7">
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full ${accent}`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-xl font-bold">{services[slug].label}</span>
                  </span>
                  <span id={`turno-${slug}`} className="mt-3 flex flex-wrap gap-2">
                    {services[slug].highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-full bg-white/10 px-3 py-1 text-sm leading-relaxed text-white/80"
                      >
                        {highlight}
                      </span>
                    ))}
                  </span>
                  {/* mt-auto: los botones quedan alineados aunque las etiquetas ocupen distinto */}
                  <span className="mt-auto block pt-6">
                    <span className="flex h-12 items-center justify-center gap-2 rounded-full bg-linear-to-r from-orange-500 to-yellow-500 text-sm font-semibold text-gray-950 shadow-lg shadow-orange-500/30 transition-colors group-hover:from-orange-400 group-hover:to-yellow-400">
                      <CalendarCheck className="size-5" aria-hidden="true" />
                      {section.cardCta}
                    </span>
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
