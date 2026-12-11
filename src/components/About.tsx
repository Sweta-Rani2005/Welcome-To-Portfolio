import { motion } from 'motion/react';
import { ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start"
        >
          {/* Left Column: Section Title */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-[#FF6B1A] mb-3">01. About</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Building a strong engineering foundation.
            </h2>
            <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
              Academic rigor in Computer Science paired with practical software, web, and IoT
              experience.
            </p>
          </div>

          {/* Right Column: Editorial Prose + Structured Profile Facts */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <span className="block text-xs text-zinc-500 mb-1">Academic Program</span>
                <p className="text-sm font-semibold text-white">
                  B.Tech Computer Science and Engineering
                </p>
                <p className="text-xs text-zinc-400 mt-0.5">{PROFILE.institution}</p>
              </div>

              <div>
                <span className="block text-xs text-zinc-500 mb-1">Academic Standing</span>
                <p className="text-sm font-semibold text-white font-mono tabular-nums">
                  CGPA {PROFILE.cgpa}
                </p>
                <p className="text-xs text-zinc-400 mt-0.5">Batch of 2023 – 2027</p>
              </div>

              <div>
                <span className="block text-xs text-zinc-500 mb-1">Core Focus Areas</span>
                <p className="text-sm font-semibold text-white">
                  Software Development &amp; Web Technologies
                </p>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Python, C++, Java, HTML, CSS, JavaScript, SQL
                </p>
              </div>

              <div>
                <span className="block text-xs text-zinc-500 mb-1">Base Location</span>
                <p className="text-sm font-semibold text-white">{PROFILE.contact.location}</p>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Open to software &amp; web development internships and roles
                </p>
              </div>
            </div>

            {/* Resume Download & Verified Developer Profiles */}
            <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
              <motion.a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-[#FF6B1A] hover:bg-[#ff7d36] text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,107,26,0.22)] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </motion.a>

              <motion.a
                href={PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#111114] border border-white/[0.09] hover:border-[#FF6B1A]/60 text-sm font-medium text-zinc-200 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Linkedin className="w-4 h-4 text-[#FF6B1A]" aria-hidden="true" />
                <span>LinkedIn Profile</span>
                <ArrowUpRight
                  className="w-4 h-4 text-zinc-500 group-hover:text-[#FF6B1A] transition-colors"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.a
                href={PROFILE.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#111114] border border-white/[0.09] hover:border-[#FF6B1A]/60 text-sm font-medium text-zinc-200 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4 text-[#FF6B1A]" aria-hidden="true" />
                <span>GitHub Repositories</span>
                <ArrowUpRight
                  className="w-4 h-4 text-zinc-500 group-hover:text-[#FF6B1A] transition-colors"
                  aria-hidden="true"
                />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
