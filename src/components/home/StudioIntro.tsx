"use client";

import { Fragment } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useI18n } from "@/i18n/LocaleProvider";

const images = [
  {
    src: "/images/team/img/historia-v2.webp",
    alt: "Estudio Camaleón",
    offset: "",
    tilt: -0.9,
  },
  {
    src: "/images/team/img/neo-cuaderno.webp",
    alt: "Neo en cuaderno",
    offset: "lg:mt-10",
    tilt: 0.9,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.08 },
  },
};

const imageVariants = {
  hidden: { opacity: 0, y: 38, rotate: -2 },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const titleVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: "0.45em", filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: "0em",
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function StudioIntro() {
  const { dict } = useI18n();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <motion.h2
            variants={prefersReducedMotion ? undefined : titleVariants}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="text-4xl font-black leading-[1.05] tracking-tighter text-white sm:text-5xl md:text-6xl"
          >
            {dict.homeIntro.title1.split(" ").map((word, i) => (
              <Fragment key={`${word}-${i}`}>
                <motion.span
                  variants={prefersReducedMotion ? undefined : wordVariants}
              className="hero-gradient-text inline-block"
                >
                  {word}
                </motion.span>{" "}
              </Fragment>
            ))}
            <motion.span
              variants={prefersReducedMotion ? undefined : wordVariants}
              className="inline-block"
            >
              {dict.homeIntro.titleHighlight}
            </motion.span>
          </motion.h2>
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-lg font-light leading-relaxed text-white/60"
          >
            {dict.homeIntro.paragraphs[0]}
          </motion.p>
        </div>

        <motion.div
          variants={prefersReducedMotion ? undefined : containerVariants}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="grid grid-cols-2 gap-3 sm:gap-4"
        >
          {images.map((image) => (
            <motion.div
              key={image.src}
              variants={prefersReducedMotion ? undefined : imageVariants}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -6, scale: 1.03, rotate: image.tilt }
              }
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/40 transition-[box-shadow,border-color] duration-500 hover:border-white/25 hover:shadow-[0_24px_60px_-18px_rgba(34,197,94,0.35)] sm:rounded-3xl ${image.offset}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover saturate-[0.92] transition-[transform,filter] duration-700 ease-out group-hover:scale-[1.06] group-hover:saturate-110"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(120%_80%_at_80%_0%,rgba(255,255,255,0.18),transparent_60%)]" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
