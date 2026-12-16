# Documentación de cambios — `dev` vs `main`

Resumen de todo lo que introduce la rama `dev` respecto a `main`.

- **Rama base:** `main` (`2391936` — release 1.2.2)
- **Rama comparada:** `dev` (`6cb79c6` — release 1.3.0-beta.2)
- **Alcance:** 118 archivos, +5.283 / −2.515 líneas
- **Versiones:** 1.2.2 → 1.3.0-beta.2

Commits incluidos:

| Commit | Tipo | Descripción |
| --- | --- | --- |
| `405a184` | feat(ui) | Rediseño final de hero, equipo y portafolio |
| `f4a998e` | feat(home) | Parallax sutil entre secciones |
| `03d417c` | fix(metadata) | Favicon propio en SVG e ICO |
| `6c2bc60` | chore | Limpieza de assets, código muerto y optimización a WebP |
| `ae525e5` | feat | Rediseño UI: hero, contacto, equipo y portafolio |

---

## 1. Internacionalización (i18n) y ruteo

El cambio estructural más importante: el sitio pasó de rutas planas a **rutas localizadas `es` / `en`** con i18n propio (sin librerías externas).

**Nuevo:**

- `src/i18n/config.ts` — locales (`es`, `en`), `defaultLocale`, helpers `localizedHref`, `alternateLocale`.
- `src/i18n/LocaleProvider.tsx` — contexto React con `locale` + diccionario; bloquea el arrastre de imágenes.
- `src/i18n/dictionaries.ts` — diccionarios ES/EN (≈638 líneas).
- `src/proxy.ts` — middleware que redirige cualquier ruta sin idioma a `/es`.

**Reestructuración de rutas** (`src/app/*` → `src/app/[locale]/*`):

- Movidas a `[locale]`: `page.tsx` (home), `layout.tsx`, `portfolio`, `team`, `contact`, `servicios`, `landingexpress`.
- Eliminadas las versiones antiguas sin locale (`src/app/page.tsx`, `layout.tsx`, `contact/`, `portfolio/`, `servicios/`, `team/`).

---

## 2. Home (`/es`, `/en`)

- **`Hero.tsx` reescrito** (≈805 líneas): nuevo hero con fondo WebGL y animaciones.
- **`NeuralVortexCanvas.tsx`** (nuevo): canvas Three.js para el fondo animado del hero.
- **`StudioIntro.tsx`** (nuevo): sección de introducción del estudio.
- **`Process.tsx`** rediseñado: proceso de trabajo tipo Scrum con pasos e imágenes propias.
- **`Services.tsx`** rediseñado: nueva grilla/estilos de servicios.
- **`Portfolio.tsx`** ajustado para el nuevo diseño.
- **`ParallaxSection` + CSS scroll-driven**: parallax entre secciones con `animation-timeline: view()`, desactivado con `prefers-reduced-motion: reduce`.
- **`TechCarousel.tsx`** actualizado.
- **Eliminado `Testimony.tsx`** y `src/data/testimonies.ts` (sección de testimonios retirada).

Nuevas animaciones en `globals.css`: `hero-gradient`, `hero-rise`, `hero-glow`, `text-glow`, `servicios-drift`, `parallax-layer-shift`.

---

## 3. Portafolio (`/:locale/portfolio`)

- **`PerspectiveGallery.tsx`** (nuevo, ≈336 líneas): galería con perspectiva para los proyectos.
- **`ProjectModal.tsx`** ampliado (de ~116 a ~141 líneas de diff): modal de detalle de proyecto.
- **`ProjectBackgrounds.tsx`** y **`ProjectPanel.tsx`** eliminados (código muerto).
- **`src/data/portfolio.ts`**: proyectos con contenido bilingüe (`title`/descripción por locale) y previews en WebP.

---

## 4. Equipo (`/:locale/team`)

- **`TeamProfileCards.tsx`** (nuevo, ≈394 líneas): tarjetas de perfil del equipo.
- **`DraggableTeamCards.tsx`** (nuevo): tarjetas arrastrables.
- **`TeamVideoBackground.tsx`** (nuevo): fondo de video para la sección de equipo.
- **`src/data/team.ts`**: datos actualizados e imágenes de cada integrante (incluye `enzo.jpeg`).

---

## 5. Contacto (`/:locale/contact`)

- **`ProfessionalContactForm.tsx`** reescrito (≈374 líneas de diff): nueva experiencia de formulario.
- Se mantiene el envío de correos con **Resend** mediante `src/app/actions/*`.
- **Eliminados** `src/components/email/ProjectInquiryEmail.tsx` y `WelcomeEmail.tsx` (plantillas de email obsoletas).

---

## 6. Componentes UI nuevos

| Componente | Uso |
| --- | --- |
| `ui/MagicCard.tsx` | Tarjeta con efecto visual interactivo |
| `ui/CircleArrowButton.tsx` | Botón circular con flecha |
| `ui/ParallaxSection.tsx` | Contenedor de parallax reutilizable |
| `ui/GreenFeatureCard.tsx` | Tarjeta de feature (ampliada ~125 líneas) |
| `ui/CamaleonLoader.tsx` | Loader de marca |

---

## 7. Landing Express (`/:locale/landingexpress`)

- `TemplatesCatalog.tsx` y `TemplatePreviewModal.tsx` ajustados.
- `src/data/templatesData.ts` actualizado con previews en WebP.

---

## 8. Assets

**Nuevos:**

- Iconos de app: `icons/app-icon.png`, `icons/logo-camaleon-redondo-negro.webp`, `src/app/icon.png`.
- Tarjetas de proceso: `images/cards-proceso/*.webp` (5 paletas).
- Fondos: `images/fondo/*.webp` (home portafolio, servicios, versiones mobile).
- Footer: `images/footer/*.webp` + versión móvil.
- Equipo: camaleones temáticos, `historia-v2.webp`, `neo-cuaderno.webp`, `fondo-apartado-de-equipo.webm`, `enzo.jpeg`.
- Contacto: `images/contacto/camaleon-contacto.webp`.

**Optimización / limpieza** (PNG → WebP, ~25 MB menos):

- Previews de proyectos (`neo`, `mundoanime`, `lynxbio`, `upiti`) migradas a WebP.
- Templates `template-01/02/03` migradas a WebP.
- Eliminados: `hero/Mockup_hero.png`, `videos/Herocamaleon.webm`, `icons/LogoWeb.svg`, `icons/Logowebjunto.png`.

---

## 9. Datos localizados

`src/data/*` migrados a contenido bilingüe (`Localized = { es, en }`):

- `portfolio.ts`, `services.ts`, `process.ts`, `team.ts`, `templatesData.ts`.

---

## 10. Configuración y dependencias

- `next.config.ts`: la raíz de Turbopack ahora usa `path.resolve(process.cwd())`.
- `.gitignore`: ignora `*.log` y `.next-dev.log`.
- **Dependencias eliminadas:** `tailwindcss-animate` y `babel-plugin-react-compiler`.
- `README.md` reescrito por completo: stack, requisitos, variables de entorno, scripts, rutas, estructura y notas.

---

## 11. Eliminado en total

**Páginas (reemplazadas por `[locale]`):** `src/app/{page,layout,contact/page,portfolio/page,servicios/page,team/page}`.

**Componentes:**

- `home/Testimony.tsx`
- `portfolio/ProjectBackgrounds.tsx`
- `portfolio/ProjectPanel.tsx`
- `email/ProjectInquiryEmail.tsx`
- `email/WelcomeEmail.tsx`

**Datos:** `src/data/testimonies.ts`.

---

## Resumen ejecutivo

`dev` transforma el sitio en una aplicación **bilingüe (ES/EN)** con rutas localizadas, rediseña por completo **hero, home, portafolio, equipo y contacto**, introduce varios **componentes UI nuevos** (parallax, tarjetas, loader, galería en perspectiva), migra los datos a formato bilingüe y optimiza todos los assets pesados a **WebP**, además de limpiar componentes y dependencias sin uso.
