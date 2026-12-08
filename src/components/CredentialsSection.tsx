import { Award, BadgeCheck, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function CredentialsSection() {
  const { certifications, achievementsTimeline } = portfolioData;

  return (
    <section
      id="achievements"
      aria-labelledby="credentials-heading"
      className="border-b border-slate-200 bg-[#F5F7FA] py-16 sm:py-20 dark:border-slate-800 dark:bg-[#0F1E33]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#315E91] dark:text-[#A9C9EC]">
            Credentials &amp; Milestones
          </p>
          <h2
            id="credentials-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142B4A] text-balance sm:text-4xl dark:text-white"
          >
            Certifications and Achievements
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Verified courses, student society membership, hackathon participation, and sustainability coordination.
          </p>
        </div>

        {/* Certifications Professional Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-[#A9C9EC] dark:border-slate-800 dark:bg-[#11223A] dark:hover:border-[#315E91]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#A9C9EC]/70 bg-[#F5F7FA] dark:border-slate-700 dark:bg-[#0B1626]">
                    <BadgeCheck className="h-5 w-5 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />
                  </div>
                  {cert.period && (
                    <span className="font-mono-tabular text-xs font-semibold text-[#315E91] dark:text-[#A9C9EC]">
                      {cert.period}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-[#142B4A] dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#252B35] dark:text-slate-200">
                  {cert.issuer}
                </p>
              </div>

              <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                {cert.subtitle}
              </p>
            </article>
          ))}
        </div>

        {/* Achievements & Activities Timeline */}
        <div className="mt-14 border-t border-slate-200 pt-12 dark:border-slate-800">
          <h3 className="font-display text-2xl font-bold tracking-tight text-[#142B4A] dark:text-white">
            Achievements &amp; Activities Timeline
          </h3>

          <div className="mt-8 relative pl-8 sm:pl-10">
            <div
              aria-hidden="true"
              className="absolute left-3 top-2 bottom-2 w-px bg-[#A9C9EC] sm:left-3.5 dark:bg-[#315E91]"
            />

            <ol className="space-y-6">
              {achievementsTimeline.map((item, idx) => (
                <li key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#315E91]/40 bg-white text-[#142B4A] sm:-left-10 sm:h-7 sm:w-7 dark:border-[#A9C9EC]/50 dark:bg-[#142B4A]"
                  >
                    {idx === 0 ? (
                      <Trophy className="h-3.5 w-3.5 text-[#315E91] dark:text-[#A9C9EC]" />
                    ) : (
                      <Award className="h-3.5 w-3.5 text-[#315E91] dark:text-[#A9C9EC]" />
                    )}
                  </span>

                  <article className="rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-[#A9C9EC] dark:border-slate-800 dark:bg-[#11223A] dark:hover:border-[#315E91]">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#315E91] dark:text-[#A9C9EC]">
                      <span>{item.category}</span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                        ·
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">{item.context}</span>
                    </div>

                    <h4 className="mt-1.5 font-display text-lg font-bold text-[#142B4A] dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
