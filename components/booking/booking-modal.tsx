"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, Minus, Plus, X } from "lucide-react";
import gsap from "gsap";
import { getContent } from "@/lib/content";
import {
  formatPeople,
  getBookingLink,
  getDays,
  getSlots,
  type BookingDay,
  type Slot,
} from "@/lib/booking";
import { bookingUIConfig, servicesUIConfig } from "@/lib/services-ui";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import type { BookingSlug } from "@/types/content";

type Step = "service" | "court" | "day" | "time" | "players" | "summary";

type BookingModalProps = {
  isOpen: boolean;
  initialService: BookingSlug | null;
  onClose: () => void;
  onRestoreFocus: () => void;
};

export function BookingModal({
  isOpen,
  initialService,
  onClose,
  onRestoreFocus,
}: BookingModalProps) {
  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-cyan-950/60" />
        {/* Móvil: hoja desde abajo. Escritorio: centrado */}
        <Dialog.Content
          className="fixed inset-x-0 bottom-0 z-[90] outline-none md:inset-0 md:m-auto md:h-fit md:max-w-md"
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            onRestoreFocus();
          }}
        >
          <BookingFlow initialService={initialService} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

const optionClass =
  "min-h-11 rounded-2xl border-2 px-3 py-2 text-sm font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 focus-visible:ring-offset-2";
const stateClass = (selected: boolean) =>
  selected
    ? "border-cyan-600 bg-cyan-50 text-cyan-900"
    : "border-gray-200 bg-white text-gray-800 hover:border-cyan-400 hover:bg-cyan-50/60";
const iconButtonClass =
  "flex size-11 shrink-0 items-center justify-center rounded-full text-gray-700 transition-colors outline-none hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-cyan-600";

function BookingFlow({ initialService }: { initialService: BookingSlug | null }) {
  const { services, texts } = getContent().booking;
  const [days] = useState(getDays);

  const onlyCourt = (slug: BookingSlug) =>
    services[slug].courts.length === 1 ? services[slug].courts[0] : null;
  const firstStepFor = (slug: BookingSlug): Step => (onlyCourt(slug) ? "day" : "court");

  const [service, setService] = useState(initialService);
  const [court, setCourt] = useState(initialService ? onlyCourt(initialService) : null);
  const [day, setDay] = useState<BookingDay | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [players, setPlayers] = useState(
    initialService ? services[initialService].players.default : 0
  );
  const [step, setStep] = useState<Step>(initialService ? firstStepFor(initialService) : "service");

  const steps: Step[] = [
    "service",
    ...(service && onlyCourt(service) ? [] : (["court"] as Step[])),
    "day",
    "time",
    "players",
    "summary",
  ];
  const index = steps.indexOf(step);

  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const directionRef = useRef(1);
  const shownStepRef = useRef(step);

  // Entrada del panel
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      {
        mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        gsap.from(panelRef.current, {
          ...(context.conditions?.mobile ? { yPercent: 100 } : { y: 24, opacity: 0 }),
          duration: 0.35,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }
    );
    return () => mm.revert();
  }, []);

  // Transición entre pasos: el foco pasa al título del paso nuevo
  useEffect(() => {
    if (shownStepRef.current === step) return;
    shownStepRef.current = step;
    bodyRef.current?.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(bodyRef.current, {
        x: 24 * directionRef.current,
        opacity: 0,
        duration: 0.25,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    });
    return () => mm.revert();
  }, [step]);

  const goTo = (next: Step, direction = 1) => {
    directionRef.current = direction;
    setStep(next);
  };

  const chooseService = (slug: BookingSlug) => {
    if (slug !== service) {
      setService(slug);
      setCourt(onlyCourt(slug));
      setDay(null);
      setSlot(null);
      setPlayers(services[slug].players.default);
    }
    goTo(firstStepFor(slug));
  };

  const titles: Record<Step, string> = {
    service: texts.stepService,
    court: texts.stepCourt,
    day: texts.stepDay,
    time: texts.stepTime,
    players: texts.stepPlayers,
    summary: texts.stepSummary,
  };

  const slots = service && day ? getSlots(service, day) : [];
  const limits = service ? services[service].players : null;

  return (
    <div
      ref={panelRef}
      className="flex max-h-[90dvh] flex-col overflow-hidden rounded-t-3xl bg-white text-gray-900 shadow-2xl md:rounded-3xl"
    >
      <div className="flex items-center gap-2 border-b border-gray-100 px-3 py-2">
        {index > 0 ? (
          <button
            type="button"
            onClick={() => goTo(steps[index - 1], -1)}
            className={iconButtonClass}
            aria-label={texts.back}
          >
            <ChevronLeft className="size-5" />
          </button>
        ) : (
          <span className="size-11 shrink-0" />
        )}
        <div className="flex-1 text-center">
          <Dialog.Title className="text-base font-bold">
            {texts.title}
            {service && ` · ${services[service].label}`}
          </Dialog.Title>
          <p className="text-xs text-gray-600">
            {texts.step
              .replace("{actual}", String(index + 1))
              .replace("{total}", String(steps.length))}
          </p>
        </div>
        <Dialog.Close className={iconButtonClass} aria-label={texts.close}>
          <X className="size-5" />
        </Dialog.Close>
      </div>

      <div className="h-1 bg-gray-100" aria-hidden="true">
        <div
          className="h-full bg-cyan-600 motion-safe:transition-[width] motion-safe:duration-300"
          style={{ width: `${((index + 1) / steps.length) * 100}%` }}
        />
      </div>

      <div
        ref={bodyRef}
        className="overflow-y-auto px-5 pt-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
      >
        <h3 ref={headingRef} tabIndex={-1} className="mb-4 text-xl font-bold outline-none">
          {titles[step]}
        </h3>

        {step === "service" && (
          <div className="grid grid-cols-2 gap-3">
            {(Object.keys(services) as BookingSlug[]).map((slug) => {
              const { gradient } = servicesUIConfig[slug];
              const Icon = bookingUIConfig[slug].icon;
              return (
                <button
                  key={slug}
                  type="button"
                  onClick={() => chooseService(slug)}
                  aria-pressed={service === slug}
                  className={`${optionClass} flex flex-col items-center gap-3 py-5 ${stateClass(service === slug)}`}
                >
                  <span
                    className={`flex size-14 items-center justify-center rounded-2xl bg-linear-to-br ${gradient} text-white`}
                  >
                    <Icon className="size-8" aria-hidden="true" />
                  </span>
                  {services[slug].label}
                </button>
              );
            })}
          </div>
        )}

        {step === "court" && service && (
          <div className="grid gap-3">
            {services[service].courts.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => {
                  setCourt(name);
                  goTo("day");
                }}
                aria-pressed={court === name}
                className={`${optionClass} py-4 ${stateClass(court === name)}`}
              >
                {name}
              </button>
            ))}
          </div>
        )}

        {step === "day" && service && (
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {days.map((option) => {
              const unavailable = !getSlots(service, option).some((s) => s.status === "free");
              const selected = day?.iso === option.iso;
              return (
                <button
                  key={option.iso}
                  type="button"
                  disabled={unavailable}
                  onClick={() => {
                    if (!selected) setSlot(null);
                    setDay(option);
                    goTo("time");
                  }}
                  aria-pressed={selected}
                  aria-label={`${option.weekday} ${option.date}`}
                  className={`${optionClass} flex flex-col items-center leading-tight disabled:pointer-events-none disabled:opacity-40 ${stateClass(selected)}`}
                >
                  <span className="text-xs font-medium capitalize">
                    {option.isToday ? texts.today : option.weekday.slice(0, 3)}
                  </span>
                  <span className="text-base">{option.date}</span>
                </button>
              );
            })}
          </div>
        )}

        {step === "time" && (
          <>
            {slots.length === 0 && <p className="text-sm text-gray-700">{texts.noSlots}</p>}
            <div className="grid grid-cols-3 gap-2">
              {slots.map((option) => {
                const selected = slot?.start === option.start;
                const busy = option.status === "busy";
                return (
                  <button
                    key={option.start}
                    type="button"
                    disabled={busy}
                    onClick={() => {
                      setSlot(option);
                      goTo("players");
                    }}
                    aria-pressed={selected}
                    aria-label={`${option.start} – ${option.end}${busy ? `, ${texts.busy}` : ""}`}
                    className={`${optionClass} disabled:pointer-events-none disabled:text-gray-400 disabled:line-through ${stateClass(selected)}`}
                  >
                    {option.start}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {step === "players" && limits && (
          <>
            <div className="mb-6 flex items-center justify-center gap-6">
              <button
                type="button"
                onClick={() => setPlayers((n) => Math.max(limits.min, n - 1))}
                disabled={players <= limits.min}
                className={`${optionClass} flex size-12 items-center justify-center rounded-full disabled:opacity-40 ${stateClass(false)}`}
                aria-label={texts.lessPlayers}
              >
                <Minus className="size-5" />
              </button>
              <output aria-live="polite" className="min-w-16 text-center text-5xl font-bold">
                {players}
              </output>
              <button
                type="button"
                onClick={() => setPlayers((n) => Math.min(limits.max, n + 1))}
                disabled={players >= limits.max}
                className={`${optionClass} flex size-12 items-center justify-center rounded-full disabled:opacity-40 ${stateClass(false)}`}
                aria-label={texts.morePlayers}
              >
                <Plus className="size-5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => goTo("summary")}
              className="min-h-12 w-full rounded-full bg-cyan-700 font-semibold text-white transition-colors outline-none hover:bg-cyan-800 focus-visible:ring-2 focus-visible:ring-cyan-600 focus-visible:ring-offset-2"
            >
              {texts.next}
            </button>
          </>
        )}

        {step === "summary" && service && court && day && slot && (
          <>
            <dl className="mb-4 divide-y divide-gray-100 rounded-2xl border border-gray-200 px-4">
              {[
                [texts.labelCourt, court],
                [texts.labelDay, `${day.weekday} ${day.date}`],
                [texts.labelTime, `${slot.start} – ${slot.end}`],
                [texts.labelPlayers, formatPeople(players)],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="text-gray-600">{label}</dt>
                  <dd className="text-right font-semibold first-letter:uppercase">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mb-4 text-sm text-gray-600">{texts.disclaimer}</p>
            <a
              href={getBookingLink(service, { court, day, slot, players })}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-orange-500 to-yellow-500 text-sm font-semibold text-gray-950 shadow-lg shadow-orange-500/30 outline-none transition-colors hover:from-orange-400 hover:to-yellow-400 focus-visible:ring-2 focus-visible:ring-cyan-600 focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="size-5" />
              {texts.send}
            </a>
          </>
        )}
      </div>
    </div>
  );
}
