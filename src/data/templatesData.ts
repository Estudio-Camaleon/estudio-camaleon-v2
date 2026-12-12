import type { Locale } from "@/i18n/config";

export interface Template {
  id: number;
  title: string;
  tag: string;
  image: string;
  demoUrl?: string;
  description: string;
  features: string[];
}

type Localized = Record<Locale, string>;
type LocalizedArray = Record<Locale, string[]>;

interface RawTemplate extends Omit<Template, "title" | "tag" | "description" | "features"> {
  title: Localized;
  tag: Localized;
  description: Localized;
  features: LocalizedArray;
}

const rawTemplatesData: RawTemplate[] = [
  {
    id: 1,
    title: {
      es: "Plantilla 01 — Corporativa & Servicios",
      en: "Template 01 — Corporate & Services",
    },
    tag: { es: "Alta Conversión", en: "High Conversion" },
    image: "/images/templates/template-01.webp",
    demoUrl: "https://example-templates-02.netlify.app/",
    description: {
      es: "Estructura limpia y corporativa con secciones enfocadas en transmitir autoridad, optimizar embudos de captura y presentar servicios de manera minimalista.",
      en: "Clean, corporate structure with sections focused on conveying authority, optimizing capture funnels and presenting services in a minimalist way.",
    },
    features: {
      es: ["Hero con Video/Glow", "Grid de Beneficios", "Sección de Pasos"],
      en: ["Hero with Video/Glow", "Benefits Grid", "Steps Section"],
    },
  },
  {
    id: 2,
    title: {
      es: "Plantilla 02 — E-Commerce Express",
      en: "Template 02 — E-Commerce Express",
    },
    tag: { es: "Ventas Rápidas", en: "Fast Sales" },
    image: "/images/templates/template-02.webp",
    demoUrl: "https://example-templates-03.netlify.app/",
    description: {
      es: "Catálogo ágil diseñado para destacar productos estrella, integrar botones de acción directos a WhatsApp y maximizar la tasa de conversión móvil.",
      en: "Agile catalog designed to highlight star products, integrate direct-to-WhatsApp action buttons and maximize mobile conversion rate.",
    },
    features: {
      es: ["Checkout Directo", "Galería Interactiva", "Filtros Rápidos"],
      en: ["Direct Checkout", "Interactive Gallery", "Quick Filters"],
    },
  },
  {
    id: 3,
    title: {
      es: "Plantilla 03 — Portfolio Creativo",
      en: "Template 03 — Creative Portfolio",
    },
    tag: { es: "Diseño Premium", en: "Premium Design" },
    image: "/images/templates/template-03.webp",
    demoUrl: "https://example-templates-04.netlify.app/",
    description: {
      es: "Layout de alto impacto visual y tipográfico, ideal para agencias, profesionales independientes o creadores que buscan un portafolio asimétrico elegante.",
      en: "High-impact visual and typographic layout, ideal for agencies, freelancers or creators looking for an elegant asymmetric portfolio.",
    },
    features: {
      es: ["Inversión de Grids", "Fondo Dinámico", "Soporte de Video"],
      en: ["Inverted Grids", "Dynamic Background", "Video Support"],
    },
  },
];

export function getTemplatesData(locale: Locale): Template[] {
  return rawTemplatesData.map((template) => ({
    ...template,
    title: template.title[locale],
    tag: template.tag[locale],
    description: template.description[locale],
    features: template.features[locale],
  }));
}

export const templatesData: Template[] = getTemplatesData("es");
