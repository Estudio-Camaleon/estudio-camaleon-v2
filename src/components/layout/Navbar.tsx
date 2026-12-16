"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { FiMenu, FiX } from "react-icons/fi";
import { useI18n } from "@/i18n/LocaleProvider";
import { locales, localizedHref, type Locale } from "@/i18n/config";

function LanguageToggle({
  locale,
  onSwitch,
  label,
}: {
  locale: Locale;
  onSwitch: (locale: Locale) => void;
  label: string;
  compact?: boolean;
}) {
  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 backdrop-blur-sm"
      role="group"
      aria-label={label}
    >
      {locales.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onSwitch(option)}
          aria-pressed={option === locale}
          className={`rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${
            option === locale
              ? "bg-white/10 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
              : "text-white/45 hover:text-white/80"
          }`}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

const Navbar = () => {
  const { locale, dict } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const showAnim = useRef<gsap.core.Tween | null>(null);

  const navLinks = [
    { href: localizedHref(locale, "/"), label: dict.nav.home },
    { href: localizedHref(locale, "/servicios"), label: dict.nav.services },
    { href: localizedHref(locale, "/contact"), label: dict.nav.contact },
  ];

  const switchLocale = (nextLocale: Locale) => {
    if (nextLocale === locale) return;
    const rest = pathname.replace(/^\/(es|en)(?=\/|$)/, "");
    router.push(`/${nextLocale}${rest}`);
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    showAnim.current = gsap
      .from(navRef.current, {
        yPercent: -100,
        paused: true,
        duration: 0.3,
        ease: "power2.out",
      })
      .progress(1);

    ScrollTrigger.create({
      start: "top top",
      end: "max",
      onUpdate: (self) => {
        if (self.direction === -1) {
          showAnim.current?.play();
        } else {
          showAnim.current?.reverse();
        }

        setIsScrolled(self.scroll() > 50);
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <nav
        ref={navRef}
        className={`fixed top-0 left-0 w-full z-50 border-b border-transparent transition-[background-color,padding,box-shadow] duration-300 ${
          isScrolled
            ? "bg-bg-dark/95 backdrop-blur-md py-3 shadow-[0_10px_30px_rgba(0,0,0,0.2)]"
            : "bg-bg-dark/0 py-5 shadow-none"
        }`}
        style={{ WebkitBackfaceVisibility: "hidden", backfaceVisibility: "hidden", transform: "translateZ(0)" }}
      >
        <div className="max-w-8xl mx-auto px-6 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <Link
              href={localizedHref(locale, "/")}
              className="relative flex h-12 w-12 items-center justify-center transition-transform hover:scale-105 active:scale-95 md:h-14 md:w-14"
            >
              <Image
                src="/icons/logo-camaleon-redondo-negro.webp"
                alt="Estudio Camaleón"
                width={96}
                height={96}
                priority
                draggable={false}
                className="pointer-events-none h-full w-full select-none object-contain"
              />
            </Link>

            <div className="ms-auto flex items-center gap-2 md:gap-4">
              <div className="hidden md:flex items-center gap-1 pe-2">
                {navLinks.map((link) => {
                  const isContact = link.href.includes("/contact");
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      className={`rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-200 ${
                        isContact
                          ? "ml-2 text-white/90 ring-1 ring-white/15 hover:bg-white hover:text-bg-dark"
                          : isActive
                          ? "text-white bg-white/[0.06]"
                          : "text-white/60 hover:text-white hover:bg-white/[0.04]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>

              <LanguageToggle
                locale={locale}
                onSwitch={switchLocale}
                label={dict.nav.language}
              />

              <button
                type="button"
                aria-label={
                  isMobileMenuOpen ? dict.nav.closeMenu : dict.nav.openMenu
                }
                aria-expanded={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen((value) => !value)}
                className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/10 bg-white/[0.04] text-white/80 hover:border-white/25 hover:text-white transition-colors"
              >
                {isMobileMenuOpen ? (
                  <FiX className="w-5 h-5" />
                ) : (
                  <FiMenu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
              isMobileMenuOpen
                ? "max-h-[28rem] opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="mt-2 rounded-2xl border border-white/10 bg-bg-dark/95 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.4)] backdrop-blur-xl">
              <div className="grid gap-1.5">
                {navLinks.map((link) => {
                  const isContact = link.href.includes("/contact");
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={handleLinkClick}
                      className={`rounded-xl px-4 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] transition-all ${
                        isContact
                          ? "text-white ring-1 ring-white/15 bg-white/[0.04]"
                          : isActive
                          ? "bg-white/[0.06] text-white"
                          : "text-white/70 hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
