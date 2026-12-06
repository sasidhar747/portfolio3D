import React from 'react';
import { motion } from 'framer-motion';
import { Award, BadgeCheck, Briefcase, CheckCircle2, FileText } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { certifications, experienceData } from '../data/portfolioData';

export default function Experience({ onOpenResume }) {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 / Experience & Credentials"
          title="Internship & Certifications"
          subtitle="Verified internship experience and professional certifications from my public GitHub profile."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Internship Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.02 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-card rounded-3xl p-7 sm:p-9 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#9747FF] via-[#456BFF] to-[#00E5FF]"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="inline-flex items-center gap-2.5">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#9747FF] to-[#00E5FF] text-white flex items-center justify-center shadow-lg">
                  <Briefcase className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono-code font-semibold uppercase tracking-widest text-[var(--accent-cyan)]">
                  {experienceData.type}
                </span>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-semibold border border-[#9747FF]/30 bg-[#9747FF]/12 text-[var(--accent-purple)]">
                Verified on GitHub
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {experienceData.role}
            </h3>
            <p className="text-lg font-semibold gradient-text mt-1">
              {experienceData.organization}
            </p>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mt-4">
              {experienceData.description}
            </p>

            <ul className="space-y-2.5 mt-5">
              {experienceData.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-4 mt-6 pt-5 border-t border-[var(--border-subtle)]">
              <div className="flex flex-wrap gap-2">
                {experienceData.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-xl text-xs font-medium border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {onOpenResume && (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold btn-gradient cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  View Resume Summary
                </button>
              )}
            </div>
          </motion.div>

          {/* Right: Interactive Certificate Gallery */}
          <div className="lg:col-span-5 space-y-4">
            {certifications.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.02 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card rounded-2xl p-5 sm:p-6 group hover:-translate-y-1 relative overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${cert.accent}`}
                />
                <div className="flex items-start justify-between gap-4 pl-2">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${cert.accent} text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform`}
                    >
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-mono-code font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                        {cert.issuer} · {cert.domain}
                      </p>
                      <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] mt-1 leading-snug">
                        {cert.title}
                      </h3>
                    </div>
                  </div>
                  <BadgeCheck
                    className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0"
                    aria-label="Verified on GitHub"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
