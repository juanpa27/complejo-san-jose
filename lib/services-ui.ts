import type { IconType } from "react-icons";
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
