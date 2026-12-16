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
    <footer className="relative z-50 bg-bg-dark border-t border-border-dark pt-14 md:pt-20 pb-10 sm:pb-14 overflow-hidden">
      <div className="absolute inset-0 bg-bg-dark -z-10" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 select-none"
      >
        <Image
          src="/images/footer/footer-telefono.jpeg"
          alt=""
          fill
          sizes="(min-width: 768px) 0px, 100vw"
          className="object-cover object-center md:hidden"
        />
        <Image
          src="/images/footer/footer-v2.webp"
          alt=""
          fill
          sizes="(min-width: 768px) 100vw, 0px"
          className="hidden object-cover object-[18%_bottom] sm:object-[35%_bottom] md:block"
        />
        <div className="absolute inset-0 bg-[#030504]/70 sm:bg-[#030504]/55" />
      </div>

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


      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 md:gap-12 mb-12 md:mb-16 text-pretty">
          <div className="col-span-2 lg:col-span-1 flex flex-col gap-4 md:gap-6 min-w-0">
            <div className="relative w-56 h-14">
              <Image
                src="/icons/Logowebjunto.svg"
                alt="Estudio Camaleón Logo"
                fill
                className="object-contain"
              />
            </div>
            <p className="text-text-secondary/90 leading-relaxed text-sm lg:text-base sm:pr-4 max-w-sm">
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

          <div className="min-w-0">
            <h4 className="font-bold text-white mb-4 lg:mb-8 uppercase tracking-[0.2em] text-xs border-b border-primary/30 pb-2 inline-block">
              {dict.footer.navigation}
            </h4>
            <ul className="space-y-2.5 lg:space-y-4 text-white/80">
              {navigation.map((item) => (
                <li key={item.href} className="flex items-center">
                  <Link
                    href={item.href}
                    className="inline-block text-sm lg:text-base font-medium text-white/80 transition-all duration-300 hover:translate-x-1 hover:text-primary motion-reduce:transition-none motion-reduce:hover:translate-x-0"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div id="contacto" className="scroll-mt-24 min-w-0">
            <h4 className="font-bold text-white mb-4 lg:mb-8 uppercase tracking-[0.2em] text-xs border-b border-primary/30 pb-2 inline-block">
              {dict.footer.contact}
            </h4>
            <ul className="space-y-3 lg:space-y-5 text-white/80">
              <li className="flex items-start gap-3">
                <FiMapPin className="text-primary text-xl shrink-0 mt-0.5" />
                <span className="text-sm lg:text-base font-medium">
                  {dict.footer.location}
                </span>
              </li>
              <li className="flex items-start sm:items-center gap-3 group min-w-0">
                <FiMail className="text-primary text-xl shrink-0 mt-0.5 sm:mt-0 group-hover:rotate-12 transition-transform" />
                <a
                  href="mailto:estudiocamaleontuc@gmail.com"
                  className="text-white/90 group-hover:text-white transition-colors text-xs sm:text-sm lg:text-base break-all sm:break-normal"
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

        <div className="relative pt-6 md:pt-8 border-t border-white/10 flex justify-center items-center">
          <p className="text-white/75 text-[11px] uppercase tracking-widest text-center leading-relaxed">
            © {currentYear} {dict.footer.copyright}
          </p>
        </div>
      </div>

      <a
        href="https://wa.me/5493813583226"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={dict.footer.ariaWhatsapp}
        className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-[100] bg-[#25D366] p-3.5 sm:p-4 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-all active:scale-95"
      >
        <FaWhatsapp className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </a>
    </footer>
  );
};

export default Footer;