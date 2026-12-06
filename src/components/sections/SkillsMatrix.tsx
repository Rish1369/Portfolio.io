import React from 'react';
import { X } from 'lucide-react';
import { resumeData } from '../../data/resumeData.ts';
import { projectsData } from '../../data/projectsData.ts';
import { useObservability } from '../../context/ObservabilityContext';

export const SkillsMatrix: React.FC = () => {
  const { activeStackFilter, setActiveStackFilter, toggleStackFilter, navigateToSection } = useObservability();

  const matchedProjects = activeStackFilter
    ? projectsData.filter((p) =>
        p.tech.some((t) => t.toLowerCase() === activeStackFilter.toLowerCase())
      )
    : [];

  const matchedRoles = activeStackFilter
    ? resumeData.experience.filter((e) =>
        e.techStack.some((t) => t.toLowerCase() === activeStackFilter.toLowerCase())
      )
    : [];

  return (
    <section id="stack" className="relative z-[var(--z-base)] border-t border-[var(--color-rule)] py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[var(--container)] px-5 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-[length:var(--text-section)] leading-tight text-[var(--color-ink)]">
              Production stack cross-filter
            </h2>
            <p className="mt-2 max-w-[60ch] text-base text-[var(--color-muted)]">
              Select any tool to highlight the exact systems and experience trace spans where it runs.
            </p>
          </div>

          {activeStackFilter && (
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="rounded-[var(--radius-sm)] border border-[var(--color-accent-border)] bg-[var(--color-accent-wash)] px-3 py-1.5 text-[var(--color-accent)]">
                Matched {matchedProjects.length} systems, {matchedRoles.length} trace spans
              </span>
              {matchedProjects.length > 0 && (
                <button
                  type="button"
                  onClick={() => navigateToSection('projects')}
                  className="rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-2.5 py-1.5 text-[var(--color-ink-2)] hover:border-[var(--color-accent)]"
                >
                  Jump to systems
                </button>
              )}
              <button
                type="button"
                onClick={() => setActiveStackFilter(null)}
                className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-2.5 py-1.5 text-[var(--color-muted)] hover:text-[var(--color-ink)]"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          )}
        </div>

        <dl className="deck-surface divide-y divide-[var(--color-rule)] rounded-[var(--radius-lg)]">
          {resumeData.skillGroups.map((group) => (
            <div
              key={group.domain}
              className="grid grid-cols-1 gap-4 p-5 sm:p-6 lg:grid-cols-12 lg:gap-8"
            >
              <dt className="lg:col-span-4">
                <div className="text-base font-semibold text-[var(--color-ink)]">{group.domain}</div>
                <p className="mt-1 text-sm font-normal text-[var(--color-muted)]">{group.summary}</p>
              </dt>
              <dd className="flex flex-wrap items-start gap-2 lg:col-span-8">
                {group.tools.map((tool) => {
                  const isActive = activeStackFilter?.toLowerCase() === tool.toLowerCase();
                  return (
                    <button
                      key={tool}
                      type="button"
                      onClick={() => toggleStackFilter(tool)}
                      aria-pressed={isActive}
                      className={`min-h-[36px] rounded-[var(--radius-sm)] border px-3 font-mono text-xs transition-colors ${
                        isActive
                          ? 'border-[var(--color-accent)] bg-[var(--color-accent-wash)] text-[var(--color-accent)]'
                          : 'border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink-2)] hover:border-[var(--color-rule-2)] hover:text-[var(--color-ink)]'
                      }`}
                    >
                      {tool}
                    </button>
                  );
                })}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
