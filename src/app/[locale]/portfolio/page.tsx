"use client";

import { useCallback, useMemo, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getPortfolioData, Project } from "@/data/portfolio";
import ProjectModal from "@/components/portfolio/ProjectModal";
import PerspectiveGallery from "@/components/portfolio/PerspectiveGallery";
import { useI18n } from "@/i18n/LocaleProvider";

export default function PortfolioPage() {
  const { locale, dict } = useI18n();
  const portfolioData = useMemo(() => getPortfolioData(locale), [locale]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const hasProjects = portfolioData.length > 0;

  const handleOpenModal = useCallback((project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#0B0D0C]">
      <Navbar />

      <div className="relative pt-24 md:pt-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_55%_60%_at_50%_0%,rgba(46,204,112,0.14),transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/30 to-transparent"
        />

        {!hasProjects ? (
          <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.35em] text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {dict.portfolioPage.badge}
            </span>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              {dict.portfolioPage.title}
            </h1>
            <p className="mt-6 max-w-md text-base font-light text-white/50">
              {dict.portfolioPage.empty}
            </p>
          </section>
        ) : (
          <PerspectiveGallery
            projects={portfolioData}
            onOpenModal={handleOpenModal}
          />
        )}
      </div>

      <ProjectModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        project={selectedProject}
      />

      <Footer />
    </main>
  );
}
