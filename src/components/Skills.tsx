import { motion } from 'motion/react';
import { Code2, Cpu, Database, Globe, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  web: Globe,
  database: Database,
  tools: Wrench,
  'core-cs': Cpu,
};

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 border-t border-white/[0.07]">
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
            <p className="font-mono text-xs text-[#FF6B1A] mb-3">02. Technical Skills</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Languages, web stack, and core foundations.
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Core technologies and computer science fundamentals applied across coursework,
            internships, and personal builds.
          </p>
        </motion.div>

        {/* Animated Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = CATEGORY_ICONS[group.id] ?? Code2;
            const isWideOnDesktop = index === 4;

            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className={`group rounded-2xl bg-[#111114] border border-white/[0.08] hover:border-[#FF6B1A]/45 p-6 transition-colors duration-200 flex flex-col justify-between ${
                  isWideOnDesktop ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div>
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        0{index + 1}
                      </span>
                      <h3 className="font-display text-xl font-semibold text-white mt-1">
                        {group.category}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1">{group.subtitle}</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] group-hover:border-[#FF6B1A]/40 group-hover:bg-[#FF6B1A]/10 flex items-center justify-center shrink-0 transition-colors">
                      <Icon
                        className="w-5 h-5 text-zinc-300 group-hover:text-[#FF6B1A] transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  {/* Clean architectural skill list (zero pill clutter) */}
                  <ul
                    className={`grid gap-2.5 pt-4 border-t border-white/[0.07] ${
                      isWideOnDesktop ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'
                    }`}
                  >
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center justify-between py-2 px-3 rounded-lg bg-[#16161b]/80 border border-white/[0.05] group-hover:border-white/[0.09] transition-colors"
                      >
                        <span className="text-sm font-medium text-zinc-200">{skill}</span>
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[#FF6B1A]/60 group-hover:bg-[#FF6B1A] transition-colors"
                        />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-3 border-t border-white/[0.05] flex items-center justify-between text-xs text-zinc-500 font-mono tabular-nums">
                  <span>{group.skills.length} competencies</span>
                  <span className="text-zinc-600 group-hover:text-[#FF6B1A] transition-colors">
                    {group.category}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
