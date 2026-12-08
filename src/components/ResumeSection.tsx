import { Download, Eye, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface ResumeSectionProps {
  onOpenResumePreview: () => void;
}

export function ResumeSection({ onOpenResumePreview }: ResumeSectionProps) {
  const { resume } = portfolioData;

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="no-print border-b border-slate-200 bg-white py-16 sm:py-20 dark:border-slate-800 dark:bg-[#0B1626]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-[#142B4A] p-8 text-white sm:p-12 dark:border-slate-800 dark:bg-[#11223A]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-[#A9C9EC]">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </div>

              <h2
                id="resume-heading"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-white text-balance sm:text-3xl"
              >
                {resume.heading}
              </h2>

              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-200">
                {resume.subtitle}
              </p>

              {!resume.pdfUrl && (
                <p className="mt-4 text-xs leading-relaxed text-[#A9C9EC]">
                  PDF Asset Placeholder: Place your ATS-friendly single-column PDF at{' '}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-white">
                    {resume.expectedFilePath}
                  </code>{' '}
                  and set <code className="font-mono text-[11px] text-white">resume.pdfUrl</code> in{' '}
                  <code className="font-mono text-[11px] text-white">src/data/portfolio.ts</code>.
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#A9C9EC]/50 bg-[#315E91]/40 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#315E91] transition-colors duration-150"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>View Resume</span>
              </button>

              {resume.pdfUrl ? (
                <a
                  href={resume.pdfUrl}
                  download="Sushritha_Pippara_Resume.pdf"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#142B4A] whitespace-nowrap shrink-0 hover:bg-[#A9C9EC] transition-colors duration-150"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenResumePreview}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#142B4A] whitespace-nowrap shrink-0 hover:bg-[#A9C9EC] transition-colors duration-150"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
