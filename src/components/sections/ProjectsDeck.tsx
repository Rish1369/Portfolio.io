import React from 'react';
import { ArrowUpRight, Layers, Play, X } from 'lucide-react';
import { projectsData } from '../../data/projectsData.ts';
import { useObservability } from '../../context/ObservabilityContext';
import { ProjectGraphic } from '../three/ProjectGraphic';

export const ProjectsDeck: React.FC = () => {
  const {
    activeStackFilter,
    setActiveStackFilter,
    toggleStackFilter,
    setSelectedProjectId
  } = useObservability();

  const matchingCount = activeStackFilter
    ? projectsData.filter((p) =>
        p.tech.some((t) => t.toLowerCase() === activeStackFilter.toLowerCase())
      ).length
    : projectsData.length;

  return (
    <section id="projects" className="relative z-[var(--z-base)] flex min-h-dvh flex-col justify-center border-t border-[var(--color-rule)] py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[var(--container)] px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-[length:var(--text-section)] text-[var(--color-ink)]">
              Featured projects
            </h2>
            <p className="mt-2.5 max-w-[58ch] text-base text-[var(--color-muted)]">
              Six engineering systems structured by problem, architectural approach, and measurable result.
            </p>
          </div>

          {activeStackFilter && (
            <button
              type="button"
              onClick={() => setActiveStackFilter(null)}
              className="ribbon-pill ribbon-pill--sm self-start md:self-auto"
            >
              <span>
                Filter: {activeStackFilter} ({matchingCount}/{projectsData.length})
              </span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2 lg:gap-8">
          {projectsData.map((project) => {
            const matchesFilter =
              !activeStackFilter ||
              project.tech.some((t) => t.toLowerCase() === activeStackFilter.toLowerCase());

            const hasInteractiveSim = Boolean(project.simulationType);

            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className={`ribbon-card flex flex-col justify-between p-6 transition-opacity duration-200 sm:p-7 ${
                  matchesFilter ? 'opacity-100' : 'opacity-30'
                }`}
              >
                <div>
                  {/* Card Top Meta Row */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="rounded-full border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-2.5 py-0.5 font-medium text-[var(--color-ink-2)]">
                        {project.badge}
                      </span>
                      <span className="font-mono text-[var(--color-muted)]">{project.year}</span>
                    </div>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-muted)] no-underline transition-colors hover:text-[var(--color-accent)]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-4 text-xl text-[var(--color-ink)]">{project.title}</h3>
                  <p className="mt-1 text-sm text-[var(--color-muted)]">{project.subtitle}</p>

                  {/* Custom Animated Architecture Schematic */}
                  <ProjectGraphic projectId={project.id} />

                  {/* Scannable Metrics Strip */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="ribbon-well px-3 py-2.5">
                        <div className="ribbon-figure text-base font-medium text-[var(--color-accent)]">
                          {m.value}
                        </div>
                        <div className="mt-0.5 truncate text-[11px] text-[var(--color-muted)]">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Clean Problem -> Architecture -> Result */}
                  <dl className="mt-5 space-y-2.5 border-t border-[var(--color-rule)] pt-4 text-sm leading-relaxed">
                    <div>
                      <dt className="inline font-medium text-[var(--color-ink)]">Problem: </dt>
                      <dd className="inline text-[var(--color-muted)]">{project.problem}</dd>
                    </div>
                    <div>
                      <dt className="inline font-medium text-[var(--color-ink)]">Architecture: </dt>
                      <dd className="inline text-[var(--color-ink-2)]">{project.decision}</dd>
                    </div>
                    <div>
                      <dt className="inline font-medium text-[var(--color-healthy)]">Result: </dt>
                      <dd className="inline text-[var(--color-ink)]">{project.result}</dd>
                    </div>
                  </dl>
                </div>

                {/* Footer: Tech Tags + Clear Action Button */}
                <div className="mt-6 border-t border-[var(--color-rule)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 6).map((tool) => {
                      const isToolActive = activeStackFilter?.toLowerCase() === tool.toLowerCase();
                      return (
                        <button
                          key={tool}
                          type="button"
                          onClick={() => toggleStackFilter(tool)}
                          className={`rounded-full border px-2.5 py-0.5 text-xs transition-colors ${
                            isToolActive
                              ? 'border-[var(--color-accent-border)] bg-[var(--color-accent-wash)] text-[var(--color-accent)]'
                              : 'border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-muted)] hover:border-[var(--color-rule-2)] hover:text-[var(--color-ink)]'
                          }`}
                        >
                          {tool}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      className="ribbon-pill ribbon-pill--sm w-full justify-center"
                    >
                      {hasInteractiveSim ? (
                        <>
                          <Play className="h-3.5 w-3.5 fill-current text-[var(--color-accent)]" aria-hidden="true" />
                          <span>Architecture &amp; interactive demo</span>
                        </>
                      ) : (
                        <>
                          <Layers className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                          <span>View architecture details</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
