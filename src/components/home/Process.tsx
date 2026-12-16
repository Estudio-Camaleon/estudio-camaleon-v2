"use client";

import { motion, useReducedMotion } from "framer-motion";
import { getScrumSteps } from "@/data/process";
import { useI18n } from "@/i18n/LocaleProvider";
import { GreenFeatureCard } from "@/components/ui/GreenFeatureCard";

const cardImages = [
  "/images/cards-proceso/camaleon_1_rojo.webp",
  "/images/cards-proceso/camaleon_2_azul.webp",
  "/images/cards-proceso/camaleon_3_amarillo.webp",
  "/images/cards-proceso/camaleon_4_violeta.webp",
  "/images/cards-proceso/camaleon_5_naranja.webp",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.04,
    },
  },
};

const stepVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const Process = () => {
  const { locale, dict } = useI18n();
  const prefersReducedMotion = useReducedMotion();
  const scrumSteps = getScrumSteps(locale);
  const trustBadges = dict.process.trust;

  const viewportConfig = { once: true, amount: "some" as const };

  return (
    <section
      id="proceso"
      className="relative w-full overflow-x-clip bg-[#030504] py-14 sm:py-24 md:py-36"
    >
      <div className="parallax-layer relative z-10 mx-auto w-full max-w-[1520px] px-5 sm:px-10 lg:px-16 xl:px-20">
        {/* Encabezado */}
        <div className="mb-12 grid grid-cols-1 gap-6 sm:mb-16 lg:mb-24 lg:grid-cols-12 lg:items-end lg:gap-12">
          <motion.div
            className="lg:col-span-7"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/50 sm:mb-4 sm:text-xs">
              {dict.process.badge}
            </p>
            <h2 className="max-w-3xl text-balance text-3xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px] xl:text-[62px]">
              <span className="block">{dict.process.title1}</span>
              <span className="mt-1 block text-[#22C55E] sm:mt-1.5">
                {dict.process.title2}
              </span>
            </h2>
          </motion.div>

          <motion.div
            className="lg:col-span-5 lg:justify-self-end lg:pb-2"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportConfig}
            transition={{ delay: 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="max-w-md text-pretty text-sm leading-relaxed text-white/75 sm:text-base xl:text-[17px]">
              {dict.process.paragraphStart}{" "}
              <span className="font-semibold text-white">
                {dict.process.paragraphHighlight}
              </span>
              {dict.process.paragraphEnd}
            </p>
          </motion.div>
        </div>

        {/* Pasos 01 / 02 / 03 */}
        <div className="relative mb-16 sm:mb-24 md:mb-32">
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 1200 420"
            preserveAspectRatio="none"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewportConfig}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="pointer-events-none inset-x-0 inset-y-0 hidden h-full w-full md:block md:absolute"
          >
            <motion.line
              x1="418"
              y1="12"
              x2="362"
              y2="408"
              stroke="rgba(34, 197, 94, 0.22)"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
              initial={prefersReducedMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={viewportConfig}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.line
              x1="818"
              y1="12"
              x2="762"
              y2="408"
              stroke="rgba(34, 197, 94, 0.22)"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
              initial={prefersReducedMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={viewportConfig}
              transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.svg>

          <motion.div
            variants={prefersReducedMotion ? undefined : containerVariants}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-1 gap-10 sm:gap-14 md:grid-cols-3 md:gap-12 lg:gap-20 xl:gap-24"
          >
            {scrumSteps.map((step, index) => {
              const stepNumber =
                step.number ?? String(index + 1).padStart(2, "0");

              return (
                <motion.div
                  key={stepNumber + (step.title ?? index)}
                  variants={prefersReducedMotion ? undefined : stepVariants}
                  className="relative flex flex-col justify-between md:px-4 lg:px-6"
                >
                  <div>
                    <div className="mb-4 select-none sm:mb-8">
                      <span className="block text-[64px] font-black leading-none tracking-tight text-[#14532D]/80 sm:text-[104px] lg:text-[132px] xl:text-[148px]">
                        {stepNumber}
                      </span>
                    </div>

                    <div className="flex items-start gap-3 sm:gap-3.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#22C55E] shadow-[0_0_12px_rgba(34,197,94,0.5)] sm:mt-2.5 sm:h-2.5 sm:w-2.5"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="text-lg font-bold leading-snug tracking-tight text-white sm:text-2xl xl:text-[26px]">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 max-w-full text-pretty text-sm leading-relaxed text-white/75 sm:mt-3.5 sm:max-w-[35ch] sm:text-[15px] sm:leading-[1.65] xl:text-base">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pl-5 sm:mt-9 sm:pl-6">
                    <div className="h-px w-full max-w-full bg-white/15 sm:max-w-[35ch]" />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Grilla inferior de confianza */}
        <motion.div
          variants={prefersReducedMotion ? undefined : containerVariants}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-5"
        >
          {trustBadges.map((badge, i) => {
            const image = cardImages[i];
            return (
              <motion.div
                key={badge.title ?? i}
                variants={prefersReducedMotion ? undefined : stepVariants}
                className="min-w-0"
              >
                <GreenFeatureCard
                  className="h-full min-h-[190px] sm:min-h-[210px]"
                  image={image ? { src: image, alt: badge.title ?? "" } : undefined}
                  imageFit="contain"
                  title={badge.title}
                  description={badge.desc}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Process;