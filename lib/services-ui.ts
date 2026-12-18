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
  futbol: { icon: PiSoccerBall, accent: "bg-pasto-oscuro", border: "border-pasto" },
  padel: { icon: PiTennisBall, accent: "bg-agua", border: "border-cyan-400" },
};

// Configuración UI: iconos (no editable por contenido)
type ServiceUIConfig = {
  iconLeft: IconType;
  iconRight: IconType;
};

export const servicesUIConfig: Record<string, ServiceUIConfig> = {
  padel: {
    iconLeft: GiTennisRacket,
    iconRight: GiTennisBall,
  },
  piscina: {
    iconLeft: GiSwimfins,
    iconRight: GiWaterDrop,
  },
  futbol: {
    iconLeft: GiSoccerBall,
    iconRight: GiVolleyballBall,
  },
  pesca: {
    iconLeft: GiFishingHook,
    iconRight: GiFishingNet,
  },
  quinchos: {
    iconLeft: GiBarbecue,
    iconRight: GiSteak,
  },
  bungalows: {
    iconLeft: GiWoodCabin,
    iconRight: GiCampfire,
  },
};
