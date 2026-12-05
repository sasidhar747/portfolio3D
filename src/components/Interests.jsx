import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { interests } from '../data/portfolioData';

export default function Interests() {
  return (
    <section id="interests" className="py-24 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] rounded-full bg-[#9747FF]/10 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="06 / Interests & Future Goals"
          title="Areas of Exploration"
          subtitle="Domains I am actively learning, experimenting with, and excited to grow into."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {interests.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`glass-card rounded-3xl p-6 group hover:-translate-y-1.5 relative overflow-hidden ${
                idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div
                aria-hidden="true"
                className={`absolute -right-10 -top-10 w-28 h-28 rounded-full bg-gradient-to-br ${item.gradient} opacity-20 blur-xl group-hover:opacity-35 transition-opacity`}
              />

              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono-code font-bold text-[var(--text-muted)]">
                  0{idx + 1}
                </span>
                <span
                  className={`w-9 h-9 rounded-xl bg-gradient-to-br ${item.gradient} text-white flex items-center justify-center shadow-md group-hover:rotate-12 transition-transform`}
                >
                  <Sparkles className="w-4 h-4" />
                </span>
              </div>

              <h3 className="text-lg font-display font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
                {item.note}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
