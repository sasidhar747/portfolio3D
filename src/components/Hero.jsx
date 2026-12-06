import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, FileText, Mail, Sparkles } from 'lucide-react';
import HeroScene3D from './HeroScene3D';
import MagneticButton from './MagneticButton';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { profileData } from '../data/portfolioData';

export default function Hero({ theme, onOpenResume }) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profileData.heroRoles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id) => {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden"
    >
      {/* Subtle Animated Background Kinetic Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden opacity-[0.035] select-none"
      >
        <div className="flex whitespace-nowrap animate-marquee-slow font-experimental text-[11vw] sm:text-[9vw] font-extrabold tracking-tight uppercase">
          <span className="mr-12">
            SASIDHAR · FULL STACK · SOFTWARE ENGINEER · AI ENTHUSIAST ·
          </span>
          <span className="mr-12">
            SASIDHAR · FULL STACK · SOFTWARE ENGINEER · AI ENTHUSIAST ·
          </span>
        </div>
      </div>

      {/* Atmospheric Glow Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#9747FF]/22 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[30rem] h-[30rem] rounded-full bg-[#00E5FF]/16 blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Column: Expressive Typography & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status & Display Name Pill */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#00E5FF]/35 bg-[#00E5FF]/10 text-xs font-mono-code font-semibold tracking-widest uppercase text-[var(--accent-cyan)]">
                <Sparkles className="w-3.5 h-3.5" />
                {profileData.brandName}
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                {profileData.statusBadge}
              </span>
            </div>

            {/* Oversized Experimental Headline */}
            <div className="space-y-3">
              <h1 className="font-experimental text-4xl sm:text-6xl xl:text-[4.4rem] font-extrabold tracking-tight leading-[0.98] text-[var(--text-primary)]">
                DESIGNING{' '}
                <span className="gradient-text">THE DIGITAL</span>{' '}
                FUTURE.
              </h1>

              {/* Animated Role Text */}
              <div className="h-9 sm:h-11 flex items-center overflow-hidden pt-1">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={profileData.heroRoles[roleIndex]}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.35 }}
                    className="text-lg sm:text-2xl font-display font-semibold gradient-text-sunset"
                  >
                    {profileData.heroRoles[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Supporting Introduction */}
            <p className="max-w-xl text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              {profileData.heroIntro}
            </p>

            {/* Two Prominent Actions with Magnetic Hover */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <MagneticButton
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-semibold text-sm sm:text-base btn-gradient"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-semibold text-sm sm:text-base glass-card border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[#9747FF]/15"
              >
                Let&apos;s Connect
              </MagneticButton>
            </div>

            {/* Social Links: GitHub, LinkedIn, Email */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={profileData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sasidhar on GitHub"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass-card text-sm font-medium text-[var(--text-primary)] hover:-translate-y-0.5 transition-all"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={profileData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sasidhar on LinkedIn"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass-card text-sm font-medium text-[var(--text-primary)] hover:-translate-y-0.5 transition-all"
              >
                <LinkedInIcon className="w-4 h-4 text-[#0A66C2]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={profileData.socials.email}
                aria-label="Email Sasidhar at sasidharsaivarma@gmail.com"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass-card text-sm font-medium text-[var(--text-primary)] hover:-translate-y-0.5 transition-all"
              >
                <Mail className="w-4 h-4 text-[#FF4FD8]" />
                <span>Email</span>
              </a>

              {onOpenResume && (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass-card border border-[var(--border-strong)] text-sm font-medium text-[var(--text-primary)] hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[var(--accent-cyan)]" />
                  <span>Quick Resume</span>
                </button>
              )}
            </div>
          </motion.div>

          {/* Right Column: Interactive Three.js 3D Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-[540px] aspect-square flex items-center justify-center">
              {/* Soft 3D Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-12 rounded-full bg-gradient-to-tr from-[#9747FF]/25 via-[#456BFF]/20 to-[#00E5FF]/25 blur-3xl"
              />
              <HeroScene3D theme={theme} />

              {/* Subtle 3D HUD Caption */}
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full glass-card border border-[var(--border-subtle)] text-[11px] font-mono-code text-[var(--text-secondary)] whitespace-nowrap">
                Interactive 3D · Move cursor to orbit
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="mt-8 lg:mt-4 flex justify-center"
        >
          <button
            type="button"
            onClick={() => scrollTo('about')}
            aria-label="Scroll down to About section"
            className="inline-flex flex-col items-center gap-1.5 text-xs font-mono-code uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--accent-cyan)] transition-colors cursor-pointer"
          >
            <span>Scroll</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
