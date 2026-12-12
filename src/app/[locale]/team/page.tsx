"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Aurora from "@/components/ui/Aurora";
import Image from "next/image";
import { getTeamData } from "@/data/team";
import { useI18n } from "@/i18n/LocaleProvider";
import DraggableTeamCards from "@/components/team/DraggableTeamCards";
import { GreenFeatureCard } from "@/components/ui/GreenFeatureCard";
import { FaFingerprint, FaLightbulb, FaRocket } from "react-icons/fa";

export default function TeamPage() {
  const { locale, dict } = useI18n();
  const teamData = getTeamData(locale);

  const philosophyIcons = [FaFingerprint, FaLightbulb, FaRocket];
  const philosophy = dict.teamPage.philosophy.map((item, index) => ({
    ...item,
    icon: philosophyIcons[index],
  }));

  return (
    <main className="bg-bg-dark min-h-screen relative overflow-x-hidden">
      <Navbar />

      {/* Fondo Aurora */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none">
        <Aurora colorStops={["#39FF14", "#10B981"]} speed={0.5} />
      </div>

      <div className="relative z-10">
        {/* HERO: HISTORIA */}
        <section className="pt-24 sm:pt-32 pb-12 sm:pb-20 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-in fade-in slide-in-from-left-8 duration-1000">
              <h1 className="text-4xl sm:text-5xl md:text-7xl mb-8 text-white font-black tracking-tighter leading-none">
                {dict.teamPage.title1}{" "}
                <span className="text-primary italic">
                  {dict.teamPage.titleHighlight}
                </span>
              </h1>
              <p className="text-text-secondary text-lg md:text-xl font-light leading-relaxed mb-6">
                {dict.teamPage.paragraphs[0]}
              </p>
              <p className="text-text-secondary text-lg font-light leading-relaxed">
                {dict.teamPage.paragraphs[1]}
              </p>
            </div>
            <div className="relative aspect-video lg:aspect-square rounded-2xl sm:rounded-3xl lg:rounded-[3rem] overflow-hidden border border-white/10 animate-in fade-in zoom-in duration-1000 shadow-2xl shadow-primary/5">
              <Image
                src="/images/team/img/historia.webp"
                alt="Estudio Camaleón Historia"
                fill
                className="object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-bg-dark via-transparent to-primary/10" />
            </div>
          </div>
        </section>

        {/* SECCIÓN: FILOSOFÍA (ADAPTABILIDAD) */}
        <section className="py-16 sm:py-24 px-6 bg-surface-dark/20 backdrop-blur-sm border-y border-white/5">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="relative text-center mb-16"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl" />
              <h2 className="relative text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tighter mb-4">
                <span className="inline-block">{dict.teamPage.dnaTitle}</span>{" "}
                <span className="hero-gradient-text inline-block">{dict.teamPage.dnaHighlight}</span>
              </h2>
              <p className="relative text-text-secondary uppercase tracking-[0.3em] text-xs font-bold">
                <span className="inline-block border-b border-primary/30 pb-2">
                  {dict.teamPage.dnaSubtitle}
                </span>
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {philosophy.map((item, i) => (
                <GreenFeatureCard
                  key={i}
                  className="h-full min-h-[240px] rounded-[2rem] sm:rounded-[3rem]"
                  icon={<item.icon className="h-7 w-7" aria-hidden="true" />}
                  title={item.title}
                  description={item.desc}
                />
              ))}
            </div>
          </div>
        </section>

        {/* TEAM GRID */}
        <section id="equipo" className="py-10 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl md:text-7xl text-white font-black tracking-tighter">
                {dict.teamPage.teamTitle}{" "}
                <span className="text-primary">{dict.teamPage.teamHighlight}</span>
              </h2>
            </div>

            <DraggableTeamCards items={teamData} />
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}