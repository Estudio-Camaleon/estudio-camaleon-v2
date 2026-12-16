"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getTeamData } from "@/data/team";
import { useI18n } from "@/i18n/LocaleProvider";
import TeamProfileCards from "@/components/team/TeamProfileCards";
import { TeamVideoBackground } from "@/components/team/TeamVideoBackground";
import { GreenFeatureCard } from "@/components/ui/GreenFeatureCard";
import { FaFingerprint, FaLightbulb, FaRocket } from "react-icons/fa";

export default function TeamPage() {
  const { locale, dict } = useI18n();
  const teamData = getTeamData(locale);

  const philosophyIcons = [FaFingerprint, FaLightbulb, FaRocket];
  const philosophyImages = [
    {
      src: "/images/team/img/camaleon_rojo_identity.png",
      alt: dict.teamPage.philosophy[0].title,
    },
    {
      src: "/images/team/img/camaleon_azul_vision.png",
      alt: dict.teamPage.philosophy[1].title,
    },
    {
      src: "/images/team/img/camaleon__verde_evolution.png",
      alt: dict.teamPage.philosophy[2].title,
    },
  ];
  const philosophy = dict.teamPage.philosophy.map((item, index) => ({
    ...item,
    icon: philosophyIcons[index],
    image: philosophyImages[index],
  }));

  return (
    <main className="min-h-screen relative overflow-x-hidden bg-[#08090a]">
      <Navbar />

      <div className="relative z-10">
        {/* SECCIÓN: CÓMO CONSTRUIMOS */}
        <section className="py-16 sm:py-24 px-6 bg-white/[0.02] backdrop-blur-sm border-y border-white/5">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="relative text-center mb-16"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.06] blur-3xl" />
              <h2 className="relative text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tighter mb-4">
                <span className="inline-block">{dict.teamPage.dnaTitle}</span>{" "}
                <span className="hero-gradient-text inline-block">{dict.teamPage.dnaHighlight}</span>
              </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {philosophy.map((item, i) => (
                <GreenFeatureCard
                  key={i}
                  className="h-full min-h-[240px] rounded-[2rem] sm:rounded-[3rem]"
                  icon={<item.icon className="h-7 w-7" aria-hidden="true" />}
                  image={item.image}
                  imageFit="contain"
                  title={item.title}
                  description={item.desc}
                />
              ))}
            </div>
          </div>
        </section>

        {/* TEAM GRID */}
        <section id="equipo" className="relative overflow-visible px-6 pb-10 pt-20">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <TeamVideoBackground />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#08090a] via-[#08090a]/70 to-[#08090a]"
            />
          </div>

          <div className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-[68%] select-none">
            <Image
              src="/images/team/img/camaleon_acostado.png"
              alt=""
              aria-hidden="true"
              width={420}
              height={180}
              className="h-auto w-36 object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.45)] sm:w-44 md:w-56"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="mb-16 text-center">
              <h2 className="text-4xl font-black tracking-tighter text-white sm:text-5xl md:text-7xl">
                {dict.teamPage.teamTitle}{" "}
                <span className="text-primary">{dict.teamPage.teamHighlight}</span>
              </h2>
            </div>

            <TeamProfileCards items={teamData} />
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}