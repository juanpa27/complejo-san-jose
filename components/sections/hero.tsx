"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { getContent, getWhatsAppLink } from "@/lib/content";
import gsap from "gsap";

export function Hero() {
  const content = getContent();
  const { hero } = content.content;
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        // Initial animation timeline
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(titleRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 })
          .fromTo(
            subtitleRef.current,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6 },
            "-=0.4"
          )
          .fromTo(
            ctaRef.current,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5 },
            "-=0.2"
          );
      },
      heroRef
    );

    return () => mm.revert();
  }, []);

  const scrollToServices = () => {
    document.getElementById("servicios")?.scrollIntoView();
  };

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative scroll-mt-20 min-h-[88svh] flex items-center justify-center overflow-hidden"
    >
      {/* Foto de fondo */}
      <Image
        src={hero.image}
        alt={hero.imageAlt}
        fill
        sizes="(max-width: 768px) 190vw, 100vw"
        className="object-cover"
        preload
        fetchPriority="high"
      />
      {/* Degradé: oscuro detrás del texto y en la base, suave arriba y a los costados.
          Contraste del texto blanco >= 4.5:1: volver a medir si cambian valores o foto */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_110%_54%_at_50%_42%,rgb(8_47_73/0.65)_0%,rgb(8_47_73/0.6)_55%,transparent_100%),linear-gradient(to_bottom,rgb(8_47_73/0.05)_0%,rgb(8_47_73/0.15)_30%,rgb(8_47_73/0.2)_65%,rgb(8_47_73/0.55)_100%)] md:bg-[radial-gradient(ellipse_52%_56%_at_50%_50%,rgb(8_47_73/0.65)_0%,rgb(8_47_73/0.6)_55%,transparent_100%),linear-gradient(to_bottom,rgb(8_47_73/0.05)_0%,rgb(8_47_73/0.15)_30%,rgb(8_47_73/0.2)_65%,rgb(8_47_73/0.55)_100%)]" />

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 text-center py-24 md:py-32 lg:py-40">
        {/* Title */}
        <h1
          ref={titleRef}
          className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-4 drop-shadow-lg"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          <span className="block">{content.site.name.split(" ")[0]}</span>
          <span className="bg-gradient-to-r from-yellow-200 via-yellow-300 to-orange-300 bg-clip-text text-transparent">
            {hero.title}
          </span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-xl md:text-2xl lg:text-3xl text-white mb-8 font-medium text-balance drop-shadow"
        >
          {hero.subtitle}
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center gap-4 justify-center">
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-orange-400 to-yellow-400 hover:from-orange-300 hover:to-yellow-300 text-gray-900 hover:text-gray-900 font-bold text-lg px-8 py-6 shadow-xl shadow-orange-500/40 hover:shadow-orange-500/60 transition-all duration-300 hover:scale-105 rounded-full"
          >
            <a
              href={getWhatsAppLink(content.whatsappMessages.reserva)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              {hero.ctaPrimary}
            </a>
          </Button>
          <button
            type="button"
            onClick={scrollToServices}
            className="py-3 px-4 text-white font-semibold underline underline-offset-4 cursor-pointer"
          >
            {hero.ctaSecondary}
          </button>
        </div>

      </div>

      {/* Transición a Servicios: una sola curva quieta, del mismo color que la sección */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute -bottom-px left-0 w-full h-10 md:h-20 fill-cyan-600"
      >
        <path d="M0,48 C240,80 480,80 720,52 C960,24 1200,0 1440,24 L1440,80 L0,80 Z" />
      </svg>
    </section>
  );
}
