import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Eye, Layers, Users } from 'lucide-react';
import SectionHeader from './SectionHeader';
import ProjectModal from './ProjectModal';
import ProjectVisual3D from './ProjectVisual3D';
import MagneticButton from './MagneticButton';
import { GitHubIcon } from './Icons';
import { projectFilters, projects } from '../data/portfolioData';

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const visibleProjects =
    selectedFilter === 'All'
      ? projects
      : projects.filter((p) => p.filterGroup === selectedFilter);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 / Immersive Project Showcase"
          title="Selected Works"
          subtitle="Collaborative academic engineering systems and verified full-stack repositories built to solve practical problems."
        />

        {/* Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
        >
          {projectFilters.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? 'btn-gradient'
                    : 'glass-card text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Large Cinematic Showcase Rows */}
        <div className="space-y-10">
          {visibleProjects.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: idx * 0.05 }}
                className="glass-card rounded-3xl overflow-hidden border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-all"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Large 3D Interactive Visual Preview */}
                  <div
                    className={`lg:col-span-5 relative bg-gradient-to-br from-[#090B18] via-[#101A38] to-[#17102B] flex flex-col justify-between p-4 sm:p-6 border-b lg:border-b-0 ${
                      reversed
                        ? 'lg:order-2 lg:border-l border-white/10'
                        : 'lg:border-r border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono-code text-slate-300 z-10">
                      <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[#00E5FF]">
                        PROJECT {project.number}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-slate-400">
                        <Layers className="w-3.5 h-3.5 text-[#9747FF]" />
                        Interactive 3D
                      </span>
                    </div>

                    <ProjectVisual3D mode={project.visualMode} />

                    <p className="text-[11px] font-mono-code text-slate-400 text-center z-10">
                      {project.visualCaption}
                    </p>
                  </div>

                  {/* Detailed Narrative & Controls */}
                  <div
                    className={`lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between space-y-6 ${
                      reversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-mono-code font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                          {project.category}
                        </span>
                        <span className="text-[var(--text-muted)]">·</span>
                        <span className="text-xs font-medium text-[var(--text-muted)]">
                          {project.projectType}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-tight">
                        {project.title}
                      </h3>

                      <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                        {project.shortDescription}
                      </p>

                      {project.isCollaborativeAcademic && (
                        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-4 text-xs sm:text-sm space-y-1">
                          <div className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
                            <Users className="w-4 h-4 text-[#9747FF]" />
                            <span>Collaborative Academic Team Project</span>
                          </div>
                          <p className="text-[var(--text-secondary)]">
                            Team: {project.teamMembers.join(', ')}
                          </p>
                          <p className="text-[var(--text-muted)]">
                            Supervisor: {project.supervisor}
                          </p>
                        </div>
                      )}

                      {/* Key Features Preview */}
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        {project.features.slice(0, 4).map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Stack Tags */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-xl text-xs font-medium border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 text-[var(--text-primary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3">
                      <MagneticButton
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold btn-gradient"
                      >
                        <Eye className="w-4 h-4" />
                        View Project Details
                      </MagneticButton>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold glass-card border border-[var(--border-strong)] text-[var(--text-primary)] hover:-translate-y-0.5 transition-all"
                        >
                          <GitHubIcon className="w-4 h-4" />
                          View on GitHub
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
