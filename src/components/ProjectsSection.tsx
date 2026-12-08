import { useState } from 'react';
import { Award, Briefcase, ExternalLink, Github, Info, Leaf } from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolio';

type FilterMode = 'all' | 'sustainability' | 'recruitment';

function ProjectConceptDiagram({ type }: { type: ProjectItem['diagramType'] }) {
  if (type === 'photobioreactor') {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0B1626]">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#142B4A] dark:text-white">
            <Leaf className="h-4 w-4 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />
            <span>Photobioreactor Concept Architecture</span>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Biological Carbon Capture Flow
          </span>
        </div>

        <svg
          viewBox="0 0 640 120"
          className="h-auto w-full"
          role="img"
          aria-labelledby="pbr-diagram-label"
        >
          <title id="pbr-diagram-label">
            Vehicle exhaust enters gas-liquid contact chamber with microalgae and artificial illumination while operating conditions are monitored in real time
          </title>
          <rect x="8" y="22" width="136" height="72" rx="8" fill="#F5F7FA" stroke="#CBD5E1" />
          <text x="76" y="53" textAnchor="middle" fill="#142B4A" fontSize="11" fontWeight="700">
            Vehicle Exhaust
          </text>
          <text x="76" y="71" textAnchor="middle" fill="#252B35" fontSize="10">
            Compact inlet
          </text>

          <line x1="144" y1="58" x2="170" y2="58" stroke="#315E91" strokeWidth="2" />
          <polygon points="170,53 178,58 170,63" fill="#315E91" />

          <rect x="178" y="22" width="138" height="72" rx="8" fill="#EFF6FF" stroke="#A9C9EC" />
          <text x="247" y="53" textAnchor="middle" fill="#142B4A" fontSize="11" fontWeight="700">
            Gas–Liquid Contact
          </text>
          <text x="247" y="71" textAnchor="middle" fill="#315E91" fontSize="10">
            CO2 absorption
          </text>

          <line x1="316" y1="58" x2="342" y2="58" stroke="#315E91" strokeWidth="2" />
          <polygon points="342,53 350,58 342,63" fill="#315E91" />

          <rect x="350" y="22" width="144" height="72" rx="8" fill="#EFF6FF" stroke="#A9C9EC" />
          <text x="422" y="53" textAnchor="middle" fill="#142B4A" fontSize="11" fontWeight="700">
            Microalgae Reactor
          </text>
          <text x="422" y="71" textAnchor="middle" fill="#315E91" fontSize="10">
            Artificial illumination
          </text>

          <line x1="494" y1="58" x2="520" y2="58" stroke="#315E91" strokeWidth="2" />
          <polygon points="520,53 528,58 520,63" fill="#315E91" />

          <rect x="528" y="22" width="104" height="72" rx="8" fill="#142B4A" />
          <text x="580" y="53" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
            Real-Time
          </text>
          <text x="580" y="71" textAnchor="middle" fill="#A9C9EC" fontSize="10">
            Monitoring
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0B1626]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#142B4A] dark:text-white">
          <Briefcase className="h-4 w-4 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />
          <span>Recruitment Workflow Architecture</span>
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Screening &amp; Candidate Matching
        </span>
      </div>

      <svg
        viewBox="0 0 640 120"
        className="h-auto w-full"
        role="img"
        aria-labelledby="recruit-diagram-label"
      >
        <title id="recruit-diagram-label">
          Candidate application enters automated resume screening and role matching powered by frontend, mobile, databases, and APIs for data-driven shortlisting
        </title>
        <rect x="8" y="22" width="136" height="72" rx="8" fill="#F5F7FA" stroke="#CBD5E1" />
        <text x="76" y="53" textAnchor="middle" fill="#142B4A" fontSize="11" fontWeight="700">
          Candidate Intake
        </text>
        <text x="76" y="71" textAnchor="middle" fill="#252B35" fontSize="10">
          Frontend &amp; mobile
        </text>

        <line x1="144" y1="58" x2="170" y2="58" stroke="#315E91" strokeWidth="2" />
        <polygon points="170,53 178,58 170,63" fill="#315E91" />

        <rect x="178" y="22" width="138" height="72" rx="8" fill="#EFF6FF" stroke="#A9C9EC" />
        <text x="247" y="53" textAnchor="middle" fill="#142B4A" fontSize="11" fontWeight="700">
          Resume Screening
        </text>
        <text x="247" y="71" textAnchor="middle" fill="#315E91" fontSize="10">
          Automated review
        </text>

        <line x1="316" y1="58" x2="342" y2="58" stroke="#315E91" strokeWidth="2" />
        <polygon points="342,53 350,58 342,63" fill="#315E91" />

        <rect x="350" y="22" width="144" height="72" rx="8" fill="#EFF6FF" stroke="#A9C9EC" />
        <text x="422" y="53" textAnchor="middle" fill="#142B4A" fontSize="11" fontWeight="700">
          Role Matching
        </text>
        <text x="422" y="71" textAnchor="middle" fill="#315E91" fontSize="10">
          Databases &amp; APIs
        </text>

        <line x1="494" y1="58" x2="520" y2="58" stroke="#315E91" strokeWidth="2" />
        <polygon points="520,53 528,58 520,63" fill="#315E91" />

        <rect x="528" y="22" width="104" height="72" rx="8" fill="#142B4A" />
        <text x="580" y="53" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
          Shortlisting
        </text>
        <text x="580" y="71" textAnchor="middle" fill="#A9C9EC" fontSize="10">
          Data-driven hiring
        </text>
      </svg>
    </div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterMode>('all');

  const visibleProjects = portfolioData.projects.filter((project) => {
    if (filter === 'all') return true;
    if (filter === 'sustainability') return project.id === 'algae-co2-filter';
    return project.id === 'smart-recruitment-portal';
  });

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-200 bg-[#F5F7FA] py-16 sm:py-20 dark:border-slate-800 dark:bg-[#0F1E33]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#315E91] dark:text-[#A9C9EC]">
              Selected Work
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142B4A] text-balance sm:text-4xl dark:text-white"
            >
              Projects
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Engineering and software system projects centered on sustainability and recruitment workflow automation.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex self-start rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-[#0B1626]"
          >
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                filter === 'all'
                  ? 'bg-[#142B4A] text-white dark:bg-[#315E91]'
                  : 'text-[#252B35] hover:text-[#142B4A] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              All Projects
            </button>
            <button
              type="button"
              onClick={() => setFilter('sustainability')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                filter === 'sustainability'
                  ? 'bg-[#142B4A] text-white dark:bg-[#315E91]'
                  : 'text-[#252B35] hover:text-[#142B4A] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Sustainability
            </button>
            <button
              type="button"
              onClick={() => setFilter('recruitment')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                filter === 'recruitment'
                  ? 'bg-[#142B4A] text-white dark:bg-[#315E91]'
                  : 'text-[#252B35] hover:text-[#142B4A] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Web Development
            </button>
          </div>
        </div>

        <div className="mt-10 space-y-10">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              aria-labelledby={`project-title-${project.id}`}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:p-10 transition-colors duration-150 hover:border-[#A9C9EC] dark:border-slate-800 dark:bg-[#11223A] dark:hover:border-[#315E91]"
            >
              {/* Header */}
              <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 lg:flex-row lg:items-start lg:justify-between dark:border-slate-800">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span className="font-mono-tabular font-semibold text-[#315E91] dark:text-[#A9C9EC]">
                      {project.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#142B4A] dark:text-slate-100">
                      {project.category}
                    </span>
                    {project.highlightBadge && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#315E91] dark:text-[#A9C9EC]">
                          <Award className="h-3.5 w-3.5" aria-hidden="true" />
                          {project.highlightBadge}
                        </span>
                      </>
                    )}
                  </div>

                  <h3
                    id={`project-title-${project.id}`}
                    className="mt-2 font-display text-2xl font-bold tracking-tight text-[#142B4A] sm:text-[1.75rem] dark:text-white"
                  >
                    {project.title}
                  </h3>
                </div>

                {/* Editable GitHub & Live Demo Links */}
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#142B4A] whitespace-nowrap shrink-0 hover:border-[#315E91] dark:border-slate-700 dark:bg-[#0B1626] dark:text-white dark:hover:border-[#A9C9EC] transition-colors duration-150"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub Repository</span>
                    </a>
                  ) : (
                    <span className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-[#F5F7FA] px-3.5 py-2 text-xs font-medium text-slate-500 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-[#0B1626] dark:text-slate-400">
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub Link Editable</span>
                    </span>
                  )}

                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#315E91] dark:bg-[#315E91] dark:hover:bg-[#A9C9EC] dark:hover:text-[#142B4A] transition-colors duration-150"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-[#F5F7FA] px-3.5 py-2 text-xs font-medium text-slate-500 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-[#0B1626] dark:text-slate-400">
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live Demo Editable</span>
                    </span>
                  )}
                </div>
              </div>

              {/* System Flow Diagram */}
              <div className="mt-6">
                <ProjectConceptDiagram type={project.diagramType} />
              </div>

              {/* Project Details */}
              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-7">
                  <div>
                    <h4 className="font-display text-sm font-bold text-[#142B4A] dark:text-white">
                      Description
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#252B35] sm:text-base dark:text-slate-200">
                      {project.overview}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-display text-sm font-bold text-[#142B4A] dark:text-white">
                      Problem Statement
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                      {project.problemStatement}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-display text-sm font-bold text-[#142B4A] dark:text-white">
                      {project.objectivesLabel}
                    </h4>
                    <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#252B35] sm:text-base dark:text-slate-200">
                      {project.objectives.map((obj) => (
                        <li key={obj} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#315E91] dark:bg-[#A9C9EC]"
                          />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>

                    {project.objectiveNote && (
                      <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-[#A9C9EC] bg-[#F5F7FA] px-4 py-3 text-xs leading-relaxed text-[#142B4A] dark:border-[#315E91] dark:bg-[#0B1626] dark:text-[#A9C9EC]">
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#315E91] dark:text-[#A9C9EC]" aria-hidden="true" />
                        <span>{project.objectiveNote}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-6 border-t border-slate-100 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:border-slate-100 lg:pl-8 lg:pt-0 dark:border-slate-800">
                  <div>
                    <h4 className="font-display text-sm font-bold text-[#142B4A] dark:text-white">
                      Approach
                    </h4>
                    <ul className="mt-2 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.approach.map((step) => (
                        <li key={step} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A9C9EC] dark:bg-[#315E91]"
                          />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-display text-sm font-bold text-[#142B4A] dark:text-white">
                      {project.technologiesLabel}
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-sm text-[#252B35] dark:text-slate-200">
                      {project.technologies.map((tech) => (
                        <li key={tech} className="flex items-center gap-2">
                          <span aria-hidden="true" className="text-[#315E91] dark:text-[#A9C9EC]">
                            —
                          </span>
                          <span>{tech}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-display text-sm font-bold text-[#142B4A] dark:text-white">
                      Role &amp; Contributions
                    </h4>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        project.roleIsPlaceholder
                          ? 'text-slate-500 dark:text-slate-400'
                          : 'text-[#252B35] dark:text-slate-200'
                      }`}
                    >
                      {project.roleAndContributions}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
