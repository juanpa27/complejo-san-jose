"use client";

import { getContent, getWhatsAppLink } from "@/lib/content";
import { useEffect, useState } from "react";
import { Home, LayoutGrid, CalendarCheck, Clock, MapPin } from "lucide-react";

const navItems = [
  { href: "#inicio", label: "Inicio", icon: Home },
  { href: "#servicios", label: "Servicios", icon: LayoutGrid },
  { href: "#turnos", label: "Turnos", icon: CalendarCheck },
  { href: "#horarios", label: "Horarios", icon: Clock },
  { href: "#ubicacion", label: "Ubicación", icon: MapPin },
];

export function MobileNav() {
  const content = getContent();
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const handleScroll = () => {
      // Mostrar después de pasar el hero (cuando servicios está visible)
      const serviciosElement = document.getElementById("servicios");
      if (serviciosElement) {
        const rect = serviciosElement.getBoundingClientRect();
        // Aparece cuando servicios está a punto de entrar en viewport
        setIsVisible(rect.top < window.innerHeight);
      }

      // Detectar sección activa
      const sections = navItems.map((item) => item.href.substring(1));
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    handleScroll(); // estado correcto al recargar a mitad de página
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
      });
    }
  };

  const activeIndex = navItems.findIndex((item) => item.href === `#${activeSection}`);

  return (
    <nav
      className={`md:hidden fixed inset-x-2 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 mx-auto flex max-w-md items-center gap-1.5 transition-[translate,visibility] duration-300 ${
        isVisible ? "visible translate-y-0" : "invisible translate-y-[calc(100%+3rem)]"
      }`}
    >
      {/* Cápsula: los 5 lugares de la página. WhatsApp va aparte porque es una acción */}
      <div className="glass glass-strength-20 glass-blur-3 glass-saturation-180 flex-1 rounded-full bg-cyan-950/45 p-1 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_8px_24px_rgba(8,51,68,0.3)]">
        <div className="relative grid grid-cols-5">
          {/* Gota: se desliza bajo la sección actual (5 columnas iguales) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/5 motion-safe:transition-[translate] motion-safe:duration-300 motion-safe:ease-out"
            style={{ translate: `${activeIndex * 100}%` }}
          >
            <span className="gota gota-barra block h-full w-full" />
          </span>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.href.substring(1);
            return (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                aria-current={isActive ? "location" : undefined}
                className={`relative flex h-12 flex-col items-center justify-center gap-0.5 rounded-full text-[10.5px] font-medium transition-colors active:bg-white/10 ${
                  isActive ? "text-white" : "text-white/90 [text-shadow:0_1px_3px_rgb(0_0_0/0.5)]"
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </button>
            );
          })}

        </div>
      </div>

      {/* WhatsApp CTA */}
      <a
        href={getWhatsAppLink(content.whatsappMessages.reserva)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex size-13 shrink-0 items-center justify-center rounded-full bg-green-600 text-white shadow-lg shadow-green-900/30 transition-colors active:bg-green-700"
        aria-label="Chat por WhatsApp"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
      </a>
    </nav>
  );
}
