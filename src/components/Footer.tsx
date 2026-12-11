import { motion } from 'motion/react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#0a0a0c]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Identity */}
        <div>
          <p className="font-display text-lg font-bold tracking-tight text-white">
            SWETA RANI<span className="text-[#FF6B1A]">.</span>
          </p>
          <p className="text-xs text-zinc-400 mt-1">Software &amp; Web Development</p>
        </div>

        {/* Social Media Icons */}
        <div className="flex items-center gap-2.5">
          <motion.a
            href={`mailto:${PROFILE.contact.email}`}
            aria-label="Email Sweta Rani"
            whileHover={{ y: -2, scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="w-10 h-10 rounded-lg bg-[#141418] border border-white/[0.08] hover:border-[#FF6B1A]/65 flex items-center justify-center text-zinc-300 hover:text-[#FF6B1A] transition-colors"
          >
            <Mail className="w-4 h-4" />
          </motion.a>
          <motion.a
            href={PROFILE.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Sweta Rani LinkedIn profile"
            whileHover={{ y: -2, scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="w-10 h-10 rounded-lg bg-[#141418] border border-white/[0.08] hover:border-[#FF6B1A]/65 flex items-center justify-center text-zinc-300 hover:text-[#FF6B1A] transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </motion.a>
          <motion.a
            href={PROFILE.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Sweta Rani GitHub repository"
            whileHover={{ y: -2, scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="w-10 h-10 rounded-lg bg-[#141418] border border-white/[0.08] hover:border-[#FF6B1A]/65 flex items-center justify-center text-zinc-300 hover:text-[#FF6B1A] transition-colors"
          >
            <Github className="w-4 h-4" />
          </motion.a>
        </div>

        {/* Copyright & Back to Top */}
        <div className="flex flex-wrap items-center gap-4">
          <p className="text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} Sweta Rani. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#141418] border border-white/[0.08] hover:border-[#FF6B1A]/60 text-xs font-medium text-zinc-200 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#FF6B1A]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
