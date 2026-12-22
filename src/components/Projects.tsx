import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers,
  ShoppingBag,
  TrendingUp,
  X,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';

function FinanceDashboardPreview() {
  const bars = [
    { label: 'Jan', income: 78, expense: 48 },
    { label: 'Feb', income: 82, expense: 52 },
    { label: 'Mar', income: 75, expense: 44 },
    { label: 'Apr', income: 90, expense: 55 },
    { label: 'May', income: 86, expense: 46 },
    { label: 'Jun', income: 94, expense: 50 },
  ];

  return (
    <div className="relative h-56 sm:h-64 w-full bg-[#0b0b0e] p-5 flex flex-col justify-between overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#FF6B1A]/12 blur-2xl"
      />
      <div className="relative flex items-center justify-between border-b border-white/[0.07] pb-3">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[#FF6B1A]" aria-hidden="true" />
          <span className="font-mono text-xs text-zinc-200">Pennywise</span>
        </div>
        <span className="font-mono text-[11px] text-zinc-500">Flask · SQLite</span>
      </div>

      {/* Mini KPI row */}
      <div className="relative grid grid-cols-3 gap-3 my-3">
        <div className="rounded-lg bg-[#141419] border border-white/[0.06] p-2.5">
          <span className="block text-[10px] text-zinc-500">Monthly Income</span>
          <span className="font-mono text-xs sm:text-sm font-semibold text-white tabular-nums">
            Tracked
          </span>
        </div>
        <div className="rounded-lg bg-[#141419] border border-white/[0.06] p-2.5">
          <span className="block text-[10px] text-zinc-500">Expenses</span>
          <span className="font-mono text-xs sm:text-sm font-semibold text-zinc-300 tabular-nums">
            Categorized
          </span>
        </div>
        <div className="rounded-lg bg-[#141419] border border-[#FF6B1A]/30 p-2.5">
          <span className="block text-[10px] text-zinc-500">Savings Est.</span>
          <span className="font-mono text-xs sm:text-sm font-semibold text-[#FF6B1A] tabular-nums">
            Guidance
          </span>
        </div>
      </div>

      {/* Architectural bar visual */}
      <div className="relative flex items-end justify-between gap-2 h-20 pt-2">
        {bars.map((b) => (
          <div key={b.label} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
            <div className="w-full flex items-end justify-center gap-1 h-full">
              <div
                className="w-2.5 rounded-t-sm bg-[#FF6B1A]/85"
                style={{ height: `${b.income}%` }}
              />
              <div
                className="w-2.5 rounded-t-sm bg-zinc-700/90"
                style={{ height: `${b.expense}%` }}
              />
            </div>
            <span className="font-mono text-[10px] text-zinc-500">{b.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EcommercePreview() {
  const products = [
    { name: 'Tailored Jacket', cat: 'Outerwear', accent: true },
    { name: 'Cotton Shirt', cat: 'Essentials', accent: false },
    { name: 'Denim Line', cat: 'Casual', accent: false },
  ];

  return (
    <div className="relative h-56 sm:h-64 w-full bg-[#0b0b0e] p-5 flex flex-col justify-between overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 -left-10 w-48 h-48 rounded-full bg-[#FF6B1A]/10 blur-2xl"
      />
      <div className="relative flex items-center justify-between border-b border-white/[0.07] pb-3">
        <div className="flex items-center gap-2">
          <ShoppingBag className="w-4 h-4 text-[#FF6B1A]" aria-hidden="true" />
          <span className="font-mono text-xs text-zinc-200">Clothing Storefront</span>
        </div>
        <span className="font-mono text-[11px] text-zinc-500">Cart · Filter</span>
      </div>

      {/* Category Filter Strip */}
      <div className="relative flex items-center gap-3 text-[11px] font-mono text-zinc-500 my-2.5">
        <span className="text-[#FF6B1A] border-b border-[#FF6B1A] pb-0.5">All</span>
        <span>Outerwear</span>
        <span>Essentials</span>
        <span>Casual</span>
      </div>

      {/* Product Listing Grid Mock */}
      <div className="relative grid grid-cols-3 gap-2.5 flex-1">
        {products.map((p) => (
          <div
            key={p.name}
            className="rounded-lg bg-[#141419] border border-white/[0.07] p-2.5 flex flex-col justify-between"
          >
            <div
              className={`h-12 rounded-md mb-2 ${
                p.accent
                  ? 'bg-gradient-to-br from-[#FF6B1A]/35 to-[#1f1f26]'
                  : 'bg-gradient-to-br from-zinc-700/35 to-[#1b1b21]'
              }`}
            />
            <div>
              <p className="text-[11px] font-medium text-zinc-200 truncate">{p.name}</p>
              <p className="text-[10px] text-zinc-500 truncate">{p.cat}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="py-20 sm:py-24 border-t border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="font-mono text-xs text-[#FF6B1A] mb-3">05. Selected Projects</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Featured software &amp; web builds.
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Practical applications developed using Python, Flask, HTML, CSS, and JavaScript.
          </p>
        </motion.div>

        {/* 2-Column Project Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl bg-[#111114] border border-white/[0.08] hover:border-[#FF6B1A]/45 overflow-hidden transition-colors flex flex-col"
            >
              {/* Visual Preview Stage */}
              <div className="border-b border-white/[0.07] transition-transform duration-300 group-hover:scale-[1.015]">
                {project.visualType === 'finance' ? (
                  <FinanceDashboardPreview />
                ) : (
                  <EcommercePreview />
                )}
              </div>

              {/* Project Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-zinc-400 mb-2">
                    <span className="text-[#FF6B1A] font-medium">{project.category}</span>
                    <span className="font-mono text-zinc-500 tabular-nums">0{index + 1}</span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-white group-hover:text-[#FF6B1A] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Clean unboxed technology line */}
                  <div className="mt-5 pt-4 border-t border-white/[0.07] flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-zinc-300">
                    {project.technologies.map((tech, idx) => (
                      <span key={tech} className="inline-flex items-center gap-2.5">
                        <span>{tech}</span>
                        {idx < project.technologies.length - 1 && (
                          <span aria-hidden="true" className="text-zinc-600">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions: Only show external links when real URLs exist; always allow viewing full details */}
                <div className="mt-6 pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FF6B1A] transition-colors cursor-pointer"
                  >
                    <Layers className="w-4 h-4 text-[#FF6B1A]" aria-hidden="true" />
                    <span>Project Overview</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {(project.liveUrl || project.repoUrl) && (
                    <div className="flex flex-wrap items-center gap-2.5">
                      {project.repoUrl && (
                        <motion.a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View source code for ${project.title} on GitHub (opens in new tab)`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16161b] border border-white/10 hover:border-[#FF6B1A]/60 text-xs font-medium text-zinc-200 hover:text-white transition-colors whitespace-nowrap shrink-0"
                        >
                          <Github className="w-3.5 h-3.5 text-[#FF6B1A] shrink-0" aria-hidden="true" />
                          <span>{project.repoLabel ?? 'View Source Code'}</span>
                        </motion.a>
                      )}
                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open live demo for ${project.title} (opens in new tab)`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF6B1A] hover:bg-[#ff7d36] text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                        >
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Live Demo</span>
                        </motion.a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Overview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl bg-[#111114] border border-white/12 overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-2.5 text-xs text-zinc-400">
                  <span className="text-[#FF6B1A] font-medium">{selectedProject.category}</span>
                  <span aria-hidden="true">/</span>
                  <span>Project Details</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="border-b border-white/[0.08]">
                {selectedProject.visualType === 'finance' ? (
                  <FinanceDashboardPreview />
                ) : (
                  <EcommercePreview />
                )}
              </div>

              <div className="p-6 sm:p-7 space-y-5">
                <div>
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl font-bold text-white"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.08]">
                  <h4 className="text-xs font-mono text-zinc-500 mb-3">Key Capabilities</h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[#FF6B1A] mt-2 shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs font-mono text-zinc-400">
                    Stack: <span className="text-white">{selectedProject.technologies.join(' · ')}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {selectedProject.repoUrl && (
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16161b] border border-white/10 hover:border-[#FF6B1A]/60 text-xs font-medium text-zinc-200 hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <Github className="w-3.5 h-3.5 text-[#FF6B1A] shrink-0" aria-hidden="true" />
                        <span>{selectedProject.repoLabel ?? 'View Source Code'}</span>
                      </a>
                    )}
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF6B1A] hover:bg-[#ff7d36] text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="px-4 py-2 rounded-lg bg-[#1a1a20] hover:bg-[#222229] text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
