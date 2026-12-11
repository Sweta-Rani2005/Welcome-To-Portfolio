import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDownRight,
  ArrowRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  User,
} from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolio';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.animatedRoles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="relative pt-24 pb-12 sm:pt-28 lg:pt-32 overflow-hidden">
      {/* Subtle architectural grid and warm orange ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_72%_20%,rgba(255,107,26,0.12),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 25%, #000 40%, transparent 100%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* Main 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-zinc-400 mb-6">
              <span className="text-[#FF6B1A] font-medium">{PROFILE.degreeShort}</span>
              <span aria-hidden="true" className="text-zinc-600">
                /
              </span>
              <span>{PROFILE.institution}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.06] text-white">
              Hi, I&apos;m{' '}
              <span className="text-white">
                Sweta Rani<span className="text-[#FF6B1A]">.</span>
              </span>
            </h1>

            {/* Subtitle + Animated Text */}
            <p className="mt-4 text-base sm:text-lg font-medium text-zinc-200">
              {PROFILE.subtitle}
            </p>

            <div className="mt-3 h-7 flex items-center overflow-hidden">
              <span className="text-xs font-mono text-zinc-500 mr-2.5 select-none">Focus:</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={PROFILE.animatedRoles[roleIndex]}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="text-sm sm:text-base font-medium text-[#FF6B1A]"
                >
                  {PROFILE.animatedRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-zinc-400 max-w-xl">
              {PROFILE.intro}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#FF6B1A] hover:bg-[#ff7d36] text-white text-sm font-semibold transition-all active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <motion.a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#FF6B1A]/12 hover:bg-[#FF6B1A]/20 border border-[#FF6B1A]/60 hover:border-[#FF6B1A] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4 text-[#FF6B1A]" aria-hidden="true" />
                <span>View Resume</span>
              </motion.a>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#141418] hover:bg-[#1c1c22] border border-white/12 hover:border-white/25 text-zinc-100 text-sm font-semibold transition-all active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Contact Me</span>
                <ArrowDownRight className="w-4 h-4 text-[#FF6B1A]" aria-hidden="true" />
              </button>
            </div>

            {/* Social Links & Direct Mail */}
            <div className="mt-9 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-5">
              <span className="text-xs font-medium text-zinc-500">Connect</span>
              <div className="flex items-center gap-2.5">
                <motion.a
                  href={PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sweta Rani on LinkedIn"
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#111114] border border-white/[0.09] hover:border-[#FF6B1A]/70 hover:bg-[#17171c] text-zinc-200 hover:text-white text-xs font-medium transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#FF6B1A]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </motion.a>

                <motion.a
                  href={PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sweta Rani on GitHub"
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#111114] border border-white/[0.09] hover:border-[#FF6B1A]/70 hover:bg-[#17171c] text-zinc-200 hover:text-white text-xs font-medium transition-colors"
                >
                  <Github className="w-4 h-4 text-[#FF6B1A]" aria-hidden="true" />
                  <span>GitHub</span>
                </motion.a>

                <motion.a
                  href={`mailto:${PROFILE.contact.email}`}
                  aria-label="Email Sweta Rani"
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#111114] border border-white/[0.09] hover:border-[#FF6B1A]/70 hover:bg-[#17171c] text-zinc-200 hover:text-white text-xs font-medium transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#FF6B1A]" aria-hidden="true" />
                  <span className="hidden sm:inline">Email</span>
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Portrait & Developer-Themed Architectural Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 rounded-2xl bg-[#111114] border border-white/[0.09] p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
              {/* Subtle top developer bar */}
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/[0.07]">
                <span className="font-mono text-xs text-zinc-400">profile.ts</span>
                <span className="font-mono text-xs text-zinc-500">B.Tech CSE · 2023–2027</span>
              </div>

              {/* Portrait Container */}
              <div className="relative rounded-xl overflow-hidden bg-[#18181d] aspect-[4/4.2] lg:aspect-auto lg:min-h-[340px] flex-1">
                {!imgError ? (
                  <img
                    src={PROFILE.portraitUrl}
                    alt="Sweta Rani — B.Tech CSE Student and Software Developer"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1b1b21] to-[#101014] p-6 text-center">
                    <User className="w-12 h-12 text-[#FF6B1A] mb-3" />
                    <span className="font-display text-lg font-semibold text-white">
                      {PROFILE.fullName}
                    </span>
                    <span className="text-xs text-zinc-400 mt-1">{PROFILE.degreeShort}</span>
                  </div>
                )}

                {/* Measured gradient scrim for text legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070708]/95 via-[#070708]/55 to-transparent"
                />

                {/* Overlay Location & Academic Anchor */}
                <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-display text-base font-semibold text-white">
                      {PROFILE.fullName}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-zinc-300">
                      <MapPin className="w-3.5 h-3.5 text-[#FF6B1A] shrink-0" aria-hidden="true" />
                      <span>{PROFILE.contact.location}</span>
                    </p>
                  </div>
                  <div className="text-right font-mono">
                    <span className="block text-[11px] text-zinc-400">CGPA</span>
                    <span className="text-sm font-semibold text-[#FF6B1A] tabular-nums">
                      7.43/10
                    </span>
                  </div>
                </div>
              </div>

              {/* Compact Developer Code Snippet Footer */}
              <div className="mt-4 pt-3.5 border-t border-white/[0.07] font-mono text-xs text-zinc-400 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-500">stack</span>
                  <span className="text-zinc-200 truncate">Python · C++ · Java · JavaScript</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-500">databases</span>
                  <span className="text-zinc-200 truncate">MySQL · PostgreSQL · DBMS</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Proof Metrics Row below the Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 border-y border-white/[0.08] divide-y sm:divide-y-0 lg:divide-x divide-white/[0.08]"
        >
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="py-6 px-4 sm:px-6 flex flex-col justify-between gap-1.5"
            >
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums tracking-tight">
                {metric.value}
                {metric.suffix && (
                  <span className="text-[#FF6B1A] text-lg sm:text-xl font-medium">
                    {metric.suffix}
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-zinc-400">{metric.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="mt-12 border-b border-white/[0.06] py-3.5 overflow-hidden select-none"
      >
        <div className="animate-marquee flex items-center gap-10 text-xs font-mono text-zinc-500">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 shrink-0 pr-10">
              <span>Software Development</span>
              <span className="text-[#FF6B1A]">·</span>
              <span>Web Technologies</span>
              <span className="text-[#FF6B1A]">·</span>
              <span>Python &amp; Flask</span>
              <span className="text-[#FF6B1A]">·</span>
              <span>MySQL &amp; PostgreSQL</span>
              <span className="text-[#FF6B1A]">·</span>
              <span>Data Structures &amp; OOP</span>
              <span className="text-[#FF6B1A]">·</span>
              <span>Computer Networks &amp; OS</span>
              <span className="text-[#FF6B1A]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
