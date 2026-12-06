import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import MagneticButton from './MagneticButton';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { contactConfig, profileData } from '../data/portfolioData';
import { isSupabaseConfigured, submitContactMessage } from '../lib/supabase';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please provide a brief subject (at least 3 characters).';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }
  return errors;
}

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (status) setStatus(null);
  };

  const copyText = async (text, onSuccess) => {
    try {
      await navigator.clipboard.writeText(text);
      onSuccess();
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        onSuccess();
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleCopyEmail = () => {
    copyText(contactConfig.email, () => {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    });
  };

  const buildMailtoHref = (values) => {
    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(
      `Hi Sasidhar,\n\nFrom: ${values.name.trim()} (${values.email.trim()})\n\n${values.message.trim()}`
    );
    return `${contactConfig.mailto}?subject=${subject}&body=${body}`;
  };

  const buildPlainDraft = (values) =>
    `To: ${contactConfig.email}\nSubject: ${values.subject.trim()}\nFrom: ${values.name.trim()} <${values.email.trim()}>\n\n${values.message.trim()}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please correct the highlighted fields below.',
      });
      return;
    }

    setErrors({});
    const mailtoHref = buildMailtoHref(formData);
    const copyDraft = buildPlainDraft(formData);

    if (isSupabaseConfigured) {
      setSubmitting(true);
      try {
        await submitContactMessage(formData);
        setStatus({
          type: 'saved',
          text: 'Thank you for reaching out! Your message has been received and I will respond promptly.',
        });
        setFormData(INITIAL_FORM);
      } catch {
        setStatus({
          type: 'ready',
          mailtoHref,
          copyDraft,
          text: `Your message is ready to send directly to ${contactConfig.email}. Open your email app or copy the draft below.`,
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (contactConfig.formEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(contactConfig.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject: formData.subject.trim(),
            message: formData.message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Relay request failed');
        setStatus({
          type: 'saved',
          text: 'Thank you for reaching out! Your message has been sent successfully.',
        });
        setFormData(INITIAL_FORM);
        return;
      } catch {
        // Fall back smoothly to mailto/copy draft
      } finally {
        setSubmitting(false);
      }
    }

    setStatus({
      type: 'ready',
      mailtoHref,
      copyDraft,
      text: `Ready to send to ${contactConfig.email}! Click "Open Email App" to compose immediately, or copy the formatted message for webmail.`,
    });
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[38rem] h-[22rem] rounded-full bg-gradient-to-r from-[#9747FF]/25 via-[#456BFF]/20 to-[#00E5FF]/25 blur-[130px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="07 / Contact"
          title="LET'S BUILD SOMETHING AMAZING."
          subtitle="Have an interesting idea, project, or opportunity? I'd love to connect and explore what we can create together."
        />

        {/* Prominent Official Contact Banner + Email Me CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.02 }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto mb-8 glass-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[var(--border-strong)]"
        >
          <div className="flex items-center gap-4 min-w-0">
            <a
              href={contactConfig.mailto}
              aria-label={`Email ${contactConfig.email}`}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#FF4FD8] via-[#9747FF] to-[#00E5FF] text-white flex items-center justify-center shrink-0 shadow-lg hover:scale-105 transition-transform"
            >
              <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
            <div className="min-w-0">
              <p className="text-xs font-mono-code uppercase tracking-widest text-[var(--accent-cyan)]">
                Direct Official Email
              </p>
              <a
                href={contactConfig.mailto}
                className="block text-[15px] sm:text-xl md:text-2xl font-display font-bold text-[var(--text-primary)] hover:text-[var(--accent-cyan)] transition-colors break-words"
              >
                {contactConfig.email}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 w-full md:w-auto">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl text-sm font-semibold glass-card border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)] transition-all cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[var(--accent-cyan)]" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <MagneticButton
              as="a"
              href={contactConfig.mailto}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-sm sm:text-base font-semibold btn-gradient shrink-0"
            >
              <Mail className="w-4 h-4" />
              Email Me
            </MagneticButton>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          {/* Left: Official Channels */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href={contactConfig.mailto}
              className="glass-card rounded-2xl p-5 flex items-center justify-between group hover:-translate-y-1"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF4FD8] to-[#9747FF] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono-code uppercase tracking-wider text-[var(--text-muted)]">
                    Email
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[var(--text-primary)] group-hover:text-[#FF4FD8] transition-colors truncate">
                    {contactConfig.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] shrink-0" />
            </a>

            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card rounded-2xl p-5 flex items-center justify-between group hover:-translate-y-1"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#090B18] text-white border border-white/15 flex items-center justify-center shrink-0">
                  <GitHubIcon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-mono-code uppercase tracking-wider text-[var(--text-muted)]">
                    GitHub
                  </p>
                  <p className="text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-purple)] transition-colors">
                    github.com/sasidhar747
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] shrink-0" />
            </a>

            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card rounded-2xl p-5 flex items-center justify-between group hover:-translate-y-1"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#0A66C2] text-white flex items-center justify-center shrink-0">
                  <LinkedInIcon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-mono-code uppercase tracking-wider text-[var(--text-muted)]">
                    LinkedIn
                  </p>
                  <p className="text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors">
                    sasidhar-sai-varma-gamini
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] shrink-0" />
            </a>

            {/* Availability & Response Card */}
            <div className="glass-card rounded-2xl p-4 flex items-start gap-3 text-xs">
              <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent-cyan)]" />
              <span className="text-[var(--text-secondary)] leading-relaxed">
                {isSupabaseConfigured
                  ? 'Direct inquiry inbox connected — messages are stored securely for quick follow-up.'
                  : 'Open to Software Engineering, Full Stack Developer, and Internship opportunities — quick response via email or LinkedIn.'}
              </span>
            </div>
          </div>

          {/* Right: Validated Message Composer */}
          <form
            noValidate
            onSubmit={handleSubmit}
            className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`w-full px-4 py-3 rounded-xl border bg-[var(--bg-primary)]/70 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm transition-colors ${
                    errors.name
                      ? 'border-rose-500'
                      : 'border-[var(--border-subtle)] focus:border-[#00E5FF]'
                  }`}
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`w-full px-4 py-3 rounded-xl border bg-[var(--bg-primary)]/70 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm transition-colors ${
                    errors.email
                      ? 'border-rose-500'
                      : 'border-[var(--border-subtle)] focus:border-[#00E5FF]'
                  }`}
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Opportunity, collaboration, or hello"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className={`w-full px-4 py-3 rounded-xl border bg-[var(--bg-primary)]/70 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm transition-colors ${
                  errors.subject
                    ? 'border-rose-500'
                    : 'border-[var(--border-subtle)] focus:border-[#00E5FF]'
                }`}
              />
              {errors.subject && (
                <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Share your idea, project, or opportunity..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`w-full px-4 py-3 rounded-xl border bg-[var(--bg-primary)]/70 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm resize-y transition-colors ${
                  errors.message
                    ? 'border-rose-500'
                    : 'border-[var(--border-subtle)] focus:border-[#00E5FF]'
                }`}
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>

            {status && (
              <div
                role="status"
                className={`p-4 rounded-xl border text-xs sm:text-sm space-y-3 ${
                  status.type === 'error'
                    ? 'bg-rose-500/10 border-rose-500/35 text-rose-700 dark:text-rose-300'
                    : status.type === 'saved'
                      ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-700 dark:text-emerald-300'
                      : 'bg-[#00E5FF]/10 border-[#00E5FF]/35 text-[var(--text-primary)]'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {status.type === 'error' ? (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500 dark:text-rose-400" />
                  ) : (
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        status.type === 'saved'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-[var(--accent-cyan)]'
                      }`}
                    />
                  )}
                  <span>{status.text}</span>
                </div>
                {(status.mailtoHref || status.copyDraft) && (
                  <div className="flex flex-wrap items-center gap-2.5">
                    {status.mailtoHref && (
                      <a
                        href={status.mailtoHref}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold btn-gradient"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Open Email App
                      </a>
                    )}
                    {status.copyDraft && (
                      <button
                        type="button"
                        onClick={() =>
                          copyText(status.copyDraft, () => {
                            setCopiedMessage(true);
                            setTimeout(() => setCopiedMessage(false), 2200);
                          })
                        }
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold glass-card border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
                      >
                        {copiedMessage ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                            Copied Message!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                            Copy Message
                          </>
                        )}
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            <MagneticButton
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-sm sm:text-base font-semibold btn-gradient disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving Message...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Say Hello
                </>
              )}
            </MagneticButton>
          </form>
        </div>
      </div>
    </section>
  );
}
