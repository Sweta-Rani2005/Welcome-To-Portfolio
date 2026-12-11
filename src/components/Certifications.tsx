import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  FileClock,
  Network,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  CertificationIconType,
  CertificationItem,
  CertificationProvider,
  EXPERIENCES,
} from '../data/portfolio';

type CertFilter = 'All' | CertificationProvider;

const FILTERS: CertFilter[] = [
  'All',
  'NPTEL',
  'Cisco',
  'Spoken Tutorial',
  'NISM',
  'Internship & Training',
];

function CertificateIcon({ type }: { type: CertificationIconType }) {
  const iconClass = 'w-4 h-4 shrink-0';
  switch (type) {
    case 'database':
      return <Database className={iconClass} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={iconClass} aria-hidden="true" />;
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'network':
      return <Network className={iconClass} aria-hidden="true" />;
    case 'security':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'data':
      return <BarChart3 className={iconClass} aria-hidden="true" />;
    case 'ai':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={iconClass} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={iconClass} aria-hidden="true" />;
    case 'award':
    default:
      return <Award className={iconClass} aria-hidden="true" />;
  }
}

export function Certifications() {
  const [activeFilter, setActiveFilter] = useState<CertFilter>('All');

  const allCertificates = useMemo<CertificationItem[]>(() => {
    const internshipCerts: CertificationItem[] = EXPERIENCES.map((exp) => ({
      id: `exp-cert-${exp.id}`,
      title: exp.role,
      provider: 'Internship & Training',
      organization: exp.organization,
      credentialDetail: exp.grade ? `${exp.duration} · ${exp.grade}` : exp.duration,
      iconType: 'briefcase',
      certificateUrl: exp.certificateUrl,
    }));

    return [...CERTIFICATIONS, ...internshipCerts];
  }, []);

  const visibleCerts =
    activeFilter === 'All'
      ? allCertificates
      : allCertificates.filter((cert) => cert.provider === activeFilter);

  const countFor = (filter: CertFilter) =>
    filter === 'All'
      ? allCertificates.length
      : allCertificates.filter((c) => c.provider === filter).length;

  return (
    <section id="certifications" className="py-20 sm:py-24 border-t border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div>
            <p className="font-mono text-xs text-[#FF6B1A] mb-3">06. Certifications</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Verified credentials &amp; coursework.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter certifications by category"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#111114]/90 backdrop-blur-md border border-white/[0.08]"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#FF6B1A] text-white'
                      : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {filter}{' '}
                  <span
                    className={`font-mono tabular-nums ${
                      active ? 'text-white/90' : 'text-zinc-500'
                    }`}
                  >
                    ({countFor(filter)})
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {visibleCerts.map((cert) => {
              const issuerLabel = cert.organization ?? cert.provider;
              return (
                <motion.article
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="group rounded-xl bg-[#111114]/90 backdrop-blur-md border border-white/[0.08] hover:border-[#FF6B1A]/45 p-5 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3.5">
                      <div className="min-w-0">
                        <p className="font-mono text-xs text-[#FF6B1A] font-medium truncate">
                          {cert.provider}
                        </p>
                        {cert.organization && (
                          <p className="text-xs text-zinc-400 mt-0.5 truncate">
                            {cert.organization}
                          </p>
                        )}
                      </div>
                      <div className="w-9 h-9 rounded-lg bg-[#FF6B1A]/10 border border-[#FF6B1A]/20 text-[#FF6B1A] flex items-center justify-center shrink-0 group-hover:bg-[#FF6B1A]/15 transition-colors">
                        <CertificateIcon type={cert.iconType} />
                      </div>
                    </div>

                    <h3 className="font-display text-base font-semibold text-white leading-snug">
                      {cert.title}
                    </h3>

                    {cert.credentialDetail && (
                      <p className="mt-2 font-mono text-xs text-zinc-300 tabular-nums">
                        {cert.credentialDetail}
                      </p>
                    )}

                    {cert.verificationNote && (
                      <p className="mt-2.5 flex items-start gap-1.5 text-[11px] leading-relaxed text-amber-400/90">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{cert.verificationNote}</span>
                      </p>
                    )}
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-white/[0.07]">
                    {cert.certificateUrl ? (
                      <motion.a
                        href={cert.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${cert.title} certificate from ${issuerLabel} (opens in new tab)`}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center justify-between w-full px-3.5 py-2 rounded-lg bg-white/[0.03] hover:bg-[#FF6B1A] text-zinc-200 hover:text-white border border-white/[0.08] hover:border-[#FF6B1A] text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <span>View Certificate</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </motion.a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500">
                        <FileClock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        Certificate link pending
                      </span>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
