import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
];

const OBSERVED_SECTIONS = [
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'achievements',
  'contact',
];

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-[#0B1626]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-Line Brand Wordmark */}
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          aria-label="Sushritha Pippara — Home"
          className="font-display text-lg font-bold tracking-tight text-[#142B4A] whitespace-nowrap shrink-0 hover:text-[#315E91] dark:text-white dark:hover:text-[#A9C9EC] transition-colors duration-150"
        >
          {portfolioData.profile.displayName}
        </a>

        {/* Zone 2: Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleLinkClick(link.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`py-1 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'border-[#315E91] text-[#142B4A] font-semibold dark:border-[#A9C9EC] dark:text-white'
                    : 'border-transparent text-[#252B35]/80 hover:border-[#A9C9EC] hover:text-[#142B4A] dark:text-slate-300 dark:hover:border-[#315E91] dark:hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={() => handleLinkClick('contact')}
            className={`hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
              activeSection === 'contact'
                ? 'bg-[#315E91] text-white'
                : 'bg-[#142B4A] text-white hover:bg-[#315E91] dark:bg-[#315E91] dark:hover:bg-[#A9C9EC] dark:hover:text-[#142B4A]'
            }`}
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#142B4A] hover:bg-[#F5F7FA] dark:border-slate-700 dark:text-slate-100 dark:hover:bg-[#142B4A] md:hidden transition-colors duration-150"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-menu"
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-[#0B1626] md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleLinkClick(link.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F5F7FA] text-[#142B4A] font-semibold dark:bg-[#142B4A] dark:text-white'
                      : 'text-[#252B35] hover:bg-[#F5F7FA] hover:text-[#142B4A] dark:text-slate-200 dark:hover:bg-[#142B4A] dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => handleLinkClick('contact')}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#142B4A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#315E91] dark:bg-[#315E91] transition-colors"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-[#142B4A] hover:bg-[#F5F7FA] dark:border-slate-700 dark:text-slate-100 dark:hover:bg-[#142B4A] transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-4 w-4 text-[#A9C9EC]" aria-hidden="true" />
                  <span>Switch to Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-[#315E91]" aria-hidden="true" />
                  <span>Switch to Dark Mode</span>
                </>
              )}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
