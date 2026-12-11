"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaWhatsapp,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";
import {
  FiMail,
  FiMapPin,
  FiCode,
  FiLayout,
  FiLayers,
  FiCpu,
  FiArrowRight,
} from "react-icons/fi";
import { useI18n } from "@/i18n/LocaleProvider";
import { localizedHref } from "@/i18n/config";

const Footer = () => {
  const { locale, dict } = useI18n();
  const currentYear = new Date().getFullYear();

  const navigation = [
    { label: dict.nav.portfolio, href: localizedHref(locale, "/portfolio") },
    { label: dict.nav.process, href: `${localizedHref(locale, "/")}#proceso` },
    { label: dict.nav.contact, href: localizedHref(locale, "/contact") },
    { label: dict.nav.team, href: localizedHref(locale, "/team") },
  ];

  return (
    <footer className="relative z-50 bg-bg-dark border-t border-border-dark pt-14 md:pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-0 bg-bg-dark -z-10" />

      <div
        className="absolute bottom-0 left-0 w-64 h-64 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(var(--color-primary, #39FF14) 1px, transparent 0)`,
          backgroundSize: "12px 12px",
          maskImage:
            "radial-gradient(circle at bottom left, black, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(circle at bottom left, black, transparent 70%)",
        }}
      />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_12px_#39FF14] animate-pulse pointer-events-none" />

      <div
        className="absolute bottom-0 right-0 w-64 h-64 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(var(--color-primary, #39FF14) 1px, transparent 0)`,
          backgroundSize: "12px 12px",
          maskImage:
            "radial-gradient(circle at bottom right, black, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(circle at bottom right, black, transparent 70%)",
        }}
      />
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_12px_#39FF14] animate-pulse pointer-events-none" />

      <div className="absolute inset-x-0 bottom-0 -z-10 pointer-events-none select-none">
        <Image
          src="/images/footer/neo-footer-rama.webp"
          alt=""
          aria-hidden
          width={2048}
          height={768}
          className="w-full h-auto opacity-[0.45]"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-24 -z-10 bg-gradient-to-t from-bg-dark via-bg-dark/70 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7 md:gap-12 mb-10 md:mb-16 text-pretty">
          <div className="col-span-2 lg:col-span-1 flex flex-col gap-4 md:gap-6">
            <div className="relative w-56 h-14">
              <Image
                src="/icons/Logowebjunto.svg"
                alt="Estudio Camaleón Logo"
                fill
                className="object-contain"
              />
            </div>
            <p className="text-text-secondary leading-relaxed text-sm lg:text-base pr-4">
              {dict.footer.tagline}
            </p>
            <div className="flex gap-5">
              <a
                href="https://www.instagram.com/estudiocamaleon.tuc/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/5 text-white hover:text-primary hover:bg-white/10 transition-all hover:-translate-y-1"
                aria-label={dict.footer.ariaInstagram}
              >
                <FaInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/camale%C3%B3n-programaci%C3%B3n-y-dise%C3%B1o"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/5 text-white hover:text-primary hover:bg-white/10 transition-all hover:-translate-y-1"
                aria-label={dict.footer.ariaLinkedin}
              >
                <FaLinkedinIn className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/Estudio-Camaleon"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/5 text-white hover:text-primary hover:bg-white/10 transition-all hover:-translate-y-1"
                aria-label={dict.footer.ariaGithub}
              >
                <FaGithub className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 lg:mb-8 uppercase tracking-[0.2em] text-xs border-b border-primary/30 pb-2 inline-block">
              {dict.footer.navigation}
            </h4>
            <ul className="space-y-2.5 lg:space-y-4 text-text-secondary">
              {navigation.map((item) => (
                <li key={item.href} className="group flex items-center gap-2">
                  <FiArrowRight className="w-3 h-3 text-primary opacity-0 group-hover:opacity-100 transition-all -ml-5 group-hover:ml-0" />
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors text-sm lg:text-base font-medium"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 lg:mb-8 uppercase tracking-[0.2em] text-xs border-b border-primary/30 pb-2 inline-block">
              {dict.footer.services}
            </h4>
            <ul className="space-y-3 lg:space-y-5 text-text-secondary">
              <li className="flex items-center gap-2 text-[13px] sm:text-sm lg:text-base group cursor-default">
                <FiCode className="text-primary group-hover:scale-125 transition-transform" />
                <span className="group-hover:text-white transition-colors">
                  {dict.footer.serviceItems.fullstack}
                </span>
              </li>
              <li className="flex items-center gap-2 text-[13px] sm:text-sm lg:text-base group cursor-default">
                <FiLayout className="text-primary group-hover:scale-125 transition-transform" />
                <span className="group-hover:text-white transition-colors">
                  {dict.footer.serviceItems.uiux}
                </span>
              </li>
              <li className="flex items-center gap-2 text-[13px] sm:text-sm lg:text-base group cursor-default">
                <FiCpu className="text-primary group-hover:scale-125 transition-transform" />
                <span className="group-hover:text-white transition-colors">
                  {dict.footer.serviceItems.apis}
                </span>
              </li>
              <li className="flex items-center gap-2 text-[13px] sm:text-sm lg:text-base group cursor-default">
                <FiLayers className="text-primary group-hover:scale-125 transition-transform" />
                <span className="group-hover:text-white transition-colors">
                  {dict.footer.serviceItems.systems}
                </span>
              </li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h4 className="font-bold text-white mb-4 lg:mb-8 uppercase tracking-[0.2em] text-xs border-b border-primary/30 pb-2 inline-block">
              {dict.footer.contact}
            </h4>
            <ul className="space-y-3 lg:space-y-5 text-text-secondary">
              <li className="flex items-start gap-3">
                <FiMapPin className="text-primary text-xl shrink-0" />
                <span className="text-sm lg:text-base font-medium">
                  {dict.footer.location}
                </span>
              </li>
              <li className="flex items-center gap-3 group">
                <FiMail className="text-primary text-xl shrink-0 group-hover:rotate-12 transition-transform" />
                <a
                  href="mailto:estudiocamaleontuc@gmail.com"
                  className="group-hover:text-white transition-colors text-xs xl:text-sm whitespace-nowrap"
                >
                  estudiocamaleontuc@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3 group">
                <FaWhatsapp className="text-primary text-xl shrink-0 group-hover:scale-110 transition-transform" />
                <a
                  href="https://wa.me/5493813583226"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group-hover:text-white transition-colors text-sm lg:text-base"
                >
                  +54 9 381 358-3226
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 md:pt-8 border-t border-border-dark/50 flex justify-center items-center">
          <p className="text-text-secondary/50 text-[10px] uppercase tracking-widest text-center">
            © {currentYear} {dict.footer.copyright}
          </p>
        </div>
      </div>

      <a
        href="https://wa.me/5493813583226"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={dict.footer.ariaWhatsapp}
        className="fixed right-6 bottom-6 z-[100] bg-[#25D366] p-4 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-all active:scale-95"
      >
        <FaWhatsapp className="w-6 h-6 text-white" />
      </a>
    </footer>
  );
};

export default Footer;
