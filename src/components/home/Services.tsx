"use client";

import { getServicesData } from "@/data/services";
import { useI18n } from "@/i18n/LocaleProvider";
import { localizedHref } from "@/i18n/config";
import Link from "next/link";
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
      className="relative overflow-hidden bg-bg-dark py-20 sm:py-24 md:py-32"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-border-dark/80" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="title-main max-w-xl text-4xl leading-[0.95] sm:text-5xl lg:text-6xl">
              {dict.servicesSection.title}
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-text-secondary sm:text-lg">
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
                <Link
                  href={localizedHref(locale, "/portfolio")}
                  className="inline-flex w-full items-center justify-center rounded-xl border border-border-dark bg-white/5 px-6 py-3.5 font-bold text-white transition-all hover:border-primary hover:text-primary sm:w-auto"
                >
                  {dict.servicesSection.ctaPortfolio}
                </Link>
              </div>
            )}
          </div>

          <ol className="m-0 list-none border-t border-border-dark/80 p-0">
            {servicesData.map((service, index) => {
              const Icon = serviceIcons[service.icon];
              const color = serviceColors[index % serviceColors.length];

              return (
                <li
                  key={service.icon}
                  className="group relative border-b border-border-dark/80 py-7 transition-colors duration-300 hover:bg-white/[0.015] sm:py-8"
                >
                  <span
                    className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                    style={{ backgroundColor: color }}
                    aria-hidden="true"
                  />
                  <div className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-3 sm:gap-x-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:items-start">
                    <div
                      className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                      style={{
                        color,
                        borderColor: `${color}40`,
                        backgroundColor: `${color}14`,
                      }}
                    >
                      <Icon className="text-[20px]" aria-hidden="true" />
                    </div>

                    <div className="min-w-0 md:col-span-1">
                      <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl md:text-[1.7rem]">
                        {service.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-[15px]">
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
