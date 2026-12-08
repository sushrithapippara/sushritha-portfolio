import { ArrowDownRight, Download, Github, Linkedin, Mail, Moon, Sun } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface HeroProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenResumePreview: () => void;
}

export function Hero({ theme, onToggleTheme, onOpenResumePreview }: HeroProps) {
  const { profile, contact, resume, heroHighlights } = portfolioData;

  return (
    <section
      id="home"
      aria-labelledby="hero-name"
      className="relative overflow-hidden border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1626]"
    >
      {/* Subtle architectural line framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A9C9EC]/50 to-transparent dark:via-[#315E91]/50"
      />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {/* Top Utility Row: Availability Label + Dark/Light Mode Switch */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-6 dark:border-slate-800">
          <p className="text-sm font-medium text-[#315E91] dark:text-[#A9C9EC]">
            {profile.availabilityText}
          </p>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={theme === 'dark'}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-[#F5F7FA] px-3.5 py-2 text-xs font-semibold text-[#142B4A] whitespace-nowrap shrink-0 hover:border-[#315E91] transition-colors duration-150 dark:border-slate-700 dark:bg-[#142B4A] dark:text-slate-100 dark:hover:border-[#A9C9EC]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-[#A9C9EC]" aria-hidden="true" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[#315E91]" aria-hidden="true" />
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>

        {/* Typography-Focused Hero Core */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <h1
              id="hero-name"
              className="font-display text-4xl font-bold tracking-tight text-[#142B4A] text-balance sm:text-5xl lg:text-[4rem] lg:leading-[1.06] dark:text-white"
            >
              {profile.name}
            </h1>

            <p className="mt-4 font-display text-xl font-semibold text-[#315E91] sm:text-2xl text-balance dark:text-[#A9C9EC]">
              {profile.headline}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#252B35] sm:text-lg dark:text-slate-200">
              {profile.intro}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#142B4A] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#315E91] transition-colors duration-150 dark:bg-[#315E91] dark:hover:bg-[#A9C9EC] dark:hover:text-[#142B4A]"
              >
                <span>View My Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {resume.pdfUrl ? (
                <a
                  href={resume.pdfUrl}
                  download="Sushritha_Pippara_Resume.pdf"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#315E91]/30 bg-[#F5F7FA] px-5 py-2.5 text-sm font-semibold text-[#142B4A] whitespace-nowrap shrink-0 hover:border-[#315E91] hover:bg-[#A9C9EC]/20 transition-colors duration-150 dark:border-slate-700 dark:bg-[#142B4A] dark:text-slate-100 dark:hover:border-[#A9C9EC]"
                >
                  <Download className="h-4 w-4 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenResumePreview}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#315E91]/30 bg-[#F5F7FA] px-5 py-2.5 text-sm font-semibold text-[#142B4A] whitespace-nowrap shrink-0 hover:border-[#315E91] hover:bg-[#A9C9EC]/20 transition-colors duration-150 dark:border-slate-700 dark:bg-[#142B4A] dark:text-slate-100 dark:hover:border-[#A9C9EC]"
                >
                  <Download className="h-4 w-4 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              )}

              <a
                href="#contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#252B35] whitespace-nowrap shrink-0 hover:border-[#315E91] hover:text-[#142B4A] transition-colors duration-150 dark:border-slate-700 dark:bg-transparent dark:text-slate-200 dark:hover:border-[#A9C9EC] dark:hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Editorial Profile Links & Academic Anchor */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6 dark:border-slate-800 dark:bg-[#11223A]">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Academic Context
              </p>
              <p className="mt-1 font-display text-base font-bold text-[#142B4A] dark:text-white">
                {profile.institutionShort}
              </p>

              <div className="mt-5 space-y-2.5 border-t border-slate-200 pt-5 dark:border-slate-700/80">
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile of Sushritha Pippara"
                  className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#142B4A] hover:border-[#315E91] transition-colors duration-150 dark:border-slate-700 dark:bg-[#0B1626] dark:text-slate-100 dark:hover:border-[#A9C9EC]"
                >
                  <span className="flex items-center gap-2.5">
                    <Github className="h-4 w-4 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />
                    <span>GitHub</span>
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    25wh1a05v4-Sushritha
                  </span>
                </a>

                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile of Sushritha Pippara"
                  className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#142B4A] hover:border-[#315E91] transition-colors duration-150 dark:border-slate-700 dark:bg-[#0B1626] dark:text-slate-100 dark:hover:border-[#A9C9EC]"
                >
                  <span className="flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    sushrithapippara
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Academic & Credential Strip */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800 dark:bg-slate-800">
          {heroHighlights.map((item) => (
            <div
              key={item.label}
              className="bg-[#F5F7FA] px-5 py-4 dark:bg-[#11223A]"
            >
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {item.label}
              </p>
              <p className="mt-1 font-display text-base font-bold text-[#142B4A] font-mono-tabular dark:text-white">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
