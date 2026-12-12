import type { Locale } from "@/i18n/config";

export type IconName =
  | "landing"
  | "management"
  | "institutional"
  | "multipage"
  | "ecommerce"
  | "custom";

export interface Service {
  title: string;
  description: string;
  icon: IconName;
}

type Localized = Record<Locale, string>;

interface RawService {
  title: Localized;
  description: Localized;
  icon: IconName;
}

const rawServicesData: RawService[] = [
  {
    title: { es: "Landing Page", en: "Landing Page" },
    description: {
      es: "Páginas de alto impacto pensadas para convertir visitas en consultas y ventas.",
      en: "High-impact pages designed to turn visits into inquiries and sales.",
    },
    icon: "landing",
  },
  {
    title: { es: "Sistemas de Gestión", en: "Management Systems" },
    description: {
      es: "Plataformas internas para organizar operaciones, procesos y datos de tu negocio.",
      en: "Internal platforms to organize your business operations, processes and data.",
    },
    icon: "management",
  },
  {
    title: { es: "Web Institucional", en: "Corporate Website" },
    description: {
      es: "Sitios elegantes para presentar tu marca, servicios, trayectoria y medios de contacto.",
      en: "Elegant sites to present your brand, services, track record and contact channels.",
    },
    icon: "institutional",
  },
  {
    title: { es: "Web Multipágina", en: "Multi-page Website" },
    description: {
      es: "Estructuras completas para proyectos que necesitan varias secciones o áreas de contenido.",
      en: "Complete structures for projects that need multiple sections or content areas.",
    },
    icon: "multipage",
  },
  {
    title: { es: "Ecommerce", en: "E-commerce" },
    description: {
      es: "Tiendas online preparadas para mostrar productos, vender y gestionar pedidos.",
      en: "Online stores ready to showcase products, sell and manage orders.",
    },
    icon: "ecommerce",
  },
  {
    title: { es: "Proyectos Personalizados", en: "Custom Projects" },
    description: {
      es: "Desarrollos a medida según la necesidad concreta de tu marca, equipo o negocio.",
      en: "Custom builds tailored to the specific needs of your brand, team or business.",
    },
    icon: "custom",
  },
];

export function getServicesData(locale: Locale): Service[] {
  return rawServicesData.map((service) => ({
    ...service,
    title: service.title[locale],
    description: service.description[locale],
  }));
}
