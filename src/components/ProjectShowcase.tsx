import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpLeft, ArrowUpRight, Check, ExternalLink, Github, X } from 'lucide-react';
import {
  Lang,
  portfolioData,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolio';
import { TiltCard3D } from './TiltCard3D';

interface ProjectShowcaseProps {
  lang: Lang;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ lang }) => {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered = useMemo(() => {
    if (category === 'all') return portfolioData.projects;
    return portfolioData.projects.filter((p) => p.category === category);
  }, [category]);

  const startWingProjects = useMemo(
    () => filtered.filter((_, idx) => idx % 2 === 0),
    [filtered]
  );
  const endWingProjects = useMemo(
    () => filtered.filter((_, idx) => idx % 2 === 1),
    [filtered]
  );

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  const DirectionalArrow = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const renderProjectCard = (project: ProjectItem) => (
    <motion.article
      key={project.id}
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <TiltCard3D
        maxTilt={4.5}
        onClick={() => setSelectedProject(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setSelectedProject(project);
          }
        }}
        className="group cursor-pointer overflow-hidden rounded-3xl border border-white/12 bg-[#070b14]/74 p-4 backdrop-blur-xl transition-all duration-300 hover:border-[var(--accent)]/60 hover:bg-[#090f1c]/86 hover:shadow-[var(--shadow-plate)] sm:p-5"
      >
        <div className="relative z-10 overflow-hidden rounded-2xl border border-white/10 bg-black/50">
          <div className="aspect-[16/10] w-full overflow-hidden">
            <img
              src={project.cover}
              alt={project.title[lang]}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
          </div>
          <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between">
            <span
              dir="ltr"
              className="font-mono-measure rounded-full border border-white/15 bg-black/65 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-md"
            >
              {project.year}
            </span>
            {project.isSample && (
              <span className="rounded-full border border-white/15 bg-black/65 px-2.5 py-0.5 text-[10px] font-medium text-white/90 backdrop-blur-md">
                {portfolioData.projectsSection.sampleBadge[lang]}
              </span>
            )}
          </div>
        </div>

        <div className="relative z-10 mt-4">
          <span className="inline-block rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-2)]">
            {project.metrics[lang]}
          </span>

          <h3 className="mt-3 text-lg font-extrabold leading-[1.4] text-white sm:text-xl">
            {project.title[lang]}
          </h3>

          <p className="mt-2 text-sm leading-[1.8] text-slate-300">
            {project.summary[lang]}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono-measure rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-3.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white transition-colors group-hover:text-[var(--accent-2)]">
              <span>{portfolioData.projectsSection.viewCaseStudy[lang]}</span>
              <DirectionalArrow className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </span>

            <div
              className="flex items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 transition-colors hover:text-[var(--accent-2)]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{lang === 'ar' ? 'معاينة' : 'Live'}</span>
              </a>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 transition-colors hover:text-[var(--accent-2)]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </TiltCard3D>
    </motion.article>
  );

  return (
    <section
      id="works"
      className="relative py-20 sm:py-28"
      aria-labelledby="works-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header Split — Left & Right Wings with Open Center */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,390px)_1fr_minmax(0,390px)] lg:items-end">
          <div className="rounded-3xl border border-white/12 bg-[#070b14]/72 p-6 backdrop-blur-xl">
            <h2
              id="works-heading"
              className={`font-extrabold text-white ${
                lang === 'ar'
                  ? 'text-2xl leading-[1.38] sm:text-3xl'
                  : 'text-2xl tracking-tight sm:text-3xl'
              }`}
            >
              {portfolioData.projectsSection.heading[lang]}
            </h2>
            <p className="mt-2.5 text-sm leading-[1.8] text-slate-300">
              {portfolioData.projectsSection.subtitle[lang]}
            </p>
          </div>

          {/* Open Center Channel over the live Hero Cinema Subject */}
          <div className="hidden lg:block" aria-hidden="true" />

          <div
            className="flex flex-wrap items-center gap-2 rounded-3xl border border-white/12 bg-[#070b14]/72 p-4 backdrop-blur-xl lg:justify-end"
            role="tablist"
            aria-label={portfolioData.projectsSection.heading[lang]}
          >
            {portfolioData.projectsSection.filters.map((f) => {
              const active = category === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(f.key)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]'
                      : 'border-white/12 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {f.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Left & Right Split Floating Project Columns — Center Stays 100% Open */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,400px)_1fr_minmax(0,400px)] lg:items-start">
          <div className="space-y-6">{startWingProjects.map(renderProjectCard)}</div>

          {/* Open Center Viewing Channel */}
          <div className="hidden lg:block" aria-hidden="true" />

          <div className="space-y-6 lg:mt-16">{endWingProjects.map(renderProjectCard)}</div>
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-lg sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title[lang]}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0a0f1c] text-white shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                <img
                  src={selectedProject.cover}
                  alt={selectedProject.title[lang]}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label={portfolioData.projectsSection.modalLabels.close[lang]}
                  className="absolute end-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-md transition-transform hover:scale-105"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono-measure text-xs text-slate-400">
                    {selectedProject.year} · {selectedProject.role[lang]}
                  </span>
                  <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-2)]">
                    {selectedProject.metrics[lang]}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold leading-[1.38] text-white sm:text-3xl">
                  {selectedProject.title[lang]}
                </h3>

                <div className="mt-7 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      {portfolioData.projectsSection.modalLabels.challenge[lang]}
                    </h4>
                    <p className="mt-2 text-sm leading-[1.85] text-slate-300">
                      {selectedProject.challenge[lang]}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      {portfolioData.projectsSection.modalLabels.workflow[lang]}
                    </h4>
                    <p className="mt-2 text-sm leading-[1.85] text-slate-300">
                      {selectedProject.aiWorkflow[lang]}
                    </p>
                  </div>
                </div>

                <div className="mt-7 border-t border-white/10 pt-6">
                  <h4 className="text-sm font-bold text-white">
                    {portfolioData.projectsSection.modalLabels.deliverables[lang]}
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.deliverables[lang].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-2)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-measure rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>{portfolioData.projectsSection.liveDemo[lang]}</span>
                    </a>
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                    >
                      <Github className="h-4 w-4" />
                      <span>{portfolioData.projectsSection.sourceCode[lang]}</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
