"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import type { Project } from "@/data/portfolio";
import { useI18n } from "@/i18n/LocaleProvider";

interface PerspectiveGalleryProps {
  projects: Project[];
  onOpenModal: (project: Project) => void;
  showHeader?: boolean;
  embedded?: boolean;
}

const isValidUrl = (url?: string) => {
  if (!url || url.trim() === "" || url === "#") return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

const stageVars = {
  "--g1": "clamp(160px, 21vw, 285px)",
  "--g2": "clamp(260px, 31vw, 380px)",
} as React.CSSProperties;

function cardStyle(offset: number): React.CSSProperties {
  const abs = Math.abs(offset);
  const dir = Math.sign(offset);

  if (abs === 0) {
    return {
      transform: "translate(-50%, -50%) translate3d(0, 0, 0)",
      opacity: 1,
      zIndex: 40,
      filter: "brightness(1) saturate(1)",
    };
  }

  if (abs === 1) {
    return {
      transform: `translate(-50%, -50%) translate3d(calc(${dir} * var(--g1)), 10px, -80px) rotateY(${dir * -14}deg) scale(0.84)`,
      opacity: 0.92,
      zIndex: 30,
      filter: "brightness(0.72) saturate(0.85)",
    };
  }

  if (abs === 2) {
    return {
      transform: `translate(-50%, -50%) translate3d(calc(${dir} * var(--g2)), 22px, -180px) rotateY(${dir * -20}deg) scale(0.68)`,
      opacity: 0.55,
      zIndex: 20,
      filter: "brightness(0.55) saturate(0.7)",
    };
  }

  return {
    transform: `translate(-50%, -50%) translate3d(calc(${dir} * var(--g2)), 22px, -260px) rotateY(${dir * -22}deg) scale(0.56)`,
    opacity: 0,
    zIndex: 10,
    filter: "brightness(0.45) saturate(0.6)",
    pointerEvents: "none",
  };
}

export default function PerspectiveGallery({
  projects,
  onOpenModal,
  showHeader = true,
  embedded = false,
}: PerspectiveGalleryProps) {
  const { dict } = useI18n();
  const [activeIndex, setActiveIndex] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    startX: 0,
    startY: 0,
    dragging: false,
    moved: false,
    suppressClick: false,
  });

  const count = projects.length;
  const clamp = useCallback(
    (n: number) => Math.max(0, Math.min(count - 1, n)),
    [count],
  );
  const activeIndexSafe = clamp(activeIndex);

  const go = useCallback(
    (dir: number) => {
      if (count === 0) return;
      setActiveIndex((prev) => (clamp(prev) + dir + count) % count);
    },
    [clamp, count],
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      )
        return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [go]);

  const onStripPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      dragging: true,
      moved: false,
      suppressClick: dragRef.current.suppressClick,
    };
  };

  const onStripPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.dragging) return;
    const dx = Math.abs(e.clientX - dragRef.current.startX);
    const dy = Math.abs(e.clientY - dragRef.current.startY);
    if (dx > 10 && dx > dy) dragRef.current.moved = true;
  };

  const onStripPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.dragging) return;
    const dx = e.clientX - dragRef.current.startX;
    if (dragRef.current.moved) {
      dragRef.current.suppressClick = true;
      window.setTimeout(() => {
        dragRef.current.suppressClick = false;
      }, 0);
      if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
    }
    dragRef.current.dragging = false;
    dragRef.current.moved = false;
  };

  const onStripPointerCancel = () => {
    dragRef.current.dragging = false;
    dragRef.current.moved = false;
  };

  const handleCardClick = (index: number, project: Project) => {
    if (dragRef.current.moved || dragRef.current.suppressClick) return;
    if (index === activeIndexSafe) {
      onOpenModal(project);
    } else {
      setActiveIndex(index);
    }
  };

  if (!count) return null;
  const active = projects[activeIndexSafe];
  const hasLiveDemo = isValidUrl(active.link);
  const activeNumber = String(activeIndexSafe + 1).padStart(2, "0");
  const totalNumber = String(count).padStart(2, "0");

  return (
    <section
      className={
        embedded
          ? "relative w-full"
          : "relative w-full overflow-x-clip bg-[#0B0D0C] px-5 pb-16 pt-8 sm:px-8 md:pb-20 md:pt-10"
      }
    >
      {!embedded && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_15%,rgba(46,204,112,0.1),transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/40 to-transparent"
          />
        </>
      )}

      {showHeader && (
        <div className="relative z-10 mx-auto mb-8 max-w-3xl text-center md:mb-10">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.35em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {dict.portfolioPage.badge}
          </span>
          <h2 className="text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
            {dict.portfolioPage.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm font-light text-white/45 sm:text-base">
            {dict.portfolioPage.subtitle}
          </p>
        </div>
      )}

      {/* Controles + escenario del carrusel */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] items-center justify-center gap-3 md:gap-6">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={dict.portfolioPage.previous}
          className="group hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/70 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:flex"
        >
          <ChevronLeft
            className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5"
            strokeWidth={1.75}
          />
        </button>

        <div
          ref={stripRef}
          onPointerDown={onStripPointerDown}
          onPointerMove={onStripPointerMove}
          onPointerUp={onStripPointerUp}
          onPointerCancel={onStripPointerCancel}
          onPointerLeave={onStripPointerCancel}
          style={stageVars}
          className="relative h-[250px] w-full max-w-[1080px] touch-pan-y select-none sm:h-[290px] md:h-[320px] lg:h-[340px]"
        >
          {/* Resplandor radial adaptado al proyecto activo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[420px] w-[820px] max-w-[96vw] -translate-x-1/2 -translate-y-1/2"
          >
            {projects.map((project, index) => (
              <div
                key={project.title + index}
                className="absolute inset-0 transition-opacity duration-700 ease-out"
                style={{
                  opacity: index === activeIndexSafe ? 1 : 0,
                  background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${project.bgColor}38 0%, ${project.bgColor}12 42%, transparent 72%)`,
                }}
              />
            ))}
          </div>

          <div
            className="relative h-full w-full"
            style={{ perspective: "1400px" }}
          >
            {projects.map((project, index) => {
              const rawOffset = index - activeIndexSafe;
              const half = count / 2;
              let signedOffset = rawOffset;
              if (rawOffset > half) signedOffset = rawOffset - count;
              else if (rawOffset < -half) signedOffset = rawOffset + count;

              const abs = Math.abs(signedOffset);
              const isActive = abs === 0;
              const visible = abs <= 2;

              return (
                <button
                  key={project.title + index}
                  type="button"
                  onClick={() => handleCardClick(index, project)}
                  aria-label={
                    isActive
                      ? `${dict.portfolioPage.viewProject}: ${project.title}`
                      : `${dict.portfolioPage.selectProject}: ${project.title}`
                  }
                  aria-current={isActive ? "true" : undefined}
                  aria-hidden={!visible}
                  tabIndex={visible ? 0 : -1}
                  draggable={false}
                  style={{
                    ...cardStyle(signedOffset),
                    borderColor: isActive
                      ? `${active.bgColor}80`
                      : "rgba(255,255,255,0.08)",
                    boxShadow: isActive
                      ? `0 30px 80px -24px ${active.bgColor}55, 0 0 0 1px ${active.bgColor}26`
                      : "0 24px 60px -30px rgba(0,0,0,0.8)",
                  }}
                  className="group absolute left-1/2 top-1/2 aspect-[16/10] w-[78vw] max-w-[320px] origin-center overflow-hidden rounded-2xl border bg-[#0b0f0d] text-left outline-none transition-[transform,opacity,filter,box-shadow,border-color] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform focus-visible:ring-2 focus-visible:ring-white/70 sm:w-[360px] sm:max-w-none md:w-[400px] lg:w-[420px]"
                >
                  <Image
                    src={project.img}
                    alt={project.title}
                    fill
                    draggable={false}
                    sizes="(max-width: 640px) 78vw, (max-width: 768px) 360px, (max-width: 1024px) 400px, 420px"
                    priority={index === 0}
                    className="pointer-events-none object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 mix-blend-screen"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(46,204,112,0.10) 0%, transparent 40%, rgba(46,204,112,0.08) 100%)",
                    }}
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                    <div className="min-w-0">
                      <p className="truncate text-[9px] font-semibold uppercase tracking-[0.22em] text-white/60 sm:text-[10px]">
                        {project.category}
                      </p>
                      <p className="mt-1 truncate text-sm font-bold tracking-tight text-white sm:text-base">
                        {project.title}
                      </p>
                    </div>
                    {isActive && (
                      <span
                        className="hidden shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white sm:inline-flex"
                        style={{
                          borderColor: `${active.bgColor}55`,
                          backgroundColor: `${active.bgColor}22`,
                        }}
                      >
                        {dict.portfolioPage.viewProject}
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label={dict.portfolioPage.next}
          className="group hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/70 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:flex"
        >
          <ChevronRight
            className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5"
            strokeWidth={1.75}
          />
        </button>
      </div>

      {/* Bloque de detalle en 2 columnas */}
      <div className="relative z-10 mx-auto mt-7 w-full max-w-[1180px] md:mt-8">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#070b09]/80 p-4 backdrop-blur-sm sm:p-5 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-8 lg:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full opacity-20 transition-all duration-700"
            style={{
              background: `radial-gradient(circle, ${active.bgColor}, transparent 68%)`,
            }}
          />

          {/* Mockup / tarjeta del proyecto activo */}
          <button
            type="button"
            onClick={() => onOpenModal(active)}
            aria-label={`${dict.portfolioPage.viewProject}: ${active.title}`}
            className="portfolio-detail-enter group relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0b0f0d] text-left outline-none transition-colors duration-300 hover:border-white/25 focus-visible:ring-2 focus-visible:ring-primary"
            key={`mockup-${active.title}`}
          >
            <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-2.5">
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span
                className="h-2 w-2 rounded-full transition-colors duration-500"
                style={{ backgroundColor: active.bgColor }}
              />
              <span className="ml-2 truncate rounded-md bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium tracking-wide text-white/35">
                {active.title}
              </span>
            </div>
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={active.img}
                alt={active.title}
                fill
                sizes="(min-width: 1024px) 560px, 92vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <span
                className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white/80 backdrop-blur-md transition-all duration-300 group-hover:border-white/35 group-hover:bg-black/60 group-hover:text-white"
                aria-hidden="true"
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </button>

          {/* Detalles del proyecto activo */}
          <div
            key={`details-${active.title}`}
            className="portfolio-detail-enter mt-5 flex min-w-0 flex-col lg:mt-0"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-white/85"
                style={{
                  borderColor: `${active.bgColor}55`,
                  backgroundColor: `${active.bgColor}14`,
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: active.bgColor }}
                />
                {active.category}
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">
                {active.status === "development"
                  ? dict.portfolioPage.inDevelopment
                  : dict.portfolioPage.live}
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl lg:text-[34px]">
              {active.title}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60 sm:text-[15px]">
              {active.description}
            </p>

            <div className="mt-5">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/35">
                {dict.portfolioPage.stackLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {active.stack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/65"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenModal(active)}
                className="group inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-bold text-black shadow-[0_14px_30px_-14px_rgba(0,0,0,0.8)] outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-white/70 active:translate-y-0"
                style={{ backgroundColor: active.bgColor }}
              >
                {dict.portfolioPage.viewProject}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>

              {hasLiveDemo && (
                <a
                  href={active.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 text-sm font-semibold text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  {dict.portfolioPage.viewDemo}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Contador e indicadores de progreso */}
      <div className="relative z-10 mx-auto mt-6 flex w-full max-w-[1180px] items-center justify-center gap-4 md:mt-7 md:gap-5">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={dict.portfolioPage.previous}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/70 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:hidden"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
        </button>

        <span className="shrink-0 font-mono text-xs tabular-nums tracking-[0.18em] text-white/40">
          <span className="font-bold text-white">{activeNumber}</span>
          {" / "}
          {totalNumber}
        </span>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {projects.map((project, index) => {
            const isActive = index === activeIndexSafe;
            return (
              <button
                key={project.title + index}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`${dict.portfolioPage.goTo}: ${project.title}`}
                aria-current={isActive ? "true" : undefined}
                className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-500 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                  isActive ? "w-10 sm:w-12" : "w-4 bg-white/15 hover:bg-white/30 sm:w-5"
                }`}
              >
                {isActive && (
                  <span
                    className="absolute inset-0 rounded-full transition-colors duration-500"
                    style={{ backgroundColor: project.bgColor }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label={dict.portfolioPage.next}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/70 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:hidden"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </div>
    </section>
  );
}
