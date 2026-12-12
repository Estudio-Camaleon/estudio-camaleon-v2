"use client";

import { useState } from "react";
import Image from "next/image";
import { getPortfolioData, Project } from "@/data/portfolio";
import ProjectModal from "@/components/portfolio/ProjectModal";
import Link from "next/link";
import { useI18n } from "@/i18n/LocaleProvider";
import { localizedHref } from "@/i18n/config";
import { MagicCard } from "@/components/ui/MagicCard";

export default function Portfolio() {
  const { locale, dict } = useI18n();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const featuredProjects = getPortfolioData(locale).slice(0, 3);

  const handleOpenModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section
      id="portfolio"
      className="py-24 bg-bg-dark relative overflow-hidden"
    >
      <div className="parallax-layer container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/45">
              {dict.homePortfolio.badge}
            </p>
            <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tight text-white">
              {dict.homePortfolio.title1}
              <span className="block text-primary/90">{dict.homePortfolio.title2}</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/55">
              {dict.homePortfolio.subtitle}
            </p>
          </div>

          <Link
            href={localizedHref(locale, "/portfolio")}
            className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.04]"
          >
            {dict.homePortfolio.cta}
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <MagicCard
              key={`${project.title}-${index}`}
              onClick={() => handleOpenModal(project)}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.img}
                  alt={project.title}
                  fill
                  className="object-cover transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority={index < 3}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#212121] via-[#212121]/20 to-transparent opacity-85" />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div className="transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1">
                  <h3 className="text-2xl font-bold leading-tight text-white transition-colors duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:text-[#00ff87]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/68 transition-colors duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:text-white/85">
                    {project.description}
                  </p>
                </div>
              </div>
            </MagicCard>
          ))}
        </div>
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
