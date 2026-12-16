"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { useI18n } from "@/i18n/LocaleProvider";

interface PerspectiveGalleryProps {
  projects: Project[];
  onOpenModal: (project: Project) => void;
  showHeader?: boolean;
  embedded?: boolean;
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
    suppressUntil: 0,
  });

  const count = projects.length;
  const clamp = useCallback(
    (n: number) => Math.max(0, Math.min(count - 1, n)),
    [count],
  );

  const go = useCallback(
    (dir: number) => {
      setActiveIndex((prev) => clamp(prev + dir));
    },
    [clamp],
  );

  useEffect(() => {
    setActiveIndex((prev) => clamp(prev));
  }, [clamp]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;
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
      suppressUntil: dragRef.current.suppressUntil,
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
    if (dragRef.current.moved && Math.abs(dx) > 45) {
      go(dx < 0 ? 1 : -1);
      dragRef.current.suppressUntil = Date.now() + 350;
    }
    dragRef.current.dragging = false;
    dragRef.current.moved = false;
  };

  const onStripPointerCancel = () => {
    dragRef.current.dragging = false;
    dragRef.current.moved = false;
  };

  if (!count) return null;
  const active = projects[activeIndex];

  return (
    <section
      className={
        embedded
          ? "relative w-full overflow-visible"
          : "relative w-full overflow-hidden bg-[#0B0D0C] px-4 pb-10 pt-16 sm:px-6 md:pb-14 md:pt-20"
      }
    >
      {!embedded && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_15%,rgba(46,204,112,0.12),transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/50 to-transparent"
          />
        </>
      )}

      {showHeader && (
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.35em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {dict.portfolioPage.badge}
          </span>
          <h2 className="text-4xl font-semibold tracking-tight leading-[1.08] text-white sm:text-5xl md:text-6xl">
            {dict.portfolioPage.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm font-light text-white/45 sm:text-base">
            {dict.portfolioPage.subtitle}
          </p>
        </div>
      )}

      <div className={`relative z-10 mx-auto w-full max-w-6xl ${showHeader ? "mt-10 md:mt-14" : ""}`}>
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-20 items-center md:flex">
          <button
            type="button"
            aria-label="Proyecto anterior"
            onClick={() => go(-1)}
            className="group pointer-events-auto ml-1 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 shadow-[0_8px_24px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-emerald-500/15 hover:text-white hover:shadow-[0_0_20px_rgba(16,185,129,0.25)] active:scale-95 disabled:pointer-events-none disabled:opacity-30"
            disabled={activeIndex === 0}
          >
            <ChevronLeft className="h-5 w-5 transition-transform duration-300 ease-out group-hover:-translate-x-0.5" strokeWidth={1.75} />
          </button>
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-20 items-center justify-end md:flex">
          <button
            type="button"
            aria-label="Proyecto siguiente"
            onClick={() => go(1)}
            className="group pointer-events-auto mr-1 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 shadow-[0_8px_24px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-emerald-500/15 hover:text-white hover:shadow-[0_0_20px_rgba(16,185,129,0.25)] active:scale-95 disabled:pointer-events-none disabled:opacity-30"
            disabled={activeIndex === count - 1}
          >
            <ChevronRight className="h-5 w-5 transition-transform duration-300 ease-out group-hover:translate-x-0.5" strokeWidth={1.75} />
          </button>
        </div>

        <div
          ref={stripRef}
          onPointerDown={onStripPointerDown}
          onPointerMove={onStripPointerMove}
          onPointerUp={onStripPointerUp}
          onPointerCancel={onStripPointerCancel}
          onPointerLeave={onStripPointerCancel}
          className="relative mx-auto flex h-[320px] w-full touch-pan-y select-none items-end justify-center sm:h-[400px] md:h-[440px]"
          style={{ perspective: "1200px" }}
        >
          {projects.map((project, index) => {
            const offset = index - activeIndex;
            const abs = Math.abs(offset);
            const isActive = offset === 0;
            const visible = abs <= 3;
            const translateX = offset * 165;
            const translateZ = -abs * 110;
            const rotateY = offset * -10;
            const scale = Math.max(0.68, 1 - abs * 0.1);
            const brightness = Math.max(0.28, 1 - abs * 0.24);
            const zIndex = 50 - abs;
            const y = abs * 10;

            return (
              <button
                type="button"
                key={project.title + index}
                onClick={() => {
                  if (dragRef.current.moved || Date.now() < dragRef.current.suppressUntil) return;
                  setActiveIndex(index);
                  onOpenModal(project);
                }}
                aria-label={`Ver proyecto ${project.title}`}
                aria-current={isActive ? "true" : undefined}
                style={{
                  transform: `translate3d(${translateX}px, ${y}px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  filter: `brightness(${brightness}) saturate(${isActive ? 1 : 0.75})`,
                  zIndex,
                  opacity: visible ? 1 : 0,
                  transition:
                    "transform 520ms cubic-bezier(0.22, 1, 0.36, 1), filter 450ms ease, opacity 350ms ease",
                }}
                className="group absolute bottom-0 h-[250px] w-[210px] origin-bottom overflow-hidden rounded-2xl border border-white/10 bg-[#141716] shadow-[0_30px_80px_rgba(0,0,0,0.55)] will-change-transform hover:border-primary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:h-[330px] sm:w-[280px] md:h-[370px] md:w-[320px]"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={project.img}
                    alt={project.title}
                    fill
                    draggable={false}
                    className="object-cover pointer-events-none"
                    sizes="(max-width: 640px) 210px, (max-width: 768px) 280px, 320px"
                    priority={index < 3}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/10" />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(ellipse 85% 70% at 50% 25%, rgba(46,204,112,0.28), transparent 72%)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 mix-blend-screen"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(46,204,112,0.18) 0%, transparent 42%, rgba(46,204,112,0.16) 100%)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-[0.12] mix-blend-overlay"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(125deg, rgba(255,255,255,0.35) 0px, rgba(255,255,255,0.35) 1px, transparent 1px, transparent 10px)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-primary/25"
                    style={{ boxShadow: "inset 0 0 0 1px rgba(46,204,112,0.28), 0 0 45px rgba(46,204,112,0.10)" }}
                  />
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.06] to-white/18" />
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <span className="inline-flex rounded-full border border-primary/25 bg-black/35 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {!embedded && (
          <div className="mx-auto mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Proyecto anterior"
              onClick={() => go(-1)}
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 shadow-[0_8px_24px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-emerald-500/15 hover:text-white hover:shadow-[0_0_20px_rgba(16,185,129,0.25)] active:scale-95 disabled:pointer-events-none disabled:opacity-30"
              disabled={activeIndex === 0}
            >
              <ChevronLeft className="h-5 w-5 transition-transform duration-300 ease-out group-hover:-translate-x-0.5" strokeWidth={1.75} />
            </button>
            <div className="flex gap-1.5">
              {projects.map((p, i) => (
                <button
                  key={p.title + i}
                  type="button"
                  aria-label={`Ir al proyecto ${i + 1}`}
                  onClick={() => setActiveIndex(i)}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    i === activeIndex ? "w-8 bg-primary" : "w-2 bg-white/15 hover:bg-white/35"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Proyecto siguiente"
              onClick={() => go(1)}
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 shadow-[0_8px_24px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-emerald-500/15 hover:text-white hover:shadow-[0_0_20px_rgba(16,185,129,0.25)] active:scale-95 disabled:pointer-events-none disabled:opacity-30"
              disabled={activeIndex === count - 1}
            >
              <ChevronRight className="h-5 w-5 transition-transform duration-300 ease-out group-hover:translate-x-0.5" strokeWidth={1.75} />
            </button>
          </div>
        )}
      </div>

      <div className="relative z-10 mx-auto mt-6 w-full max-w-5xl border-t border-white/10 px-1 pt-5 sm:mt-8">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 text-center sm:text-left">
            <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {active.title}
              <span className="text-primary">.</span>
            </h3>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-white/55 sm:mx-0 sm:text-base">
              {active.description}
            </p>
          </div>
          {!embedded && (
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                aria-label="Proyecto anterior"
                onClick={() => go(-1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/75 transition hover:border-primary/40 hover:text-primary disabled:opacity-30"
                disabled={activeIndex === 0}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Proyecto siguiente"
                onClick={() => go(1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/75 transition hover:border-primary/40 hover:text-primary disabled:opacity-30"
                disabled={activeIndex === count - 1}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
