import type { IconType } from "react-icons";
import { PiSoccerBall, PiTennisBall } from "react-icons/pi";
import type { BookingSlug } from "@/types/content";
import {
  GiTennisRacket,
  GiTennisBall,
  GiSwimfins,
  GiWaterDrop,
  GiSoccerBall,
  GiVolleyballBall,
  GiFishingHook,
  GiFishingNet,
  GiSteak,
  GiBarbecue,
  GiWoodCabin,
  GiCampfire,
} from "react-icons/gi";

// Turnos: íconos del mismo set y trazo (la pelota de pádel es como la de tenis) y color de acento
export const bookingUIConfig: Record<
  BookingSlug,
  { icon: IconType; accent: string; border: string }
> = {
  futbol: { icon: PiSoccerBall, accent: "bg-emerald-600", border: "border-emerald-500" },
  padel: { icon: PiTennisBall, accent: "bg-cyan-600", border: "border-cyan-400" },
};

// Configuración UI: iconos y gradientes (no editable por contenido)
type ServiceUIConfig = {
  iconLeft: IconType;
  iconRight: IconType;
  gradient: string;
};

export const servicesUIConfig: Record<string, ServiceUIConfig> = {
  padel: {
    iconLeft: GiTennisRacket,
    iconRight: GiTennisBall,
    gradient: "from-cyan-500 to-blue-600",
  },
  piscina: {
    iconLeft: GiSwimfins,
    iconRight: GiWaterDrop,
    gradient: "from-sky-400 to-cyan-500",
  },
  futbol: {
    iconLeft: GiSoccerBall,
    iconRight: GiVolleyballBall,
    gradient: "from-green-500 to-emerald-600",
  },
  pesca: {
    iconLeft: GiFishingHook,
    iconRight: GiFishingNet,
    gradient: "from-teal-500 to-cyan-600",
  },
  quinchos: {
    iconLeft: GiBarbecue,
    iconRight: GiSteak,
    gradient: "from-orange-500 to-amber-500",
  },
  bungalows: {
    iconLeft: GiWoodCabin,
    iconRight: GiCampfire,
    gradient: "from-amber-600 to-orange-600",
  },
};
