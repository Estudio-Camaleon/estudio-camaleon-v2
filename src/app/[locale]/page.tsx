"use client";

import { useEffect } from "react";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import StudioIntro from "@/components/home/StudioIntro";
import TechCarousel from "@/components/home/TechCarousel";
import Portfolio from "@/components/home/Portfolio";
import Process from "@/components/home/Process";
import Footer from "@/components/layout/Footer";
import ParallaxSection from "@/components/ui/ParallaxSection";

export default function Home() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) {
      const el = document.getElementById(id);
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView());
        return;
      }
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-bg-dark">
      <Navbar />
      <Hero />
      <ParallaxSection distance={40}>
        <TechCarousel />
      </ParallaxSection>

      <div className="relative isolate bg-[#030504]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-x-0 top-0 aspect-[704/1520] w-full overflow-hidden md:inset-0 md:aspect-auto md:h-full">
            <Image
              src="/images/fondo/home-portafolio-mobile.webp"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-top md:hidden"
            />
            <Image
              src="/images/fondo/home-portafolio.webp"
              alt=""
              fill
              sizes="100vw"
              className="hidden object-cover object-center md:block"
            />
            <div className="absolute inset-0 bg-[#030504]/60 md:bg-[#030504]/80" />
            <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-[#030504] md:hidden" />
          </div>
        </div>
        <StudioIntro />
        <ParallaxSection distance={160}>
          <Portfolio />
        </ParallaxSection>
      </div>
      <ParallaxSection distance={120}>
        <Process />
      </ParallaxSection>
      <Footer />
    </main>
  );
}
