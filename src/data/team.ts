import type { Locale } from "@/i18n/config";

export interface TeamMember {
  name: string;
  role: string;
  specialty: string;
  image: string;
  links: {
    github?: string;
    linkedin?: string;
    email?: string;
  };
}

type Localized = Record<Locale, string>;

interface RawTeamMember extends Omit<TeamMember, "role" | "specialty"> {
  role: Localized;
  specialty: Localized;
}

const rawTeamData: RawTeamMember[] = [
  {
    name: "Facundo Vera",
    role: {
      es: "Programador Full-Stack",
      en: "Full-Stack Developer",
    },
    specialty: { es: "Frontend UI/UX", en: "Frontend UI/UX" },
    image: "/images/team/Facundo.webp",
    links: {
      github: "https://github.com/LynxWiLd",
      linkedin: "https://www.linkedin.com/in/vera-facundo/",
      email: "facundovera647@gmail.com",
    },
  },
  {
    name: "Nicolás Moya",
    role: {
      es: "Programador Full-Stack",
      en: "Full-Stack Developer",
    },
    specialty: { es: "Backend", en: "Backend" },
    image: "/images/team/Nicolas.webp",
    links: {
      github: "https://github.com/Niconeta",
      linkedin: "https://www.linkedin.com/in/nicol%C3%A1smoya7991/",
      email: "moyanico044@gmail.com",
    },
  },
  {
    name: "Maximiliano Figueroa",
    role: {
      es: "Diseñador Multimedial",
      en: "Multimedia Designer",
    },
    specialty: {
      es: "Soluciones visuales y entornos digitales.",
      en: "Visual solutions and digital environments.",
    },
    image: "/images/team/Maxi.webp",
    links: {
      linkedin:
        "https://www.linkedin.com/in/luis-maximiliano-figueroa-a6a6792b4/",
      email: "luismaximilianof@gmail.com",
    },
  },
  {
    name: "Darío Atencio",
    role: {
      es: "Project Marketing y Scrum",
      en: "Project Marketing & Scrum",
    },
    specialty: {
      es: "Estrategia y Marketing.",
      en: "Strategy and Marketing.",
    },
    image: "/images/team/Dario.webp",
    links: {
      linkedin: "https://www.linkedin.com/in/darioate13/",
      email: "darioatencio23@gmail.com",
    },
  },
  {
    name: "Enzo Gonzales",
    role: {
      es: "Programador Full-Stack",
      en: "Full-Stack Developer",
    },
    specialty: { es: "Desarrollo Full-Stack", en: "Full-Stack Development" },
    image: "/images/team/enzo.jpeg",
    links: {},
  },
];

export function getTeamData(locale: Locale): TeamMember[] {
  return rawTeamData.map((member) => ({
    ...member,
    role: member.role[locale],
    specialty: member.specialty[locale],
  }));
}

export const teamData: TeamMember[] = getTeamData("es");
