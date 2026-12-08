import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function EducationSection() {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-slate-200 bg-white py-16 sm:py-20 dark:border-slate-800 dark:bg-[#0B1626]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#315E91] dark:text-[#A9C9EC]">
            Academic Timeline
          </p>
          <h2
            id="education-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142B4A] text-balance sm:text-4xl dark:text-white"
          >
            Education
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Academic progression across undergraduate engineering and pre-university studies.
          </p>
        </div>

        <div className="mt-10 relative pl-8 sm:pl-10">
          {/* Vertical Timeline Track */}
          <div
            aria-hidden="true"
            className="absolute left-3 top-2 bottom-2 w-px bg-[#A9C9EC] sm:left-3.5 dark:bg-[#315E91]"
          />

          <ol className="space-y-8">
            {education.map((item) => (
              <li key={item.id} className="relative">
                {/* Timeline Marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-8 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#315E91]/40 bg-white text-[#142B4A] sm:-left-10 sm:h-7 sm:w-7 dark:border-[#A9C9EC]/50 dark:bg-[#142B4A] dark:text-[#A9C9EC]"
                >
                  <GraduationCap className="h-3.5 w-3.5 text-[#315E91] dark:text-[#A9C9EC]" />
                </span>

                <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-6 transition-colors duration-150 hover:border-[#A9C9EC] dark:border-slate-800 dark:bg-[#11223A] dark:hover:border-[#315E91]">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-mono-tabular text-xs font-semibold text-[#315E91] dark:text-[#A9C9EC]">
                        {item.durationLabel ? `${item.degree} (${item.durationLabel})` : item.degree}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-[#142B4A] dark:text-white">
                        {item.institution}
                      </h3>
                    </div>

                    <div className="shrink-0 rounded-lg border border-slate-200 bg-white px-5 py-3 sm:text-right dark:border-slate-700 dark:bg-[#0B1626]">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {item.metricLabel}
                      </p>
                      <p className="mt-0.5 font-display text-2xl font-bold text-[#142B4A] font-mono-tabular dark:text-white">
                        {item.metricValue}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
