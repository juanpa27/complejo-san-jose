"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { isBookable } from "@/lib/booking";
import type { BookingSlug } from "@/types/content";

// El modal se descarga recién cuando alguien lo abre
const BookingModal = dynamic(() => import("./booking-modal").then((m) => m.BookingModal), {
  ssr: false,
});

const PARAM = "reservar";

type BookingContextValue = { openBooking: (service?: BookingSlug) => void };

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBooking necesita BookingProvider");
  return context;
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [request, setRequest] = useState<{ service: BookingSlug | null; id: number } | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  // El diálogo se abre sin Dialog.Trigger: hay que recordar a dónde devolver el foco
  const openerRef = useRef<HTMLElement | null>(null);

  const openBooking = useCallback((service?: BookingSlug) => {
    openerRef.current = document.activeElement as HTMLElement | null;
    // id nuevo: cada apertura empieza de cero
    setRequest((previous) => ({ service: service ?? null, id: (previous?.id ?? 0) + 1 }));
    setIsOpen(true);
  }, []);

  // ?reservar=padel|futbol abre el modal ya cargado
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get(PARAM);
    if (!isBookable(value)) return;
    const timer = setTimeout(() => openBooking(value));
    return () => clearTimeout(timer);
  }, [openBooking]);

  const close = useCallback(() => {
    setIsOpen(false);
    const url = new URL(window.location.href);
    if (url.searchParams.has(PARAM)) {
      url.searchParams.delete(PARAM);
      window.history.replaceState(window.history.state, "", url);
    }
  }, []);

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      {request && (
        <BookingModal
          key={request.id}
          isOpen={isOpen}
          initialService={request.service}
          onClose={close}
          onRestoreFocus={() => openerRef.current?.focus()}
        />
      )}
    </BookingContext.Provider>
  );
}
