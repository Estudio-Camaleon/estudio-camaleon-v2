"use client";

import { useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProfessionalContactForm from "@/components/contact/ProfessionalContactForm";
import { useI18n } from "@/i18n/LocaleProvider";

export default function ContactPage() {
  const { dict } = useI18n();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-[#070908] min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />

      <section className="flex-grow w-full grid grid-cols-1 lg:grid-cols-2 bg-[#070908] text-white pt-20 lg:pt-20">
        <div className="flex items-start justify-start self-start px-0 pt-2 pb-8 lg:pt-6 lg:pb-0">
          <img draggable={false} onDragStart={(e) => e.preventDefault()}
            src="/images/contacto/camaleon-contacto.webp"
            alt="Estudio Camaleón"
            className="h-auto w-[88%] max-w-[34rem] object-contain object-left-top sm:w-[78%] lg:w-[96%] lg:max-w-[44rem]"
          />
        </div>

        <div className="relative flex items-center justify-center overflow-hidden px-6 py-10 lg:p-14 bg-[#070908] lg:border-l lg:border-white/5">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_130%_at_0%_50%,rgba(46,204,112,0.16),transparent_55%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-[90px]" />
          <div className="relative z-10 w-full max-w-2xl">
            <div className="mb-10">
              <h2 className="text-3xl font-bold text-white mb-2">
                {dict.contactPage.formTitle}
              </h2>
              <p className="text-sm text-white/60">
                {dict.contactPage.formSubtitle}
              </p>
            </div>
            <div className="relative">
              <ProfessionalContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
