"use client";

import { useEffect, useRef } from "react";

export function TeamVideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const applyMotionPreference = () => {
      if (reducedMotion.matches) {
        video.pause();
      } else {
        void video.play().catch(() => {});
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        video.pause();
      } else {
        applyMotionPreference();
      }
    };

    applyMotionPreference();
    document.addEventListener("visibilitychange", handleVisibility);
    reducedMotion.addEventListener("change", applyMotionPreference);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      reducedMotion.removeEventListener("change", applyMotionPreference);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      tabIndex={-1}
      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
      src="/images/team/img/fondo-apartado-de-equipo.webm"
    />
  );
}
