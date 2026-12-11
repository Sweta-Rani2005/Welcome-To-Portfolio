import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactProps {
  onNotify: (message: string) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact({ onNotify }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | null>(null);

  const handleCopy = async (value: string, field: 'email', label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      onNotify(`${label} copied to clipboard.`);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      onNotify(`Copy failed. You can use ${value} directly.`);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = 'Please enter your name.';
    } else if (name.trim().length < 2) {
      next.name = 'Name must be at least 2 characters.';
    }

    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }

    if (!message.trim()) {
      next.message = 'Please enter a message.';
    } else if (message.trim().length < 10) {
      next.message = 'Message must be at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    };
    setSubmittedData(payload);
    setName('');
    setEmail('');
    setMessage('');
    onNotify('Message validated and prepared.');
  };

  const mailtoHref = submittedData
    ? `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${submittedData.name}`
      )}&body=${encodeURIComponent(
        `Name: ${submittedData.name}\nEmail: ${submittedData.email}\n\n${submittedData.message}`
      )}`
    : `mailto:${PROFILE.contact.email}`;

  return (
    <section id="contact" className="py-20 sm:py-24 border-t border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <p className="font-mono text-xs text-[#FF6B1A] mb-3">07. Contact</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Let&apos;s connect.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400 max-w-2xl">
            Reach out directly regarding software development internships, web projects, or
            placement opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Details & Social Placeholders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Email Card */}
            <div className="rounded-2xl bg-[#111114] border border-white/[0.08] p-5 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <span className="block text-xs text-zinc-500 mb-1">Email</span>
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="text-sm sm:text-base font-medium text-white hover:text-[#FF6B1A] transition-colors break-all"
                >
                  {PROFILE.contact.email}
                </a>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${PROFILE.contact.email}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF6B1A] hover:bg-[#ff7d36] text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Send Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.contact.email, 'email', 'Email address')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#16161b] border border-white/10 hover:border-white/25 text-xs font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#FF6B1A]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="rounded-2xl bg-[#111114] border border-white/[0.08] p-5 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-[#FF6B1A]" aria-hidden="true" />
              </div>
              <div>
                <span className="block text-xs text-zinc-500">Location</span>
                <p className="text-sm sm:text-base font-medium text-white">
                  {PROFILE.contact.location}
                </p>
              </div>
            </div>

            {/* Verified LinkedIn & GitHub Profiles */}
            <div className="rounded-2xl bg-[#111114] border border-white/[0.08] p-5">
              <span className="block text-xs text-zinc-500 mb-3">Social Profiles</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <motion.a
                  href={PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Sweta Rani LinkedIn profile"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-center justify-between gap-2 py-2.5 px-3.5 rounded-lg bg-[#16161b] border border-white/10 hover:border-[#FF6B1A]/65 text-xs font-medium text-zinc-200 hover:text-white transition-colors"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Linkedin className="w-4 h-4 text-[#FF6B1A] shrink-0" aria-hidden="true" />
                    <span className="truncate">LinkedIn</span>
                  </span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#FF6B1A] shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </motion.a>

                <motion.a
                  href={PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Sweta Rani GitHub repository"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-center justify-between gap-2 py-2.5 px-3.5 rounded-lg bg-[#16161b] border border-white/10 hover:border-[#FF6B1A]/65 text-xs font-medium text-zinc-200 hover:text-white transition-colors"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Github className="w-4 h-4 text-[#FF6B1A] shrink-0" aria-hidden="true" />
                    <span className="truncate">GitHub</span>
                  </span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#FF6B1A] shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl bg-[#111114] border border-white/[0.08] p-6 sm:p-8"
          >
            {submittedData ? (
              <div className="py-6 space-y-5">
                <div className="inline-flex items-center gap-2 text-[#FF6B1A] text-sm font-semibold">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Message ready to send</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Thank you, {submittedData.name}.
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Your message has been validated. Open it directly in your email client to send it
                  to <span className="text-zinc-200 font-mono">{PROFILE.contact.email}</span>, or
                  compose another message below.
                </p>

                <div className="rounded-xl bg-[#0b0b0e] border border-white/[0.07] p-4 text-xs text-zinc-300 space-y-1.5">
                  <p>
                    <span className="text-zinc-500">From:</span> {submittedData.name} (
                    {submittedData.email})
                  </p>
                  <p className="text-zinc-400 whitespace-pre-wrap">{submittedData.message}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF6B1A] hover:bg-[#ff7d36] text-sm font-semibold text-white transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="px-5 py-2.5 rounded-lg bg-[#1a1a20] hover:bg-[#24242d] text-sm font-medium text-zinc-200 transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">Send a message</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    All fields are required. You can also reach me directly via email.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-300 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Enter your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`w-full rounded-lg bg-[#0b0b0e] border px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#FF6B1A] transition-colors ${
                        errors.name ? 'border-red-500/80' : 'border-white/[0.1]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-300 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`w-full rounded-lg bg-[#0b0b0e] border px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#FF6B1A] transition-colors ${
                        errors.email ? 'border-red-500/80' : 'border-white/[0.1]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share details about a role, internship, or project collaboration..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`w-full rounded-lg bg-[#0b0b0e] border px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#FF6B1A] transition-colors resize-y ${
                      errors.message ? 'border-red-500/80' : 'border-white/[0.1]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-1 flex items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FF6B1A] hover:bg-[#ff7d36] active:scale-[0.98] text-sm font-semibold text-white transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
