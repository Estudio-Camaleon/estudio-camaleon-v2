"use client";

import { getServicesData } from "@/data/services";
import { useI18n } from "@/i18n/LocaleProvider";
import { localizedHref } from "@/i18n/config";
import Link from "next/link";
import Image from "next/image";
import {
  FiGrid,
  FiGlobe,
  FiLayout,
  FiLayers,
  FiMonitor,
  FiShoppingCart,
} from "react-icons/fi";

const serviceIcons = {
  landing: FiLayout,
  management: FiGrid,
  institutional: FiGlobe,
  multipage: FiLayers,
  ecommerce: FiShoppingCart,
  custom: FiMonitor,
} as const;

const serviceColors = [
  "#2ecc70",
  "#38bdf8",
  "#f59e0b",
  "#a78bfa",
  "#f472b6",
  "#34d399",
] as const;

type ServicesProps = {
  showCtas?: boolean;
};

const Services = ({ showCtas = true }: ServicesProps) => {
  const { locale, dict } = useI18n();
  const servicesData = getServicesData(locale);

  return (
    <section
      id="servicios"
      className="relative isolate overflow-hidden bg-bg-dark py-20 sm:py-24 md:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src="/images/fondo/secci%C3%B3n%20servicios-mobile.jpeg"
          alt=""
          fill
          sizes="(min-width: 768px) 0px, 100vw"
          className="object-cover object-center md:hidden"
        />
        <Image
          src="/images/fondo/secci%C3%B3n%20servicios.jpeg"
          alt=""
          fill
          sizes="(min-width: 768px) 100vw, 0px"
          className="hidden object-cover object-center md:block"
        />
        <div className="absolute inset-0 bg-bg-dark/85" />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-dark via-transparent to-bg-dark" />
      </div>

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-dark to-transparent" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-[32rem] w-[32rem] rounded-full bg-primary/[0.07] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="title-main max-w-xl bg-gradient-to-br from-white via-white to-primary/70 bg-clip-text text-4xl leading-[0.98] tracking-tight text-transparent sm:text-5xl lg:text-[3.6rem]">
              {dict.servicesSection.title}
            </h2>
            <p className="mt-6 max-w-md border-l border-primary/30 pl-5 text-base leading-relaxed text-text-secondary sm:text-lg">
              {dict.servicesSection.subtitle}
            </p>

            {showCtas && (
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  href={localizedHref(locale, "/contact")}
                  className="cta-button inline-flex w-full items-center justify-center sm:w-auto"
                >
                  {dict.servicesSection.ctaQuote}
                </Link>
              </div>
            )}
          </div>

          <ol className="m-0 list-none overflow-hidden rounded-3xl border border-border-dark/70 bg-white/[0.015] p-0">
            {servicesData.map((service, index) => {
              const Icon = serviceIcons[service.icon];
              const color = serviceColors[index % serviceColors.length];

              return (
                <li
                  key={service.icon}
                  className="group relative border-b border-border-dark/70 px-5 py-7 transition-colors duration-300 last:border-b-0 hover:bg-white/[0.03] sm:px-7 sm:py-8"
                >
                  <span
                    className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                    style={{ backgroundColor: color }}
                    aria-hidden="true"
                  />
                  <div className="grid grid-cols-[auto_1fr] items-start gap-x-4 sm:gap-x-5">
                    <div
                      className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 motion-reduce:transition-none"
                      style={{
                        color,
                        borderColor: `${color}40`,
                        backgroundColor: `${color}14`,
                      }}
                    >
                      <Icon
                        className="text-[20px] transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-xl font-extrabold tracking-tight text-white transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-primary sm:text-2xl md:text-[1.7rem] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                        {service.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary transition-colors duration-300 group-hover:text-white/75 sm:text-[15px]">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Services;
