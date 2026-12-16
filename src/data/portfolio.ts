import type { Locale } from "@/i18n/config";

export interface Project {
  title: string;
  description: string;
  category: string;
  img: string;
  imgLaptop: string;
  imgMobile: string;
  link: string;
  repo?: string;
  status: "completed" | "development";
  bgType: "aurora" | "none";
  bgColor: string;
  stack: string[];
}

type Localized = Record<Locale, string>;

interface RawProject {
  title: Localized;
  description: Localized;
  category: Localized;
  img: string;
  imgLaptop: string;
  imgMobile: string;
  link: string;
  repo?: string;
  status: "completed" | "development";
  bgType: "aurora" | "none";
  bgColor: string;
  stack: string[];
}

const rawPortfolioData: RawProject[] = [
  {
    title: {
      es: "NEO — Plataforma Gastronómica",
      en: "NEO — Restaurant Platform",
    },
    description: {
      es: "Plataforma SaaS para restaurantes: men\u00FA digital, gesti\u00F3n de pedidos en tiempo real, cobros con Mercado Pago y panel de administraci\u00F3n en un solo lugar.",
      en: "SaaS platform for restaurants: digital menu, real-time order management, Mercado Pago payments, and an admin panel in one place.",
    },
    category: { es: "SaaS / Gastronomía", en: "SaaS / Food & Dining" },
    img: "/images/proyectos/covers/Neo_portada.webp",
    imgLaptop:
      "/images/proyectos/preview/neo/desktop/neo-gastronomia-deskopt.webp",
    imgMobile: "/images/proyectos/preview/neo/mobile/neo-gastronomia-movil.webp",
    stack: ["Next.js", "TypeScript", "Mercado Pago", "Dashboard"],
    link: "",
    repo: "https://github.com/Estudio-Camaleon/Neo-Gastronomia",
    status: "development",
    bgType: "aurora",
    bgColor: "#10B981",
  },
  {
    title: {
      es: "Mundo Anime Tucumán",
      en: "Mundo Anime Tucumán",
    },
    description: {
      es: "Sitio oficial del evento con informaci\u00F3n, artistas y actividades, m\u00E1s una galer\u00EDa y un panel de administraci\u00F3n para gestionar el contenido.",
      en: "Official event website with information, artists, and activities, plus a gallery and an admin panel to manage content.",
    },
    category: { es: "Web App / Eventos", en: "Web App / Events" },
    img: "/images/proyectos/covers/MundoAnimeTucumanPortada.webp",
    imgLaptop:
      "/images/proyectos/preview/mundoanime/desktop/DesktopMundoAnime.webp",
    imgMobile:
      "/images/proyectos/preview/mundoanime/mobile/MobileMundoAnime.webp",
    stack: ["Next.js", "React", "TypeScript", "CMS"],
    link: "https://mundoanimeok.com.ar",
    repo: "https://github.com/Estudio-Camaleon/MAT-frontend",
    status: "completed",
    bgType: "aurora",
    bgColor: "#a09d96",
  },
  {
    title: {
      es: "LynxBio",
      en: "LynxBio",
    },
    description: {
      es: "Plataforma link-in-bio para crear una p\u00E1gina personal con enlaces y perfil, con un panel de edici\u00F3n simple de arrastrar y soltar.",
      en: "Link-in-bio platform for building a personal page with links and profile, featuring a simple drag-and-drop editor.",
    },
    category: { es: "SaaS / Link-in-Bio", en: "SaaS / Link-in-Bio" },
    img: "/images/proyectos/covers/LynxbioPortada.webp",
    imgLaptop: "/images/proyectos/preview/lynxbio/desktop/DesktopLynxBio.webp",
    imgMobile: "/images/proyectos/preview/lynxbio/mobile/MobileLynxBio.webp",
    stack: ["Next.js", "TypeScript", "Drag & Drop", "SaaS"],
    link: "",
    repo: "https://github.com/LynxWiLd/Frontend-LynxBio",
    status: "development",
    bgType: "aurora",
    bgColor: "#3B82F6",
  },
  {
    title: {
      es: "Upiti",
      en: "Upiti",
    },
    description: {
      es: "Tienda online con experiencia dark: publicaci\u00F3n de productos, compras, rese\u00F1as y autenticaci\u00F3n de usuarios en una interfaz \u00E1gil.",
      en: "Online store with a dark experience: product publishing, purchases, reviews, and user authentication in a fast interface.",
    },
    category: { es: "E-commerce", en: "E-commerce" },
    img: "/images/proyectos/covers/Portada_Upiti_portfolio.webp",
    imgLaptop: "/images/proyectos/preview/upiti/desktop/DesktopUpiti.webp",
    imgMobile: "/images/proyectos/preview/upiti/mobile/MobileUpiti.webp",
    stack: ["Next.js", "E-commerce", "Auth", "Dashboard"],
    link: "",
    repo: "https://github.com/Estudio-Camaleon/tienda-upiti",
    status: "completed",
    bgType: "aurora",
    bgColor: "#ec335b",
  },
  {
    title: {
      es: "Mandarina Store Tuc",
      en: "Mandarina Store Tuc",
    },
    description: {
      es: "Tienda online de stickers, agendas y planners con carrito de compras, checkout directo por WhatsApp y panel de administraci\u00F3n.",
      en: "Online store for stickers, agendas, and planners with shopping cart, direct WhatsApp checkout, and an admin panel.",
    },
    category: { es: "E-commerce", en: "E-commerce" },
    img: "/images/proyectos/covers/Mandarina_portada_portfolio.webp",
    imgLaptop: "",
    imgMobile: "",
    stack: ["Next.js", "E-commerce", "WhatsApp Checkout", "Dashboard"],
    link: "",
    repo: "https://github.com/Estudio-Camaleon/mandarinastoretuc",
    status: "development",
    bgType: "aurora",
    bgColor: "#f59e0b",
  },
];

export function getPortfolioData(locale: Locale): Project[] {
  return rawPortfolioData.map((project) => ({
    ...project,
    title: project.title[locale],
    description: project.description[locale],
    category: project.category[locale],
  }));
}
