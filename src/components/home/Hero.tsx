"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/LocaleProvider";
import { localizedHref } from "@/i18n/config";
import NeuralVortexCanvas from "./NeuralVortexCanvas";

const Hero = () => {
  const { locale, dict } = useI18n();

  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#05050A] px-4 pt-20 pb-12 sm:px-6 sm:pt-24 sm:pb-16">
      <div className="absolute inset-0 z-0">
        <NeuralVortexCanvas />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,10,0.22)_0%,rgba(5,5,10,0.58)_55%,rgba(5,5,10,0.88)_100%)]" />
        <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_65%_at_50%_45%,black_25%,transparent_100%)]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-center">
        <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 border-t-white/20 bg-[#0A0F0D]/45 p-6 text-center shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-[3px] sm:rounded-3xl sm:p-10 md:p-16">
          <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-[min(42rem,90vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.18)_0%,rgba(110,231,183,0.10)_28%,rgba(16,185,129,0.0)_72%)] blur-2xl" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />

          <div className="relative">
            <h1 className="text-3xl font-light leading-[1.12] tracking-tight text-white [text-shadow:0_4px_30px_rgba(0,0,0,0.65)] sm:text-4xl md:text-6xl">
              <span className="block">{dict.hero.top}</span>
              <span className="mt-1.5 block text-emerald-100/95 sm:mt-2">
                {dict.hero.highlight}
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:mt-6 sm:text-base md:text-lg">
              {dict.hero.subtitle}
            </p>

            <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
              <Link
                href={localizedHref(locale, "/contact")}
                className="inline-flex w-full items-center justify-center rounded-xl bg-[#10B981] px-7 py-3.5 text-sm font-bold tracking-wide text-[#090D0B] shadow-[0_0_25px_rgba(16,185,129,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#34D399] hover:shadow-[0_0_36px_rgba(16,185,129,0.45)] sm:w-auto"
              >
                {dict.hero.ctaPrimary}
              </Link>
              <Link
                href={localizedHref(locale, "/landingexpress")}
                className="inline-flex w-full items-center justify-center rounded-xl border border-white/30 bg-white/[0.04] px-7 py-3.5 text-sm font-medium tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/[0.08] sm:w-auto"
              >
                {dict.hero.ctaSecondary}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;