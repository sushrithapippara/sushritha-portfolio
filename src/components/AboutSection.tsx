import { BookOpen, GraduationCap, Users } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

function getPillarIcon(index: number) {
  if (index === 0) {
    return <GraduationCap className="h-5 w-5 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />;
  }
  if (index === 1) {
    return <BookOpen className="h-5 w-5 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />;
  }
  return <Users className="h-5 w-5 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />;
}

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-200 bg-[#F5F7FA] py-16 sm:py-20 dark:border-slate-800 dark:bg-[#0F1E33]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#315E91] dark:text-[#A9C9EC]">
            Background &amp; Interests
          </p>
          <h2
            id="about-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142B4A] text-balance sm:text-4xl dark:text-white"
          >
            {about.heading}
          </h2>
        </div>

        <div className="mt-6 max-w-4xl">
          <p className="text-base leading-relaxed text-[#252B35] sm:text-lg dark:text-slate-200">
            {about.paragraph}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {about.pillars.map((pillar, index) => (
            <div
              key={pillar.title}
              className="rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-[#A9C9EC] dark:border-slate-800 dark:bg-[#142B4A] dark:hover:border-[#315E91]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#A9C9EC]/70 bg-[#F5F7FA] dark:border-slate-700 dark:bg-[#0B1626]">
                {getPillarIcon(index)}
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-[#142B4A] dark:text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
