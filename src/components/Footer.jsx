import React from 'react';
import { Mail } from 'lucide-react';
import { BrandLogoMark, GitHubIcon, LinkedInIcon } from './Icons';
import { contactConfig, profileData } from '../data/portfolioData';

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          {/* Brand & Official Email */}
          <div className="space-y-3 max-w-sm">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <BrandLogoMark className="w-8 h-8" />
              <span className="font-experimental font-extrabold tracking-wider text-base text-[var(--text-primary)]">
                {profileData.brandName}
              </span>
            </a>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {profileData.fullName} — {profileData.title}.
            </p>
            <a
              href={contactConfig.mailto}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-cyan)] hover:underline break-all"
            >
              <Mail className="w-4 h-4 shrink-0" />
              {contactConfig.email}
            </a>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Buttons */}
          <div className="flex items-center gap-3">
            <a
              href={contactConfig.mailto}
              aria-label={`Email ${contactConfig.email}`}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl glass-card text-[#FF4FD8] hover:-translate-y-0.5 transition-all"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sasidhar on GitHub"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl glass-card text-[var(--text-primary)] hover:-translate-y-0.5 transition-all"
            >
              <GitHubIcon className="w-5 h-5" />
            </a>
            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sasidhar on LinkedIn"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl glass-card text-[#0A66C2] hover:-translate-y-0.5 transition-all"
            >
              <LinkedInIcon className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[var(--text-muted)]">
          <p>&copy; {year} {profileData.fullName}. All rights reserved.</p>
          <p>Designed &amp; Built with passion.</p>
        </div>
      </div>
    </footer>
  );
}
