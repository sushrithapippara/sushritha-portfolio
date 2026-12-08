import { Code2, Globe, Users, Wrench } from 'lucide-react';
import { portfolioData, type SkillCategory } from '../data/portfolio';

function getCategoryIcon(id: string) {
  switch (id) {
    case 'programming':
      return <Code2 className="h-5 w-5 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />;
    case 'web':
      return <Globe className="h-5 w-5 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />;
    case 'tools':
      return <Wrench className="h-5 w-5 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />;
    default:
      return <Users className="h-5 w-5 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />;
  }
}

function SkillCategoryCard({ category }: { category: SkillCategory }) {
  return (
    <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-[#A9C9EC] dark:border-slate-800 dark:bg-[#11223A] dark:hover:border-[#315E91]">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#A9C9EC]/70 bg-[#F5F7FA] dark:border-slate-700 dark:bg-[#0B1626]">
          {getCategoryIcon(category.id)}
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-[#142B4A] dark:text-white">
            {category.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">{category.subtitle}</p>
        </div>
      </div>

      <ul className="mt-6 divide-y divide-slate-100 border-t border-slate-100 dark:divide-slate-800 dark:border-slate-800">
        {category.items.map((skill) => (
          <li
            key={skill.name}
            className="flex items-center justify-between gap-4 py-3 text-sm"
          >
            <span className="font-medium text-[#252B35] dark:text-slate-100">{skill.name}</span>
            {skill.level && (
              <span
                className={
                  skill.level === 'Learning' || skill.level === 'Currently Learning'
                    ? 'text-xs font-medium text-[#315E91] dark:text-[#A9C9EC]'
                    : 'text-xs font-medium text-slate-500 dark:text-slate-400'
                }
              >
                {skill.level}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SkillsSection() {
  const { technicalSkills } = portfolioData;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-200 bg-white py-16 sm:py-20 dark:border-slate-800 dark:bg-[#0B1626]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#315E91] dark:text-[#A9C9EC]">Capabilities</p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142B4A] text-balance sm:text-4xl dark:text-white"
            >
              Technical Skills
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Organized overview of programming foundations, web technologies, tools, and core interpersonal strengths.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
            <span>
              <strong className="font-semibold text-[#142B4A] dark:text-white">Basics</strong> · Foundation level
            </span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
              ·
            </span>
            <span>
              <strong className="font-semibold text-[#315E91] dark:text-[#A9C9EC]">Learning / Currently Learning</strong> · Active study
            </span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {technicalSkills.map((category) => (
            <SkillCategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
