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

      <section className="relative overflow-hidden bg-bg-dark pb-8 pt-28 sm:pb-10 sm:pt-32">
        <div className="absolute inset-x-0 bottom-0 h-px bg-border-dark/80" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-4xl">
            <h1 className="title-main max-w-4xl text-4xl leading-[0.95] text-white sm:text-5xl md:text-7xl">
              {dict.servicesPage.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg md:text-xl">
              {dict.servicesPage.subtitle}
            </p>
          </div>
        </div>
      </section>
      <Services />
      <Footer />
    </main>
  );
}
