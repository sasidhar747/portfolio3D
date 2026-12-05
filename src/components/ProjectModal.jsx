import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { GitHubIcon } from './Icons';
import ProjectVisual3D from './ProjectVisual3D';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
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
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card-solid)] text-[var(--text-primary)] shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-30 inline-flex items-center justify-center w-9 h-9 rounded-full bg-slate-900/80 text-white border border-white/20 hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="overflow-y-auto">
              <div className="bg-gradient-to-br from-[#090B18] via-[#101A38] to-[#17102B] border-b border-white/10 p-4">
                <ProjectVisual3D mode={project.visualMode} />
                <p className="text-[11px] font-mono-code text-center text-slate-400 mt-1">
                  {project.visualCaption}
                </p>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#9747FF]/15 text-[var(--accent-purple)] border border-[#9747FF]/30">
                      {project.projectType}
                    </span>
                    {project.isCollaborativeAcademic && (
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#00E5FF]/15 text-[var(--accent-cyan)] border border-[#00E5FF]/30">
                        Collaborative Team Project
                      </span>
                    )}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]"
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-[var(--accent-cyan)] mt-1">
                    {project.category}
                  </p>
                </div>

                <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed">
                  {project.fullDescription}
                </p>

                {project.isCollaborativeAcademic && (
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-4 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <Users className="w-4 h-4 text-[var(--accent-purple)] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          Team Members
                        </p>
                        <p className="text-sm font-medium text-[var(--text-primary)] mt-0.5">
                          {project.teamMembers.join(' · ')}
                        </p>
                      </div>
                    </div>
                    {project.supervisor && (
                      <div className="flex items-start gap-2.5 pt-2 border-t border-[var(--border-subtle)]">
                        <UserCheck className="w-4 h-4 text-[var(--accent-cyan)] mt-0.5 shrink-0" />
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                            Project Supervisor
                          </p>
                          <p className="text-sm font-medium text-[var(--text-primary)] mt-0.5">
                            {project.supervisor}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                    Key Features
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                    Technologies &amp; Components
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg text-xs font-medium border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold btn-gradient"
                    >
                      <GitHubIcon className="w-4 h-4" />
                      View Repository
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs text-[var(--text-muted)]">
                      Collaborative academic project report
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
