/*
From Uiverse.io by gharsh11032000 - https://uiverse.io/gharsh11032000/selfish-owl-57
MIT License, Copyright (c) gharsh11032000 (Harsh Gupta)
*/
"use client";

import React, { useState } from "react";
import Image from "next/image";

type GreenFeatureCardProps = {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  image?: { src: string; alt: string };
  imageFit?: "cover" | "contain";
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
};

export function GreenFeatureCard({
  title,
  description,
  icon,
  image,
  imageFit = "cover",
  children,
  className = "",
  onClick,
}: GreenFeatureCardProps) {
  const [tappedOpen, setTappedOpen] = useState(false);
  const Comp = onClick ? "button" : "div";

  const handleClick = () => {
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
      setTappedOpen((prev) => !prev);
    }
    onClick?.();
  };

  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={handleClick}
      data-open={tappedOpen ? "true" : "false"}
      style={{ perspective: "1000px" }}
      className={`group relative flex min-h-[200px] w-full flex-col items-center justify-center overflow-hidden rounded-[14px] border border-emerald-400/20 bg-gradient-to-b from-[#0B140F] via-[#070C09] to-[#040705] p-5 text-center text-white shadow-[0_0_0_4px_rgba(34,197,94,0.08),0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-[600ms] ease-[cubic-bezier(0.175,0.885,0.32,1.275)] hover:scale-[1.03] hover:border-[#22C55E]/55 hover:shadow-[0_12px_30px_rgba(34,197,94,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]/70 data-[open=true]:border-[#22C55E]/50 sm:min-h-[210px] sm:p-6 ${
        onClick || !onClick ? "cursor-pointer" : ""
      } ${className}`}
    >
      {/* Luz superior esmeralda sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(ellipse_75%_65%_at_50%_0%,rgba(34,197,94,0.18),transparent_75%)] transition-opacity duration-[600ms] ease-[cubic-bezier(0.175,0.885,0.32,1.275)] group-hover:opacity-100 group-data-[open=true]:opacity-100"
      />

      {/* Vista frontal: imagen a tamaño card o ícono + título breve */}
      {image ? (
        <div className="absolute inset-0 z-10 overflow-hidden rounded-[14px]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className={`${
              imageFit === "contain"
                ? "object-contain p-8 sm:p-10"
                : "object-cover"
            } transition-transform duration-[600ms] ease-[cubic-bezier(0.175,0.885,0.32,1.275)] group-hover:scale-105`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#22C55E]/20"
          />
        </div>
      ) : (
        <div className="relative z-10 flex w-full flex-col items-center justify-center gap-3">
          {icon ? (
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#22C55E]/25 bg-[#10B981]/10 text-[#34D399] shadow-[0_0_18px_rgba(16,185,129,0.16)] transition-all duration-[600ms] ease-[cubic-bezier(0.175,0.885,0.32,1.275)] group-hover:scale-0 group-hover:opacity-0 group-focus-visible:scale-0 group-focus-visible:opacity-0 group-data-[open=true]:scale-0 group-data-[open=true]:opacity-0 [&_svg]:h-7 [&_svg]:w-7">
              {icon}
            </div>
          ) : null}

          {title ? (
            <span className="text-sm font-bold tracking-tight text-white/90 transition-all duration-[600ms] ease-[cubic-bezier(0.175,0.885,0.32,1.275)] group-hover:translate-y-2 group-hover:opacity-0 group-data-[open=true]:translate-y-2 group-data-[open=true]:opacity-0 sm:text-base">
              {title}
            </span>
          ) : null}
        </div>
      )}

      {/* Panel abatible 3D desde la base (réplica del efecto rotateX(-90deg) -> 0deg) */}
      <div
        style={{ transformOrigin: "bottom" }}
        className="absolute inset-0 z-20 flex h-full w-full -rotate-x-90 flex-col items-center justify-center rounded-[14px] border border-[#22C55E]/35 bg-gradient-to-b from-[#0D1A13] via-[#08110C] to-[#050907] p-5 text-center transition-transform duration-[600ms] ease-[cubic-bezier(0.175,0.885,0.32,1.275)] group-hover:rotate-x-0 group-focus-visible:rotate-x-0 group-data-[open=true]:rotate-x-0 sm:p-6"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#34D399]/60 to-transparent"
        />

        {children ? (
          children
        ) : (
          <>
            {title ? (
              <h3 className="text-base font-bold leading-snug tracking-tight text-white sm:text-lg [overflow-wrap:anywhere]">
                {title}
              </h3>
            ) : null}
            {description ? (
              <p
                className={`max-w-[30ch] text-xs leading-relaxed text-white/80 sm:text-sm [overflow-wrap:anywhere] ${
                  title ? "mt-2" : ""
                }`}
              >
                {description}
              </p>
            ) : null}
          </>
        )}
      </div>
    </Comp>
  );
}