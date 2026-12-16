"use client";

import { useState } from "react";
import { getPortfolioData, Project } from "@/data/portfolio";
import ProjectModal from "@/components/portfolio/ProjectModal";
import PerspectiveGallery from "@/components/portfolio/PerspectiveGallery";
import { useI18n } from "@/i18n/LocaleProvider";

export default function Portfolio() {
  const { locale, dict } = useI18n();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const featuredProjects = getPortfolioData(locale).slice(0, 6);

  const handleOpenModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section
      id="portfolio"
      className="scroll-mt-24 py-24 relative overflow-hidden"
    >
      <div className="parallax-layer container mx-auto px-6 relative z-10">
        <div className="mb-10 max-w-2xl">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/45">
            {dict.homePortfolio.badge}
          </p>
          <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tight text-white">
            {dict.homePortfolio.title1}
            <span className="hero-gradient-text block">{dict.homePortfolio.title2}</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/55">
            {dict.homePortfolio.subtitle}
          </p>
        </div>

        <PerspectiveGallery
          projects={featuredProjects}
          onOpenModal={handleOpenModal}
          showHeader={false}
          embedded
        />
      </div>

      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        project={selectedProject}
      />

      <div className="absolute -right-24 top-1/3 w-96 h-96 bg-primary/5 blur-[150px] rounded-full pointer-events-none" />
    </section>
  );
}
