"use client";

import { CalendarCheck } from "lucide-react";
import { useBooking } from "@/components/booking/booking-provider";
import { getContent } from "@/lib/content";
import { servicesUIConfig } from "@/lib/services-ui";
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

        <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
          {(Object.keys(services) as BookingSlug[]).map((slug) => {
            const { iconLeft: Icon, iconRight: Backdrop, gradient } = servicesUIConfig[slug];
            return (
              <button
                key={slug}
                type="button"
                onClick={() => openBooking(slug)}
                aria-haspopup="dialog"
                aria-label={`${section.cardCta}: ${services[slug].label}`}
                className={`group relative overflow-hidden rounded-3xl bg-linear-to-br ${gradient} p-6 text-left text-white shadow-xl outline-none transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-2xl focus-visible:ring-2 focus-visible:ring-cyan-700 focus-visible:ring-offset-2`}
              >
                <Backdrop
                  className="absolute -right-6 -bottom-6 size-36 text-white/15"
                  aria-hidden="true"
                />
                <Icon className="mb-4 size-10" aria-hidden="true" />
                <span className="block text-2xl font-bold">{services[slug].label}</span>
                <span className="mb-5 block text-sm font-medium">{section.cardDetail}</span>
                <span className="relative inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-gray-900">
                  <CalendarCheck className="size-4" aria-hidden="true" />
                  {section.cardCta}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
