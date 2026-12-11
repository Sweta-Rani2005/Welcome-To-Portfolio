import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Briefcase, Calendar, Award, ExternalLink, FileClock } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

type ExpFilter = 'All' | 'Internship' | 'Training';

export function Experience() {
  const [filter, setFilter] = useState<ExpFilter>('All');

  const filtered =
    filter === 'All' ? EXPERIENCES : EXPERIENCES.filter((item) => item.type === filter);

  return (
    <section id="experience" className="py-20 sm:py-24 border-t border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header + Filter Controls */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="font-mono text-xs text-[#FF6B1A] mb-3">04. Internship &amp; Training</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Practical industry exposure.
            </h2>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter experience by type"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#111114]/90 backdrop-blur-md border border-white/[0.08] self-start md:self-auto"
          >
            {(['All', 'Internship', 'Training'] as ExpFilter[]).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#FF6B1A] text-white'
                      : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {tab === 'All' ? `All (${EXPERIENCES.length})` : tab}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Experience Timeline Grid */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-6 top-4 bottom-4 w-px bg-white/[0.09]"
          />

          <div className="space-y-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((exp, idx) => (
                <motion.article
                  key={exp.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative md:pl-16"
                >
                  {/* Desktop Timeline Marker */}
                  <div
                    aria-hidden="true"
                    className="hidden md:flex absolute left-2 top-7 w-8 h-8 rounded-full bg-[#111114] border border-[#FF6B1A]/60 items-center justify-center text-[#FF6B1A]"
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                  </div>

                  <motion.div
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-2xl bg-[#111114]/90 backdrop-blur-md border border-white/[0.08] hover:border-[#FF6B1A]/45 p-6 sm:p-7 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-400 mb-2">
                          <span className="text-[#FF6B1A] font-medium">{exp.type}</span>
                          <span aria-hidden="true" className="text-zinc-600">
                            ·
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-zinc-300">
                            <Calendar className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
                            {exp.duration}
                          </span>
                          {exp.grade && (
                            <>
                              <span aria-hidden="true" className="text-zinc-600">
                                ·
                              </span>
                              <span className="inline-flex items-center gap-1 font-mono font-medium text-white">
                                <Award className="w-3.5 h-3.5 text-[#FF6B1A]" aria-hidden="true" />
                                {exp.grade}
                              </span>
                            </>
                          )}
                        </div>

                        <h3 className="font-display text-xl font-semibold text-white">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-zinc-300 mt-0.5">
                          {exp.organization}
                        </p>
                      </div>

                      {exp.certificateUrl ? (
                        <motion.a
                          href={exp.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${exp.role} certificate from ${exp.organization} (opens in new tab)`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#FF6B1A]/12 hover:bg-[#FF6B1A] text-[#FF8542] hover:text-white border border-[#FF6B1A]/35 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 self-start"
                        >
                          <span>View Certificate</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </motion.a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 whitespace-nowrap shrink-0 self-start sm:pt-1">
                          <FileClock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          Certificate link pending
                        </span>
                      )}
                    </div>

                    <p className="mt-4 pt-4 border-t border-white/[0.07] text-sm text-zinc-400 leading-relaxed">
                      {exp.summary}
                    </p>
                  </motion.div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
