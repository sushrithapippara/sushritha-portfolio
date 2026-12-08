import { useEffect } from 'react';
import { Info, Printer, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const {
    profile,
    contact,
    education,
    technicalSkills,
    projects,
    certifications,
    achievementsTimeline,
    resume,
  } = portfolioData;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ats-resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#142B4A]/65 p-4 backdrop-blur-xs print:static print:block print:bg-white print:p-0"
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 print:max-h-none print:rounded-none print:border-none print:shadow-none">
        {/* Modal Toolbar */}
        <div className="no-print flex items-center justify-between gap-4 border-b border-slate-200 bg-[#F5F7FA] px-6 py-4 dark:border-slate-700 dark:bg-[#11223A]">
          <div>
            <h2
              id="ats-resume-modal-title"
              className="font-display text-base font-bold text-[#142B4A] dark:text-white"
            >
              ATS-Friendly Resume View
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-300">
              Single-column selectable text layout
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#315E91] dark:bg-[#315E91] dark:hover:bg-[#A9C9EC] dark:hover:text-[#142B4A] transition-colors"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume view"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#252B35] hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0B1626] dark:text-slate-100 dark:hover:bg-[#142B4A] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Asset Status Banner */}
        {!resume.pdfUrl && (
          <div className="no-print flex items-start gap-2.5 border-b border-[#A9C9EC] bg-[#F5F7FA] px-6 py-3 text-xs text-[#142B4A] dark:border-slate-700 dark:bg-[#0B1626] dark:text-[#A9C9EC]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />
            <span>
              No uploaded PDF asset is linked yet. Save your PDF as{' '}
              <code className="font-mono text-[11px]">{resume.expectedFilePath}</code> and set{' '}
              <code className="font-mono text-[11px]">resume.pdfUrl</code> in{' '}
              <code className="font-mono text-[11px]">src/data/portfolio.ts</code>, or print/save this clean ATS sheet as a PDF.
            </span>
          </div>
        )}

        {/* Single-Column Selectable-Text ATS Resume Paper */}
        <div className="print-only-resume overflow-y-auto bg-white px-8 py-8 text-[#252B35] sm:px-12 sm:py-10">
          <div className="mx-auto max-w-2xl space-y-6 text-sm leading-relaxed">
            <header className="border-b border-slate-300 pb-4">
              <h1 className="text-2xl font-bold tracking-tight text-slate-950">
                {profile.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-slate-700">
                {profile.headline}
              </p>
              <p className="mt-2 text-xs text-slate-700">
                Email:{' '}
                <a
                  href={`mailto:${contact.email}`}
                  className="underline decoration-slate-300 underline-offset-2 hover:text-[#142B4A]"
                >
                  {contact.email}
                </a>{' '}
                | LinkedIn:{' '}
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-slate-300 underline-offset-2 hover:text-[#142B4A]"
                >
                  {contact.linkedinLabel}
                </a>{' '}
                | GitHub:{' '}
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-slate-300 underline-offset-2 hover:text-[#142B4A]"
                >
                  {contact.githubUrl}
                </a>
              </p>
            </header>

            <section>
              <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-950 uppercase">
                Summary
              </h2>
              <p className="mt-2 text-slate-800">{profile.intro}</p>
            </section>

            <section>
              <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-950 uppercase">
                Education
              </h2>
              <div className="mt-2 space-y-3">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <p className="font-semibold text-slate-950">
                      {edu.degree} — {edu.institution}
                    </p>
                    <p className="text-xs text-slate-700">
                      {edu.durationLabel ? `${edu.durationLabel} | ` : ''}{edu.metricLabel}: {edu.metricValue}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-950 uppercase">
                Technical &amp; Core Skills
              </h2>
              <div className="mt-2 space-y-1.5 text-slate-800">
                {technicalSkills.map((cat) => (
                  <p key={cat.id}>
                    <strong className="font-semibold text-slate-950">{cat.title}: </strong>
                    {cat.items
                      .map((item) => (item.level ? `${item.name} (${item.level})` : item.name))
                      .join(', ')}
                  </p>
                ))}
              </div>
            </section>

            <section>
              <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-950 uppercase">
                Projects
              </h2>
              <div className="mt-2 space-y-4">
                {projects.map((proj) => (
                  <div key={proj.id}>
                    <p className="font-semibold text-slate-950">
                      {proj.title} ({proj.category})
                    </p>
                    <p className="mt-1 text-slate-800">{proj.overview}</p>
                    <ul className="mt-1 list-disc space-y-0.5 pl-5 text-slate-800">
                      {proj.objectives.map((obj) => (
                        <li key={obj}>{obj}</li>
                      ))}
                    </ul>
                    <p className="mt-1 text-xs text-slate-700">
                      <strong className="font-semibold">{proj.technologiesLabel}:</strong>{' '}
                      {proj.technologies.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-950 uppercase">
                Certifications and Participations
              </h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-800">
                {certifications.map((cert) => (
                  <li key={cert.id}>
                    {cert.title} — {cert.subtitle}, {cert.issuer}
                    {cert.period ? ` (${cert.period})` : ''}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-950 uppercase">
                Achievements
              </h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-800">
                {achievementsTimeline.map((ach) => (
                  <li key={ach.id}>
                    {ach.title} — {ach.context}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
