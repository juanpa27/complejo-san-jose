"use client";

import { useEffect, useRef } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getContent, getWhatsAppLink } from "@/lib/content";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function PromoBanner() {
  const content = getContent();
  const { poolPrices } = content;
  const bannerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          ".promo-content",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            scrollTrigger: {
              trigger: ".promo-content",
              start: "top 85%",
            },
          }
        );
      },
      bannerRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section ref={bannerRef} className="relative py-16 overflow-hidden">
      {/* Fondo: tonos oscuros para que el texto blanco se lea */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-700 via-cyan-700 to-blue-800" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="promo-content max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            {poolPrices.badge}
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 text-balance drop-shadow-lg">
            {poolPrices.title}
          </h2>

          {/* Price Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-8 max-w-3xl mx-auto">
            {poolPrices.tiers.map((tier, tierIndex) => (
              <div key={tier.label} className="bg-white/95 backdrop-blur rounded-2xl p-6 shadow-xl">
                <div
                  className={`inline-block font-bold text-sm px-4 py-1 rounded-full mb-4 ${
                    tierIndex === 0 ? "bg-yellow-400 text-yellow-900" : "bg-blue-500 text-white"
                  }`}
                >
                  {tier.label}
                </div>
                <div className="space-y-3">
                  {tier.items.map((item) => (
                    <div
                      key={item.label}
                      className="border-b border-gray-200 pb-3 last:border-0 last:pb-0"
                    >
                      <p className="text-gray-700 font-medium mb-1">{item.label}</p>
                      <p className="text-3xl font-extrabold text-blue-600">{item.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
            <Button
              asChild
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 font-bold text-lg px-8 py-6 rounded-full shadow-xl hover:shadow-2xl transition-shadow"
            >
              <a
                href={getWhatsAppLink(content.whatsappMessages.piscina)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                {poolPrices.cta}
                <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
          </div>

          {/* Contact info */}
          <p className="text-lg text-white font-medium mb-2">
            Más info: {content.site.phoneDisplay}
          </p>
          <p className="text-sm text-white">{poolPrices.footnote}</p>
        </div>
      </div>
    </section>
  );
}
