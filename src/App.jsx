import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Interests from './components/Interests';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('sasidhar-theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
    try {
      localStorage.setItem('sasidhar-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-cosmic-canvas text-[var(--text-primary)] relative selection:bg-[#9747FF]/35 selection:text-white">
        <div className={resumeOpen ? 'no-print' : ''}>
          <CustomCursor />

          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#9747FF] focus:text-white focus:font-semibold"
          >
            Skip to main content
          </a>

          <Navbar theme={theme} onToggleTheme={toggleTheme} />

          <main id="main-content">
            <Hero theme={theme} onOpenResume={() => setResumeOpen(true)} />
            <About />
            <Skills />
            <Projects />
            <Experience onOpenResume={() => setResumeOpen(true)} />
            <Education />
            <Interests />
            <Contact />
          </main>

          <Footer />
        </div>

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
