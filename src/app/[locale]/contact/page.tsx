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

        <div className="relative flex items-center justify-center overflow-hidden px-6 py-10 lg:p-14 bg-gradient-to-br from-[#00D96F] via-[#4FD96F] to-[#AEEA72] lg:border-l lg:border-[#0A2A18]/10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.28),transparent_45%)] opacity-50" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <div className="relative z-10 w-full max-w-2xl">
            <div className="mb-10">
              <h2 className="text-3xl font-bold text-[#082314] mb-2">
                {dict.contactPage.formTitle}
              </h2>
              <p className="text-sm text-[#0D3320]/75">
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
