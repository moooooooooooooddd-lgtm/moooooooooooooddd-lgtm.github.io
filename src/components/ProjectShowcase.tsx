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

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  const DirectionalArrow = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      id="works"
      className="border-t border-[var(--border)] py-24 sm:py-32"
      aria-labelledby="works-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              id="works-heading"
              className="text-3xl font-extrabold tracking-tight sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              {portfolioData.projectsSection.heading[lang]}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              {portfolioData.projectsSection.subtitle[lang]}
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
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
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] shadow-[0_0_24px_rgba(79,139,255,0.35)]'
                      : 'border-[var(--border)] bg-[var(--bg-elevated)]/70 text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                  }`}
                >
                  {f.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Perspective Tilted Spatial Monograph Plates */}
        <div className="mt-14 space-y-10">
          {filtered.map((project, idx) => {
            const isLead = idx === 0 && category === 'all';
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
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
                  className={`group grid cursor-pointer grid-cols-1 gap-8 rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)]/90 p-5 backdrop-blur-md hover:border-[var(--accent)]/60 hover:shadow-[var(--shadow-plate)] sm:p-8 ${
                    isLead
                      ? 'lg:grid-cols-[1.35fr_1fr] lg:items-center'
                      : 'lg:grid-cols-[1fr_1.15fr] lg:items-center'
                  }`}
                >
                  {/* Image Plate */}
                  <div
                    className={`relative z-10 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-plate)] ${
                      idx % 2 === 1 && !isLead ? 'lg:order-2' : ''
                    }`}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={project.cover}
                        alt={project.title[lang]}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between">
                      <span
                        dir="ltr"
                        className="font-mono-measure rounded-full border border-white/15 bg-black/65 px-3 py-1 text-xs font-medium text-white backdrop-blur-md"
                      >
                        {project.year}
                      </span>
                      {project.isSample && (
                        <span className="rounded-full border border-white/15 bg-black/65 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
                          {portfolioData.projectsSection.sampleBadge[lang]}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Monograph Content */}
                  <div className="relative z-10 flex flex-col justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                        <span>{project.metrics[lang]}</span>
                      </div>

                      <h3 className="mt-4 text-2xl font-extrabold leading-snug text-[var(--ink)] sm:text-3xl">
                        {project.title[lang]}
                      </h3>

                      <p className="mt-3.5 max-w-[60ch] text-base leading-relaxed text-[var(--ink-secondary)]">
                        {project.summary[lang]}
                      </p>

                      <p className="mt-4 text-xs text-[var(--ink-muted)]">
                        {project.role[lang]}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-measure rounded-full border border-[var(--border)] bg-[var(--bg)]/80 px-3 py-1 text-xs text-[var(--ink-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                        <span>{portfolioData.projectsSection.viewCaseStudy[lang]}</span>
                        <DirectionalArrow className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                      </span>

                      <div
                        className="flex items-center gap-4"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>{portfolioData.projectsSection.liveDemo[lang]}</span>
                        </a>
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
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
          })}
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-lg sm:p-6"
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
              className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--bg-plate)]">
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
                  <span className="font-mono-measure text-xs text-[var(--ink-muted)]">
                    {selectedProject.year} · {selectedProject.role[lang]}
                  </span>
                  <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                    {selectedProject.metrics[lang]}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold leading-snug text-[var(--ink)] sm:text-3xl">
                  {selectedProject.title[lang]}
                </h3>

                <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-bold text-[var(--ink)]">
                      {portfolioData.projectsSection.modalLabels.challenge[lang]}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {selectedProject.challenge[lang]}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[var(--ink)]">
                      {portfolioData.projectsSection.modalLabels.workflow[lang]}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {selectedProject.aiWorkflow[lang]}
                    </p>
                  </div>
                </div>

                <div className="mt-7 border-t border-[var(--border)] pt-6">
                  <h4 className="text-sm font-bold text-[var(--ink)]">
                    {portfolioData.projectsSection.modalLabels.deliverables[lang]}
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.deliverables[lang].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-measure rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs text-[var(--ink-secondary)]"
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
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>{portfolioData.projectsSection.liveDemo[lang]}</span>
                    </a>
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--bg-plate)]"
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
