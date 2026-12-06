import React from 'react';
import { ExternalLink, Layers, SlidersHorizontal, X } from 'lucide-react';
import { projectsData } from '../../data/projectsData.ts';
import { useObservability } from '../../context/ObservabilityContext';
import { NimbusRbacSim } from '../simulations/NimbusRbacSim';
import { ControlMDagSim } from '../simulations/ControlMDagSim';
import { RevRecoverWebhookSim } from '../simulations/RevRecoverWebhookSim';
import type { ProjectItem } from '../../types/portfolio';

function renderSimulation(project: ProjectItem) {
  switch (project.simulationType) {
    case 'nimbus-rbac':
      return <NimbusRbacSim />;
    case 'controlm-dag':
      return <ControlMDagSim />;
    case 'revrecover-webhook':
      return <RevRecoverWebhookSim />;
    default:
      return null;
  }
}

export const ProjectsDeck: React.FC = () => {
  const {
    activeStackFilter,
    setActiveStackFilter,
    toggleStackFilter,
    setHoveredProjectId,
    setSelectedProjectId
  } = useObservability();

  const matchingCount = activeStackFilter
    ? projectsData.filter((p) =>
        p.tech.some((t) => t.toLowerCase() === activeStackFilter.toLowerCase())
      ).length
    : projectsData.length;

  return (
    <section id="projects" className="relative z-[var(--z-base)] border-t border-[var(--color-rule)] py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[var(--container)] px-5 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-[length:var(--text-section)] leading-tight text-[var(--color-ink)]">
              Systems built
            </h2>
            <p className="mt-2 max-w-[62ch] text-base text-[var(--color-muted)]">
              Structured by problem, architectural decision, and measurable outcome. Featured systems include live micro-simulations.
            </p>
          </div>

          {activeStackFilter && (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--color-accent-border)] bg-[var(--color-accent-wash)] px-3 py-1.5 font-mono text-xs text-[var(--color-accent)]">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  stack:{activeStackFilter} ({matchingCount}/{projectsData.length})
                </span>
                <button
                  type="button"
                  onClick={() => setActiveStackFilter(null)}
                  aria-label="Clear stack filter"
                  className="ml-1 rounded p-0.5 hover:bg-[var(--color-paper)]"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-6">
          {projectsData.map((project) => {
            const matchesFilter =
              !activeStackFilter ||
              project.tech.some((t) => t.toLowerCase() === activeStackFilter.toLowerCase());

            const sim = renderSimulation(project);

            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                onMouseEnter={() => setHoveredProjectId(project.id)}
                onMouseLeave={() => setHoveredProjectId(null)}
                className={`deck-surface rounded-[var(--radius-lg)] p-5 transition-opacity sm:p-6 ${
                  matchesFilter ? 'opacity-100' : 'opacity-30'
                }`}
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  {/* Left metadata column */}
                  <div className="flex flex-col justify-between gap-4 lg:col-span-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--color-muted)]">
                        <span>{project.year}</span>
                        <span aria-hidden="true">/</span>
                        <span className="text-[var(--color-accent)]">{project.badge}</span>
                      </div>

                      <h3 className="mt-2 text-xl font-semibold text-[var(--color-ink)]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--color-ink-2)]">{project.subtitle}</p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-[var(--radius-sm)] border border-[var(--color-rule)] bg-[var(--color-paper)] px-2.5 py-1.5"
                          >
                            <div className="font-mono text-xs font-medium tabular-nums text-[var(--color-ink)]">
                              {metric.value}
                            </div>
                            <div className="text-[11px] text-[var(--color-muted)]">{metric.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProjectId(project.id)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-xs font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                      >
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Inspect architecture</span>
                      </button>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 text-xs font-medium text-[var(--color-muted)] no-underline transition-colors hover:text-[var(--color-accent)]"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Right Problem -> Architecture -> Result + Simulation column */}
                  <div className="flex flex-col gap-4 lg:col-span-8">
                    <dl className="space-y-3 text-sm">
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-3">
                        <dt className="font-mono text-xs text-[var(--color-muted)] sm:col-span-2">
                          Problem
                        </dt>
                        <dd className="text-[var(--color-ink-2)] sm:col-span-10">{project.problem}</dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-3">
                        <dt className="font-mono text-xs text-[var(--color-muted)] sm:col-span-2">
                          Architecture
                        </dt>
                        <dd className="text-[var(--color-ink-2)] sm:col-span-10">{project.decision}</dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-3">
                        <dt className="font-mono text-xs text-[var(--color-healthy)] sm:col-span-2">
                          Result
                        </dt>
                        <dd className="text-[var(--color-ink)] sm:col-span-10">{project.result}</dd>
                      </div>
                    </dl>

                    {sim && <div className="pt-1">{sim}</div>}

                    <div className="flex flex-wrap gap-1.5 border-t border-[var(--color-rule)] pt-3">
                      {project.tech.map((tool) => {
                        const isToolActive = activeStackFilter?.toLowerCase() === tool.toLowerCase();
                        return (
                          <button
                            key={tool}
                            type="button"
                            onClick={() => toggleStackFilter(tool)}
                            className={`rounded-[4px] border px-2 py-0.5 font-mono text-xs transition-colors ${
                              isToolActive
                                ? 'border-[var(--color-accent)] bg-[var(--color-accent-wash)] text-[var(--color-accent)]'
                                : 'border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-muted)] hover:border-[var(--color-rule-2)] hover:text-[var(--color-ink)]'
                            }`}
                          >
                            {tool}
                          </button>
                        );
                      })}
                    </div>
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
