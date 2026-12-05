import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  Code2,
  Cpu,
  Database,
  Grid3X3,
  Layout,
  Orbit,
  Server,
  Wrench,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { skillCategories } from '../data/portfolioData';

const CATEGORY_ICONS = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  tools: Wrench,
  emerging: Bot,
};

export default function Skills() {
  const [selectedId, setSelectedId] = useState(skillCategories[0].id);
  const [viewMode, setViewMode] = useState('universe'); // 'universe' | 'matrix'

  const activeCategory =
    skillCategories.find((c) => c.id === selectedId) || skillCategories[0];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 / Interactive Skills Universe"
          title="Tech Constellation"
          subtitle="Select any orbital node to explore the languages, frameworks, databases, and emerging tools I work with and study."
        />

        {/* Mode Toggle */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1 rounded-2xl glass-card border border-[var(--border-subtle)] gap-1">
            <button
              type="button"
              onClick={() => setViewMode('universe')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                viewMode === 'universe'
                  ? 'btn-gradient'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Orbit className="w-4 h-4" />
              Orbital Universe
            </button>
            <button
              type="button"
              onClick={() => setViewMode('matrix')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                viewMode === 'matrix'
                  ? 'btn-gradient'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
              All Categories
            </button>
          </div>
        </div>

        {viewMode === 'universe' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Interactive Orbital Constellation */}
            <div className="lg:col-span-6 flex items-center justify-center py-6">
              <div className="relative w-[310px] h-[310px] sm:w-[400px] sm:h-[400px] flex items-center justify-center">
                {/* Ambient Core Glow */}
                <div
                  aria-hidden="true"
                  className="absolute w-48 h-48 rounded-full bg-gradient-to-tr from-[#9747FF]/30 via-[#456BFF]/25 to-[#00E5FF]/30 blur-2xl"
                />

                {/* Concentric Orbit Rings */}
                <div
                  aria-hidden="true"
                  className="absolute inset-2 rounded-full border border-dashed border-[#9747FF]/35 animate-orbit-slow"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-14 rounded-full border border-[#00E5FF]/30 animate-orbit-reverse"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-24 rounded-full border border-white/15"
                />

                {/* Central Sun Core */}
                <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full glass-card border border-[#00E5FF]/50 flex flex-col items-center justify-center text-center p-2 shadow-[0_0_40px_rgba(151,71,255,0.4)]">
                  <Cpu className="w-6 h-6 text-[#00E5FF] mb-1" />
                  <span className="text-[10px] font-mono-code uppercase tracking-wider text-[var(--text-muted)]">
                    Stack
                  </span>
                  <span className="text-xs font-display font-bold text-[var(--text-primary)]">
                    {activeCategory.shortLabel}
                  </span>
                </div>

                {/* 6 Interactive Orbital Category Nodes */}
                {skillCategories.map((cat, idx) => {
                  const angle = (idx / skillCategories.length) * Math.PI * 2 - Math.PI / 2;
                  const radiusPct = 43;
                  const left = 50 + Math.cos(angle) * radiusPct;
                  const top = 50 + Math.sin(angle) * radiusPct;
                  const Icon = CATEGORY_ICONS[cat.id] || Code2;
                  const isActive = cat.id === selectedId;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedId(cat.id)}
                      onMouseEnter={() => setSelectedId(cat.id)}
                      style={{ left: `${left}%`, top: `${top}%` }}
                      aria-label={`Select ${cat.title}`}
                      aria-pressed={isActive}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-1 group transition-transform duration-200 ${
                        isActive ? 'scale-110' : 'hover:scale-105'
                      }`}
                    >
                      <span
                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center border transition-all ${
                          isActive
                            ? `bg-gradient-to-br ${cat.gradient} text-white border-white/50 shadow-[0_0_24px_rgba(0,229,255,0.45)]`
                            : 'glass-card text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[#00E5FF]/60'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-semibold whitespace-nowrap backdrop-blur-md ${
                          isActive
                            ? 'bg-[#00E5FF]/20 text-[var(--accent-cyan)] border border-[#00E5FF]/40'
                            : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-subtle)]'
                        }`}
                      >
                        {cat.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Active Constellation Inspector Panel */}
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:col-span-6 glass-card rounded-3xl p-7 sm:p-9 space-y-6 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${activeCategory.gradient}`}
              />

              <div className="space-y-2">
                <span className="text-xs font-mono-code uppercase tracking-widest text-[var(--accent-cyan)]">
                  Active Constellation · {activeCategory.skills.length} Technologies
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                  {activeCategory.title}
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {activeCategory.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {activeCategory.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 hover:border-[#00E5FF]/50 hover:-translate-y-0.5 transition-all"
                  >
                    <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#9747FF] to-[#00E5FF]" />
                    <span className="text-sm font-semibold text-[var(--text-primary)]">
                      {skill.name}
                    </span>
                    <span className="text-[11px] font-mono-code px-2 py-0.5 rounded-md bg-[#9747FF]/12 text-[var(--accent-cyan)] border border-[#9747FF]/25">
                      {skill.tag}
                    </span>
                  </div>
                ))}
              </div>

              {/* Quick Category Pills */}
              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-2">
                {skillCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedId(cat.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                      cat.id === selectedId
                        ? 'bg-[#00E5FF]/15 text-[var(--accent-cyan)] border border-[#00E5FF]/40'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-transparent'
                    }`}
                  >
                    {cat.shortLabel}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        ) : (
          /* All Categories Matrix View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id] || Code2;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="glass-card rounded-3xl p-6 space-y-4 hover:-translate-y-1"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${category.gradient} text-white flex items-center justify-center shadow-lg`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[var(--text-primary)]">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)]">
                        {category.skills.length} items
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/55 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {skill.name}
                        <span className="text-[10px] text-[var(--accent-cyan)] font-mono-code">
                          · {skill.tag}
                        </span>
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
