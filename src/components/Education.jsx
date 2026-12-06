import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { educationData } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 / Academic Journey"
          title="Education Timeline"
          subtitle="Undergraduate engineering foundation in Information Technology."
        />

        {/* Futuristic University Header Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.02 }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-3xl p-7 sm:p-9 max-w-5xl mx-auto mb-10 relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-[#9747FF]/20 blur-3xl"
          />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#9747FF] via-[#456BFF] to-[#00E5FF] text-white flex items-center justify-center shrink-0 shadow-lg">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs font-mono-code font-semibold uppercase tracking-widest text-[var(--accent-cyan)]">
                  {educationData.degree} · {educationData.branch}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mt-1 leading-snug">
                  {educationData.institution}
                </h3>
              </div>
            </div>

            <div className="shrink-0">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border border-[#00E5FF]/40 bg-[#00E5FF]/10 text-[var(--accent-cyan)]">
                <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse" />
                Academic Status: {educationData.status}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Animated Vertical Glowing Timeline */}
        <div className="max-w-4xl mx-auto relative">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-7 top-3 bottom-3 w-0.5 bg-gradient-to-b from-[#9747FF] via-[#00E5FF] to-[#FF4FD8] opacity-60"
          />

          <div className="space-y-5">
            {educationData.milestones.map((m, idx) => (
              <motion.div
                key={m.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.02 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative sm:pl-20"
              >
                <div
                  aria-hidden="true"
                  className="hidden sm:flex absolute left-2 top-5 w-10 h-10 rounded-full bg-[#090B18] border-2 border-[#00E5FF] text-[#00E5FF] font-mono-code text-xs font-bold items-center justify-center shadow-[0_0_20px_rgba(0,229,255,0.45)]"
                >
                  {m.step}
                </div>

                <div className="glass-card rounded-2xl p-5 sm:p-6 hover:-translate-y-0.5">
                  <div className="flex items-center gap-2 mb-1 sm:hidden">
                    <span className="text-xs font-mono-code font-bold text-[var(--accent-cyan)]">
                      {m.step}
                    </span>
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                    {m.title}
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                    {m.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
