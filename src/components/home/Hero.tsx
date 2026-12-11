"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/LocaleProvider";
import { localizedHref } from "@/i18n/config";
import NeuralVortexCanvas from "./NeuralVortexCanvas";

const Hero = () => {
  const { locale, dict } = useI18n();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#05050A] px-6 pt-24 pb-16">
      <div className="absolute inset-0 z-0">
        <NeuralVortexCanvas />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,10,0.10)_0%,rgba(5,5,10,0.48)_55%,rgba(5,5,10,0.82)_100%)]" />
        <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_65%_at_50%_45%,black_25%,transparent_100%)]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-center">
        <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 border-t-white/20 bg-[#0A0F0D]/35 p-10 text-center shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-[3px] md:p-16">
          <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-[min(42rem,90vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.18)_0%,rgba(110,231,183,0.10)_28%,rgba(16,185,129,0.0)_72%)] blur-2xl" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />

          <div className="relative">
            <h1 className="text-4xl font-light leading-[1.1] tracking-tight text-white [text-shadow:0_4px_30px_rgba(0,0,0,0.55)] md:text-6xl">
              <span className="block">{dict.hero.top}</span>
              <span className="mt-2 block text-emerald-100/95">
                {dict.hero.highlight}
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
              {dict.hero.subtitle}
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href={localizedHref(locale, "/contact")}
                className="inline-flex items-center justify-center rounded-xl bg-[#10B981] px-7 py-3.5 text-sm font-bold tracking-wide text-[#090D0B] shadow-[0_0_25px_rgba(16,185,129,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#34D399] hover:shadow-[0_0_36px_rgba(16,185,129,0.45)]"
              >
                {dict.hero.ctaPrimary}
              </Link>
              <Link
                href={localizedHref(locale, "/landingexpress")}
                className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-transparent px-7 py-3.5 text-sm font-medium tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/[0.06]"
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
