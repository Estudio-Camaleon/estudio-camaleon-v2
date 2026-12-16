"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPortfolioData, Project } from "@/data/portfolio";
import ProjectModal from "@/components/portfolio/ProjectModal";
import PerspectiveGallery from "@/components/portfolio/PerspectiveGallery";
import { useI18n } from "@/i18n/LocaleProvider";
import { localizedHref } from "@/i18n/config";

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
      className="relative isolate min-h-fit scroll-mt-24 overflow-x-clip py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-col gap-6 sm:mb-12 lg:mb-14 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/45">
              <span className="h-px w-6 bg-primary/70" />
              {dict.homePortfolio.badge}
            </p>
            <h2 className="text-4xl font-black leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              {dict.homePortfolio.title1}
              <span className="hero-gradient-text block">
                {dict.homePortfolio.title2}
              </span>
            </h2>
          </div>

          <div className="flex max-w-md flex-col gap-4 lg:items-end lg:pb-1 lg:text-right">
            <p className="text-sm leading-relaxed text-white/55 sm:text-base">
              {dict.homePortfolio.subtitle}
            </p>
            <Link
              href={localizedHref(locale, "/portfolio")}
              className="group inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/70 transition-colors duration-300 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {dict.homePortfolio.cta}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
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
    </section>
  );
}
