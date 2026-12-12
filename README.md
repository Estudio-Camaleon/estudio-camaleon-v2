# Estudio Camaleón v2

Sitio web corporativo de **Estudio Camaleón**: estudio de desarrollo de software y diseño digital. Incluye home con animaciones, portafolio de proyectos, servicios, equipo, formulario de contacto y una landing de captación.

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19**
- **TypeScript** estricto
- **Tailwind CSS v4** (`@tailwindcss/postcss`)
- **Framer Motion** y **GSAP** para animaciones
- **Resend** para el envío de correos del formulario
- **Three.js** para el fondo WebGL del hero

## Requisitos

- Node.js 20+ (probado con Node 24)
- npm

## Instalación

```bash
npm install
```

Crea un archivo `.env.local` en la raíz con:

| Variable | Obligatoria | Descripción |
| --- | --- | --- |
| `RESEND_API_KEY` | Sí | API key de [Resend](https://resend.com) para enviar correos. |
| `SEND_FROM_EMAIL` | Sí | Remitente verificado en Resend (ej. `contacto@estudiocamaleon.com`). |
| `CONTACT_EMAIL` | No | Destinatario de las consultas. Por defecto `estudiocamaleontuc@gmail.com`. |

```bash
npm run dev
```

Abre <http://localhost:3000> (redirige a `/es`).

## Scripts

| Script | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con Turbopack. |
| `npm run build` | Build de producción. |
| `npm run start` | Sirve el build de producción. |
| `npm run lint` | ESLint. |
| `npm run typecheck` | Verificación de tipos (`tsc --noEmit`). |
| `npm run impecable` | `lint` + `typecheck`. |
| `npm run analyze` | Build con análisis de bundles (`ANALYZE=true`). |
| `npm run clean` | Elimina `.next`. |

## Rutas

| Ruta | Página |
| --- | --- |
| `/:locale` | Home |
| `/:locale/servicios` | Servicios |
| `/:locale/portfolio` | Portafolio |
| `/:locale/team` | Equipo |
| `/:locale/contact` | Contacto |
| `/:locale/landingexpress` | Landing Express |

`locale` es `es` o `en`. `src/proxy.ts` redirige cualquier ruta sin idioma a `/es`.

## Estructura

```
src/
├─ app/
│  ├─ [locale]/        Rutas localizadas (es/en)
│  ├─ actions/         Server Actions (envío de emails, reviews)
│  ├─ globals.css      Estilos globales y animaciones
│  └─ icon.svg         Favicon
├─ components/
│  ├─ contact/  home/  landingexpress/  layout/
│  ├─ portfolio/  team/  ui/  email/
├─ data/               Contenido estático (portafolio, servicios, proceso, equipo, templates)
├─ hooks/              Hooks reutilizables
├─ i18n/               Configuración y diccionarios es/en
└─ styles/             Utilidades de estilos
public/                Assets estáticos (imágenes WebP, fuentes, iconos, videos)
```

## Notas

- **i18n** propio, sin dependencias externas: diccionarios en `src/i18n/dictionaries.ts` y contexto en `LocaleProvider`.
- **Parallax** de la home con animaciones CSS scroll-driven (`animation-timeline: view()`); se desactiva con `prefers-reduced-motion: reduce`.
- Las imágenes de portafolio y templates están en **WebP** para reducir peso.
- Las tarjetas del portfolio se definen en `src/data/portfolio.ts`.
