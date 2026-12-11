import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

export function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 border-t border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left Sticky Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-24 self-start"
          >
            <p className="font-mono text-xs text-[#FF6B1A] mb-3">03. Education</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Academic timeline.
            </h2>
            <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
              Consistent academic performance from secondary schooling through Computer Science and
              Engineering studies.
            </p>
          </motion.div>

          {/* Right Vertical Timeline */}
          <div className="lg:col-span-8 relative">
            {/* Vertical Timeline Track */}
            <div
              aria-hidden="true"
              className="absolute left-[15px] top-3 bottom-3 w-px bg-gradient-to-b from-[#FF6B1A] via-white/15 to-white/[0.05]"
            />

            <ol className="space-y-6">
              {EDUCATION.map((item, idx) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative pl-12"
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-6 w-8 h-8 rounded-full flex items-center justify-center border ${
                      idx === 0
                        ? 'bg-[#FF6B1A]/15 border-[#FF6B1A] text-[#FF6B1A]'
                        : 'bg-[#111114] border-white/15 text-zinc-400'
                    }`}
                  >
                    <GraduationCap className="w-4 h-4" />
                  </span>

                  {/* Timeline Card */}
                  <div className="rounded-2xl bg-[#111114] border border-white/[0.08] hover:border-white/[0.16] p-6 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400 mb-2">
                      <span className="font-mono tabular-nums text-[#FF6B1A] font-medium">
                        {item.period}
                      </span>
                      <span>{item.status}</span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                      {item.degree}
                    </h3>
                    <p className="text-sm text-zinc-400 mt-1">{item.institution}</p>

                    <div className="mt-4 pt-4 border-t border-white/[0.07] flex items-center justify-between">
                      <span className="text-xs text-zinc-500">{item.scoreLabel}</span>
                      <span className="font-mono text-base font-semibold text-white tabular-nums">
                        {item.scoreValue}
                      </span>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
