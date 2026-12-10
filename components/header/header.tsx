"use client";

import { getContent, getWhatsAppLink } from "@/lib/content";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#turnos", label: "Reservar cancha" },
  { href: "#beneficios", label: "Beneficios" },
  { href: "#horarios", label: "Horarios" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const content = getContent();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [activeHref, setActiveHref] = useState("#inicio");

  // Gota de vidrio: descansa en la sección actual y sigue al mouse o al foco
  const navRef = useRef<HTMLElement>(null);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [drop, setDrop] = useState<{ left: number; width: number } | null>(null);
  const dropHref = hoveredHref ?? activeHref;

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    // ResizeObserver mide al empezar y cada vez que cambia el ancho del menú
    const observer = new ResizeObserver(() => {
      const link = nav.querySelector<HTMLElement>(`a[href="${dropHref}"]`);
      if (link) setDrop({ left: link.offsetLeft, width: link.offsetWidth });
    });
    observer.observe(nav);
    return () => observer.disconnect();
  }, [dropHref]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Scrollspy: la última sección que ya pasó debajo del header
      const current = navLinks.findLast(({ href }) => {
        const section = document.querySelector(href);
        return section && section.getBoundingClientRect().top <= 150;
      });
      setActiveHref(current?.href ?? "#inicio");
    };
    handleScroll(); // estado correcto al entrar con #ancla o recargar a mitad de página
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top bar */}
      <div className="hidden lg:block bg-cyan-700 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>{content.site.phoneDisplay}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{content.site.address}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>
              {content.hours.weekdays.label}: {content.hours.weekdays.time} |{" "}
              {content.hours.weekend.label}: {content.hours.weekend.time}
            </span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`glass glass-strength-10 glass-blur-8 glass-saturation-150 fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-gray-800/50 shadow-2xl" : "bg-white/85 shadow-sm"
        }`}
        style={
          isScrolled
            ? {
                borderBottom:"1px solid rgba(6, 182, 212, 0.3)",
                boxShadow:
                  "0 4px 30px rgba(6, 182, 212, 0.15), inset 0 -1px 0 rgba(6, 182, 212, 0.4)",
              }
            : undefined
        }
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-14 h-14 transition-transform duration-300">
                <Image
                  src="/images/logo.webp"
                  alt="Complejo San José"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <div>
                <span
                  className={`block font-bold text-xl leading-tight transition-colors ${isScrolled ? "text-white" : "text-cyan-700"}`}
                >
                  San José
                </span>
                <p
                  className={`text-xs uppercase tracking-widest transition-colors ${isScrolled ? "text-cyan-200" : "text-orange-500"}`}
                >
                  Complejo Deportivo
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav
              ref={navRef}
              onMouseLeave={() => setHoveredHref(null)}
              className="relative hidden lg:flex items-center gap-1"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={activeHref === link.href ? "location" : undefined}
                  onMouseEnter={() => setHoveredHref(link.href)}
                  onFocus={() => setHoveredHref(link.href)}
                  onBlur={() => setHoveredHref(null)}
                  className={`whitespace-nowrap px-2.5 xl:px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                    isScrolled ? "text-white" : "text-gray-700 aria-[current]:text-cyan-900"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {drop && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-1/2 h-10 -mt-5 motion-safe:transition-[translate,width] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.34,1.45,0.64,1)]"
                  style={{ translate: `${drop.left}px`, width: drop.width }}
                >
                  {/* key: reinicia el "rebote" de la gota en cada cambio */}
                  <span
                    key={dropHref}
                    className="gota block h-full w-full"
                  />
                </span>
              )}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-3">
              <Button
                asChild
                className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white font-semibold px-6 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300"
              >
                <a
                  href={getWhatsAppLink(content.whatsappMessages.reserva)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Reservar
                </a>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isMobileMenuOpen}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isScrolled ? "text-white hover:bg-white/10" : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen ? "max-h-[500px]" : "max-h-0"
          }`}
        >
          <div
            className={`px-4 py-4 space-y-2 ${isScrolled ? "bg-cyan-900/50" : "bg-white/50 border-t border-white/50"}`}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                aria-current={activeHref === link.href ? "location" : undefined}
                className={`aria-[current]:[&]:bg-white/10 aria-[current]:shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),inset_0_0_0_1px_rgba(127,127,127,0.25)] block px-4 py-3 rounded-full font-medium transition-colors ${
                  isScrolled
                    ? "text-white hover:bg-white/10"
                    : "text-gray-700 hover:bg-cyan-50 hover:text-cyan-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={getWhatsAppLink(content.whatsappMessages.reserva)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 mt-4 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-semibold py-3 px-6 rounded-lg"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Reservar por WhatsApp
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
