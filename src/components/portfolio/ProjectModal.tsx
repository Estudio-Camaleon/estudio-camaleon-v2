"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import gsap from "gsap";
import { Monitor, Smartphone, ArrowLeft, ExternalLink } from "lucide-react";
import { useI18n } from "@/i18n/LocaleProvider";

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: {
    title: string;
    description: string;
    imgLaptop?: string;
    imgMobile?: string;
    link: string;
  } | null;
}

type ViewMode = "selection" | "desktop" | "mobile";

// --- CUSTOM HOOK MEJORADO (Derived State) ---
function useValidUrl(url?: string) {
  if (!url || url.trim() === "" || url === "#") {
    return false;
  }

  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:";
  } catch {
    return false;
  }
}

const PlaceholderContent = ({ modeKey }: { modeKey: "desktop" | "mobile" }) => {
  const { dict } = useI18n();
  const mode = dict.projectModal[modeKey];
  return (
  <div className="w-full h-full flex flex-col items-center justify-center bg-[#0a0a0a] gap-6 p-10 text-center">
    <div className="relative w-20 h-20 opacity-30 animate-pulse">
      <Image
        src="/icons/Logowebjunto.svg"
        alt="Estudio Camaleón"
        fill
        className="object-contain"
      />
    </div>
    <div className="space-y-2">
      <p className="text-primary font-bold uppercase tracking-[0.3em] text-[10px]">
        {dict.projectModal.processing}
      </p>
      <p className="text-white/40 text-xs max-w-[220px] font-light leading-relaxed">
        {dict.projectModal.placeholder.replace("{mode}", mode)}
      </p>
    </div>
  </div>
  );
};

export default function ProjectModal({
  isOpen,
  onClose,
  project,
}: ProjectModalProps) {
  const { dict } = useI18n();
  const [view, setView] = useState<ViewMode>("selection");
  const modalRef = useRef(null);
  const overlayRef = useRef(null);
  const contentRef = useRef(null);

  const isLinkValid = useValidUrl(project?.link);

  useEffect(() => {
    if (isOpen) {
      const tl = gsap.timeline();
      tl.to(overlayRef.current, { opacity: 1, duration: 0.3 }).to(
        contentRef.current,
        { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.5)" },
        "-=0.1",
      );
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
      const timer = setTimeout(() => {
        setView("selection");
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen || !project) return null;

  const modal = (
    <div
      ref={modalRef}
      className="fixed inset-0 z-[1200] isolate flex items-center justify-center p-4 md:p-8"
    >
      <div
        ref={overlayRef}
        onClick={onClose}
        className="absolute inset-0 bg-bg-dark/95 backdrop-blur-xl opacity-0 cursor-pointer"
      />

      <div
        ref={contentRef}
        className="relative w-full max-w-6xl bg-surface-dark border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl opacity-0 scale-95 translate-y-10 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5 bg-black/40 shrink-0">
          <div className="flex items-center gap-6">
            {view !== "selection" && (
              <button
                onClick={() => setView("selection")}
                className="flex items-center gap-2 text-primary hover:text-white transition-all text-[10px] font-bold uppercase tracking-widest group bg-white/5 px-4 py-2 rounded-full"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {dict.projectModal.back}
              </button>
            )}
            <h3 className="text-xl md:text-2xl font-black text-white tracking-tight">
              {project.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-primary hover:text-black transition-all text-white"
          >
            ✕
          </button>
        </div>

        {/* Content Body */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain custom-scrollbar bg-gradient-to-b from-transparent to-black/40 p-6 md:p-8">
          {view === "selection" && (
            <div className="mx-auto flex w-full max-w-4xl flex-col items-center justify-center py-4 md:py-6">
              <h4 className="text-center text-3xl font-black tracking-tight text-white md:text-4xl">
                {dict.projectModal.selectView}
              </h4>
              <p className="mb-8 mt-3 max-w-md text-center text-sm leading-relaxed text-white/50">
                {dict.projectModal.selectHint}
              </p>

              <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
                <button
                  onClick={() => setView("desktop")}
                  className="group relative flex w-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-900/70 p-6 text-left shadow-[0_12px_40px_rgba(0,0,0,0.28)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-zinc-900/90 hover:shadow-[0_0_24px_rgba(16,185,129,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D0C] active:translate-y-0 sm:p-7"
                >
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(16,185,129,0.14),transparent_70%)] opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="relative mb-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0A0D0C] p-4">
                    <div className="rounded-xl border border-white/10 bg-[#111615] shadow-inner">
                      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5">
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                        <div className="ml-3 h-2 w-24 rounded-full bg-white/10" />
                      </div>
                      <div className="grid grid-cols-[72px_1fr] gap-3 p-3">
                        <div className="space-y-2 rounded-lg bg-white/[0.03] p-2">
                          <div className="h-2 w-full rounded bg-emerald-400/30" />
                          <div className="h-2 w-4/5 rounded bg-white/10" />
                          <div className="h-2 w-3/4 rounded bg-white/10" />
                          <div className="mt-4 h-10 rounded-md bg-emerald-500/10 ring-1 ring-emerald-400/15" />
                        </div>
                        <div className="space-y-2">
                          <div className="h-14 rounded-lg bg-gradient-to-r from-emerald-500/20 via-emerald-400/10 to-transparent ring-1 ring-white/5" />
                          <div className="grid grid-cols-3 gap-2">
                            <div className="h-12 rounded-md bg-white/[0.05] ring-1 ring-white/5" />
                            <div className="h-12 rounded-md bg-white/[0.05] ring-1 ring-white/5" />
                            <div className="h-12 rounded-md bg-emerald-500/10 ring-1 ring-emerald-400/20" />
                          </div>
                          <div className="h-10 rounded-md bg-white/[0.04] ring-1 ring-white/5" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative mt-auto flex items-end justify-between gap-4">
                    <div>
                      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70 transition-all duration-300 group-hover:border-emerald-400/30 group-hover:bg-emerald-500/10 group-hover:text-emerald-300">
                        <Monitor className="h-5 w-5" strokeWidth={1.5} />
                      </div>
                      <p className="text-sm font-bold uppercase tracking-[0.2em] text-white">
                        {dict.projectModal.desktopVersion}
                      </p>
                      <p className="mt-2 text-sm text-white/45 transition-colors duration-300 group-hover:text-white/65">
                        {dict.projectModal.desktopHint}
                      </p>
                    </div>

                  </div>
                </button>

                <button
                  onClick={() => setView("mobile")}
                  className="group relative flex w-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-900/70 p-6 text-left shadow-[0_12px_40px_rgba(0,0,0,0.28)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-zinc-900/90 hover:shadow-[0_0_24px_rgba(16,185,129,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D0C] active:translate-y-0 sm:p-7"
                >
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(16,185,129,0.14),transparent_70%)] opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="relative mb-6 flex justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0A0D0C] px-6 py-5">
                    <div className="w-[132px] rounded-[1.6rem] border border-white/10 bg-[#111615] p-2 shadow-inner">
                      <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-white/15" />
                      <div className="space-y-2 rounded-[1rem] bg-black/20 p-2">
                        <div className="h-14 rounded-lg bg-gradient-to-br from-emerald-500/25 to-emerald-400/5 ring-1 ring-emerald-400/15" />
                        <div className="h-2 w-4/5 rounded bg-white/15" />
                        <div className="h-2 w-3/5 rounded bg-white/10" />
                        <div className="space-y-1.5 pt-1">
                          <div className="h-7 rounded-md bg-white/[0.05] ring-1 ring-white/5" />
                          <div className="h-7 rounded-md bg-white/[0.05] ring-1 ring-white/5" />
                        </div>
                        <div className="mt-2 h-7 rounded-full bg-emerald-500/20 ring-1 ring-emerald-400/25" />
                      </div>
                    </div>
                  </div>

                  <div className="relative mt-auto flex items-end justify-between gap-4">
                    <div>
                      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70 transition-all duration-300 group-hover:border-emerald-400/30 group-hover:bg-emerald-500/10 group-hover:text-emerald-300">
                        <Smartphone className="h-5 w-5" strokeWidth={1.5} />
                      </div>
                      <p className="text-sm font-bold uppercase tracking-[0.2em] text-white">
                        {dict.projectModal.mobileVersion}
                      </p>
                      <p className="mt-2 text-sm text-white/45 transition-colors duration-300 group-hover:text-white/65">
                        {dict.projectModal.mobileHint}
                      </p>
                    </div>

                  </div>
                </button>
              </div>
            </div>
          )}

          {view === "desktop" && (
            <div className="flex flex-col items-center transition-opacity duration-500">
              <div className="relative w-full max-w-[900px]">
                <div className="bg-[#0a0a0a] rounded-t-3xl border-[12px] md:border-[16px] border-[#111] shadow-[0_30px_60px_rgba(0,0,0,0.8)] ring-1 ring-white/5">
                  <div className="relative max-h-[55vh] overflow-y-auto custom-scrollbar">
                    {project.imgLaptop ? (
                      <Image
                        src={project.imgLaptop}
                        alt="Desktop preview"
                        width={1920}
                        height={1080}
                        className="w-full h-auto"
                      />
                    ) : (
                      <PlaceholderContent modeKey="desktop" />
                    )}
                  </div>
                </div>
                <div className="h-6 md:h-8 w-full bg-[#111] rounded-b-3xl relative border-t border-white/5 shadow-2xl">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 md:w-32 h-1.5 md:h-2 bg-[#222] rounded-b-full" />
                </div>
              </div>
            </div>
          )}

          {view === "mobile" && (
            <div className="flex flex-col items-center transition-opacity duration-500">
              <div className="relative w-[280px] md:w-[320px]">
                <div className="bg-[#0a0a0a] rounded-[3rem] border-[14px] border-[#111] shadow-[0_30px_60px_rgba(0,0,0,0.8)] ring-1 ring-white/5">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-[#111] z-20 rounded-b-[1.5rem] flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-black border border-white/10" />
                  </div>

                  <div className="relative max-h-[60vh] overflow-y-auto custom-scrollbar pt-8">
                    {project.imgMobile ? (
                      <Image
                        src={project.imgMobile}
                        alt="Mobile preview"
                        width={390}
                        height={844}
                        className="w-full h-auto"
                      />
                    ) : (
                      <PlaceholderContent modeKey="mobile" />
                    )}
                  </div>
                </div>
                <div className="absolute -left-3.5 top-28 w-1 h-14 bg-[#111] rounded-l-md" />
                <div className="absolute -right-3.5 top-36 w-1 h-20 bg-[#111] rounded-r-md" />
              </div>
            </div>
          )}

          {/* RENDERIZADO CONDICIONAL DEL BOTÓN */}
          {view !== "selection" && isLinkValid && (
            <div className="mt-12 text-center max-w-2xl mx-auto pb-6 animate-in fade-in zoom-in duration-500">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-black font-black rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(57,255,20,0.2)] uppercase text-[10px] tracking-[0.2em]"
              >
                {dict.projectModal.visit} <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>  );

  return typeof document !== "undefined" ? createPortal(modal, document.body) : null;
}
