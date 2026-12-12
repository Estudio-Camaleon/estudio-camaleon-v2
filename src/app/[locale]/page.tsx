"use client";

import { useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import TechCarousel from "@/components/home/TechCarousel";
import Portfolio from "@/components/home/Portfolio";
import Process from "@/components/home/Process";
import Footer from "@/components/layout/Footer";
import ParallaxSection from "@/components/ui/ParallaxSection";

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-bg-dark">
      <Navbar />
      <Hero />
      <ParallaxSection distance={40}>
        <TechCarousel />
      </ParallaxSection>
      <ParallaxSection distance={160}>
        <Portfolio />
      </ParallaxSection>
      <ParallaxSection distance={120}>
        <Process />
      </ParallaxSection>
      <Footer />
    </main>
  );
}
