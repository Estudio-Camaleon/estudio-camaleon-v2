"use client";

import { useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Services from "@/components/home/Services";
import { useI18n } from "@/i18n/LocaleProvider";

export default function ServicesPage() {
  const { dict } = useI18n();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-bg-dark min-h-screen">
      <Navbar />

      <section className="relative isolate overflow-hidden bg-black pb-12 pt-28 sm:pb-16 sm:pt-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="servicios-grid absolute inset-0" />
          <div className="servicios-orb servicios-orb--one" />
          <div className="servicios-orb servicios-orb--two" />
          <div className="servicios-vignette absolute inset-0" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-4xl">
            <h1 className="title-main hero-gradient-text max-w-4xl text-4xl leading-[0.95] sm:text-5xl md:text-7xl">
              {dict.servicesPage.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg md:text-xl">
              {dict.servicesPage.subtitle}
            </p>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      </section>
      <Services />
      <Footer />
    </main>
  );
}
