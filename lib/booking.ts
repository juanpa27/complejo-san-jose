import { getContent, getWhatsAppLink } from "@/lib/content";
import type { BookingSlug } from "@/types/content";

export function isBookable(slug: string | null): slug is BookingSlug {
  return slug === "futbol" || slug === "padel";
}

export type BookingDay = {
  /** AAAA-MM-DD */
  iso: string;
  weekday: string;
  /** DD/MM */
  date: string;
  isToday: boolean;
  isWeekend: boolean;
};

export type Slot = { start: string; end: string; status: "free" | "busy" };

const pad = (value: number) => String(value).padStart(2, "0");

/** Fecha y hora actuales en la zona del complejo, no en la del visitante */
function nowAt(timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);
  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    minutes: get("hour") * 60 + get("minute"),
  };
}

export function getDays(): BookingDay[] {
  const { daysAhead, timeZone } = getContent().booking;
  const now = nowAt(timeZone);
  const weekdayName = new Intl.DateTimeFormat("es-PY", { weekday: "long", timeZone: "UTC" });

  return Array.from({ length: daysAhead }, (_, index) => {
    // Mediodía UTC: sumar días nunca cambia de fecha por la zona horaria
    const date = new Date(Date.UTC(now.year, now.month - 1, now.day + index, 12));
    return {
      iso: date.toISOString().slice(0, 10),
      weekday: weekdayName.format(date),
      date: `${pad(date.getUTCDate())}/${pad(date.getUTCMonth() + 1)}`,
      isToday: index === 0,
      isWeekend: date.getUTCDay() === 0 || date.getUTCDay() === 6,
    };
  });
}

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};
const toTime = (minutes: number) => `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;

/**
 * Turnos de 1 hora de un día. `busy` (horas de inicio ocupadas) queda vacío
 * hasta que haya disponibilidad real.
 */
export function getSlots(slug: BookingSlug, day: BookingDay, busy: string[] = []): Slot[] {
  const { services, timeZone } = getContent().booking;
  const { from, to } = services[slug].slots[day.isWeekend ? "weekend" : "weekday"];
  const earliest = day.isToday ? nowAt(timeZone).minutes : 0;
  const slots: Slot[] = [];

  for (let start = toMinutes(from); start + 60 <= toMinutes(to); start += 60) {
    if (start <= earliest) continue;
    const time = toTime(start);
    slots.push({
      start: time,
      end: toTime(start + 60),
      status: busy.includes(time) ? "busy" : "free",
    });
  }
  return slots;
}

export function formatPeople(count: number) {
  const { texts } = getContent().booking;
  return `${count} ${count === 1 ? texts.person : texts.people}`;
}

export function getBookingLink(
  slug: BookingSlug,
  { court, day, slot, players }: { court: string; day: BookingDay; slot: Slot; players: number }
) {
  const { texts, services } = getContent().booking;
  const values: Record<string, string> = {
    cancha: court,
    dia: day.weekday,
    fecha: day.date,
    inicio: slot.start,
    fin: slot.end,
    personas: formatPeople(players),
  };
  const message = texts.message.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match);
  return getWhatsAppLink(message, services[slug].whatsapp);
}
