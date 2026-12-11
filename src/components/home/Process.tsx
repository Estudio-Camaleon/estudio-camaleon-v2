"use client";

import { motion } from "framer-motion";
import { getScrumSteps } from "@/data/process";
import { useI18n } from "@/i18n/LocaleProvider";
import { GreenFeatureCard } from "@/components/ui/GreenFeatureCard";
import { FiClock, FiShuffle, FiMessageCircle, FiEye, FiZap } from "react-icons/fi";

const icons = [FiClock, FiShuffle, FiMessageCircle, FiEye, FiZap];

const Process = () => {
  const { locale, dict } = useI18n();
  const scrumSteps = getScrumSteps(locale);
  const trustBadges = dict.process.trust;

  return (
    <section
      id="proceso"
      className="relative w-full overflow-hidden bg-[#050807] py-24 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(46,204,112,0.08),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mb-16 grid grid-cols-1 gap-10 lg:mb-24 lg:grid-cols-12 lg:items-end lg:gap-16">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/45">
              {dict.process.badge}
            </p>
            <h2 className="text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
              {dict.process.title1}
              <span className="mt-2 block text-primary/90">{dict.process.title2}</span>
            </h2>
          </motion.div>

          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.7 }}
          >
            <p className="max-w-xl text-base leading-relaxed text-white/60 md:text-lg">
              {dict.process.paragraphStart}{" "}
              <span className="text-white/90">{dict.process.paragraphHighlight}</span>
              {dict.process.paragraphEnd}
            </p>
          </motion.div>
        </div>

        <div className="mb-32 grid grid-cols-1 gap-12 md:mb-40 md:grid-cols-3 md:gap-12 lg:gap-24 xl:gap-32">
          {scrumSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="group relative flex flex-col"
            >
              <div className="relative mb-8 md:mb-10">
                <span className="inline-block select-none text-[80px] font-black leading-none text-primary/[0.16] transition-all duration-1000 group-hover:text-primary/[0.30] sm:text-[100px] md:text-[120px] lg:text-[160px] xl:text-[200px]">
                  {step.number}
                </span>
              </div>

              <div className="relative z-10 space-y-4 md:space-y-6">
                <h3 className="flex items-center gap-4 text-3xl font-bold tracking-tighter text-white md:text-4xl">
                  <span className="h-2 w-2 rounded-full bg-primary transition-all duration-500 group-hover:scale-[3]" />
                  {step.title}
                </h3>
                <p className="text-base leading-relaxed text-text-secondary opacity-70 transition-all duration-500 group-hover:opacity-100 md:text-lg lg:text-xl">
                  {step.description}
                </p>
              </div>

              <div className="relative mt-10 h-[2px] w-full overflow-hidden rounded-full bg-white/5">
                <div className="absolute inset-0 w-0 bg-gradient-to-r from-primary via-primary/50 to-transparent transition-all duration-[1.5s] ease-in-out group-hover:w-full" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {trustBadges.map((badge, i) => {
            const Icon = icons[i] ?? FiZap;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i, duration: 0.45 }}
                className="min-w-0"
              >
                <GreenFeatureCard
                  className="h-full min-h-[210px]"
                  icon={<Icon className="h-7 w-7" aria-hidden="true" />}
                  title={badge.title}
                  description={badge.desc}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;
