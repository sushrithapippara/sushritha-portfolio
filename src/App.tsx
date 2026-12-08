import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationSection } from './components/EducationSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ResumeSection } from './components/ResumeSection';
import { ResumeModal } from './components/ResumeModal';
import { ContactSection } from './components/ContactSection';

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem('portfolio-theme');
  if (stored === 'dark' || stored === 'light') return stored;
  return 'light';
}

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Storage unavailable
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="min-h-screen bg-white text-[#252B35] dark:bg-[#0B1626] dark:text-slate-100 transition-colors duration-150">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#142B4A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <main id="main-content">
        <Hero
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenResumePreview={() => setResumeModalOpen(true)}
        />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <CredentialsSection />
        <ResumeSection onOpenResumePreview={() => setResumeModalOpen(true)} />
        <ContactSection theme={theme} onToggleTheme={handleToggleTheme} />
      </main>

      <ResumeModal
        open={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}
