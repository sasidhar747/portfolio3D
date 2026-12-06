import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Mail, Printer, X } from 'lucide-react';
import {
  certifications,
  contactConfig,
  educationData,
  experienceData,
  profileData,
  projects,
  skillCategories,
} from '../data/portfolioData';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto print:static print:p-0 print:bg-white print:backdrop-blur-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card-solid)] text-[var(--text-primary)] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col print:max-h-none print:max-w-none print:border-0 print:shadow-none print:rounded-none print:bg-white print:text-slate-900"
          >
            {/* Top Action Bar (hidden when printing) */}
            <div className="no-print flex items-center justify-between gap-3 px-6 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50">
              <div>
                <p className="text-xs font-mono-code uppercase tracking-widest text-[var(--accent-cyan)]">
                  Recruiter Resume Summary
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  Verified overview · Ready to save or print as PDF
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold btn-gradient cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume summary"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Body */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-6 print:overflow-visible print:p-6">
              {/* Header */}
              <div className="border-b border-[var(--border-subtle)] pb-4 space-y-2 print:border-slate-300">
                <h2
                  id="resume-modal-title"
                  className="text-2xl sm:text-3xl font-display font-bold text-[var(--text-primary)] print:text-slate-900"
                >
                  {profileData.fullName}
                </h2>
                <p className="text-sm sm:text-base font-medium text-[var(--accent-cyan)] print:text-indigo-700">
                  {profileData.title}
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[var(--text-secondary)] print:text-slate-700 pt-1">
                  <a
                    href={contactConfig.mailto}
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    {contactConfig.email}
                  </a>
                  <a
                    href={profileData.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    GitHub: github.com/sasidhar747
                    <ExternalLink className="w-3 h-3 no-print" />
                  </a>
                  <a
                    href={profileData.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    LinkedIn: sasidhar-sai-varma-gamini
                    <ExternalLink className="w-3 h-3 no-print" />
                  </a>
                </div>
              </div>

              {/* Education */}
              <section className="space-y-1.5">
                <h3 className="text-xs font-mono-code font-bold uppercase tracking-widest text-[var(--accent-purple)] print:text-indigo-700">
                  Education
                </h3>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <p className="text-sm font-bold text-[var(--text-primary)] print:text-slate-900">
                    {educationData.institution}
                  </p>
                  <span className="text-xs font-medium text-[var(--text-muted)] print:text-slate-600">
                    {educationData.status}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] print:text-slate-700">
                  {educationData.degree} in {educationData.branch}
                </p>
              </section>

              {/* Internship Experience */}
              <section className="space-y-2">
                <h3 className="text-xs font-mono-code font-bold uppercase tracking-widest text-[var(--accent-purple)] print:text-indigo-700">
                  Experience
                </h3>
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <p className="text-sm font-bold text-[var(--text-primary)] print:text-slate-900">
                      {experienceData.role} — {experienceData.organization}
                    </p>
                    <span className="text-xs text-[var(--text-muted)] print:text-slate-600">
                      {experienceData.type}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc list-inside space-y-1 text-xs sm:text-sm text-[var(--text-secondary)] print:text-slate-700">
                    {experienceData.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Selected Projects */}
              <section className="space-y-2.5">
                <h3 className="text-xs font-mono-code font-bold uppercase tracking-widest text-[var(--accent-purple)] print:text-indigo-700">
                  Key Projects
                </h3>
                <div className="space-y-3">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-xl border border-[var(--border-subtle)] p-3.5 print:border-slate-200 print:p-2.5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-bold text-[var(--text-primary)] print:text-slate-900">
                          {p.title}
                        </p>
                        <span className="text-[11px] font-mono-code text-[var(--accent-cyan)] print:text-slate-600">
                          {p.projectType}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] print:text-slate-700 mt-1">
                        {p.shortDescription}
                      </p>
                      <p className="text-[11px] text-[var(--text-muted)] print:text-slate-600 mt-1.5">
                        <strong className="text-[var(--text-primary)] print:text-slate-800">Stack:</strong>{' '}
                        {p.technologies.join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Skills */}
              <section className="space-y-2">
                <h3 className="text-xs font-mono-code font-bold uppercase tracking-widest text-[var(--accent-purple)] print:text-indigo-700">
                  Technical Skills
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[var(--text-secondary)] print:text-slate-700">
                  {skillCategories.map((cat) => (
                    <p key={cat.id}>
                      <strong className="text-[var(--text-primary)] print:text-slate-900">
                        {cat.title}:
                      </strong>{' '}
                      {cat.skills.map((s) => s.name).join(', ')}
                    </p>
                  ))}
                </div>
              </section>

              {/* Certifications */}
              <section className="space-y-1.5">
                <h3 className="text-xs font-mono-code font-bold uppercase tracking-widest text-[var(--accent-purple)] print:text-indigo-700">
                  Certifications
                </h3>
                <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-[var(--text-secondary)] print:text-slate-700">
                  {certifications.map((c) => (
                    <li key={c.id}>
                      <strong className="text-[var(--text-primary)] print:text-slate-900">
                        {c.title}
                      </strong>{' '}
                      ({c.issuer} · {c.domain})
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
