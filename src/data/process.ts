import React from "react";
import { FiTarget, FiRepeat, FiZap } from "react-icons/fi";
import type { Locale } from "@/i18n/config";

export interface ScrumStep {
  number: string;
  title: string;
  icon: React.ElementType;
  description: string;
  color: string;
}

type Localized = Record<Locale, string>;

interface RawScrumStep extends Omit<ScrumStep, "title" | "description"> {
  title: Localized;
  description: Localized;
}

const rawScrumSteps: RawScrumStep[] = [
  {
    number: "01",
    title: { es: "Alcance y prioridades", en: "Scope & priorities" },
    icon: FiTarget,
    description: {
      es: "Bajamos tu idea a tierra y ordenamos cada funcionalidad según lo que aporta más valor desde el día uno, sin inflar el presupuesto ni los tiempos.",
      en: "We bring your idea down to earth and prioritize each feature by the value it delivers from day one, without inflating budget or timelines.",
    },
    color: "from-blue-500/20 to-primary/20",
  },
  {
    number: "02",
    title: { es: "Sprints de 2 semanas", en: "2-week sprints" },
    icon: FiRepeat,
    description: {
      es: "Avanzamos en ciclos cortos de 14 días. En lugar de esperar meses a ciegas, recibes partes reales y funcionales que puedes tocar y probar.",
      en: "We move in short 14-day cycles. Instead of waiting months in the dark, you get real, working pieces you can touch and test.",
    },
    color: "from-primary/20 to-emerald-500/20",
  },
  {
    number: "03",
    title: { es: "Revisión y ajustes", en: "Review & adjustments" },
    icon: FiZap,
    description: {
      es: "Al cerrar cada sprint validamos juntos lo construido, corregimos el rumbo a tiempo y pulimos detalles antes de avanzar al siguiente bloque.",
      en: "At the end of each sprint we validate what was built together, correct course in time, and polish details before moving to the next block.",
    },
    color: "from-emerald-500/20 to-primary/20",
  },
];

export function getScrumSteps(locale: Locale): ScrumStep[] {
  return rawScrumSteps.map((step) => ({
    ...step,
    title: step.title[locale],
    description: step.description[locale],
  }));
}

