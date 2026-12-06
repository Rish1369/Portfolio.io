import React, { useState } from 'react';
import { Briefcase, X } from 'lucide-react';
import { resumeData } from '../../data/resumeData.ts';
import { useObservability } from '../../context/ObservabilityContext';
import { ExperienceVisualizer, type ExperienceRoleId } from '../three/ExperienceVisualizer';

export const ExperienceWaterfall: React.FC = () => {
  const { activeStackFilter, setActiveStackFilter, toggleStackFilter } = useObservability();
  const [activeRole, setActiveRole] = useState<ExperienceRoleId>('solytics');

  return (
    <section id="experience" className="relative z-[var(--z-base)] flex min-h-dvh flex-col justify-center border-t border-[var(--color-rule)] py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[var(--container)] px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-[length:var(--text-section)] text-[var(--color-ink)]">
              Work experience
            </h2>
            <p className="mt-2.5 max-w-[58ch] text-base text-[var(--color-muted)]">
              Internships and engineering leadership across enterprise LLM observability, batch scheduling governance, and student developer infrastructure.
            </p>
          </div>

          {activeStackFilter && (
            <button
              type="button"
              onClick={() => setActiveStackFilter(null)}
              className="ribbon-pill ribbon-pill--sm self-start md:self-auto"
            >
              <span>Filtered by: {activeStackFilter}</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Interactive 3D Topology & Animated System Dataflow Stage */}
        <ExperienceVisualizer activeRole={activeRole} onSelectRole={setActiveRole} />

        {/* Connected Vertical Timeline + Structured Role Cards */}
        <div className="relative space-y-5 pl-6 before:absolute before:top-4 before:bottom-4 before:left-[7px] before:w-px before:bg-[var(--color-rule-2)]">
          {resumeData.experience.map((exp) => {
            const roleId = exp.id as ExperienceRoleId;
            const isFocused = activeRole === roleId;
            const matchesFilter =
              !activeStackFilter ||
              exp.techStack.some((t) => t.toLowerCase() === activeStackFilter.toLowerCase());

            return (
              <article
                key={exp.id}
                onMouseEnter={() => setActiveRole(roleId)}
                onClick={() => setActiveRole(roleId)}
                className={`ribbon-card relative p-6 transition-opacity duration-200 sm:p-7 ${
                  matchesFilter ? 'opacity-100' : 'opacity-35'
                } ${isFocused ? 'border-[var(--color-accent-border)]' : ''}`}
              >
                {/* Timeline node marker */}
                <span
                  aria-hidden="true"
                  className={` absolute top-8 -left-[22px] h-3 w-3 rounded-full border-2 transition-colors ${
                    isFocused
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)]'
                      : 'border-[var(--color-rule-2)] bg-[var(--color-paper)]'
                  }`}
                />

                <div className="flex flex-col justify-between gap-3 border-b border-[var(--color-rule)] pb-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl text-[var(--color-ink)]">{exp.role}</h3>
                      <span className="rounded-full border border-[var(--color-rule-2)] bg-[var(--color-paper-2)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-accent)]">
                        {exp.company}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[var(--color-ink-2)]">{exp.description}</p>
                  </div>

                  <div className="shrink-0 sm:text-right">
                    <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-ink-2)]">
                      <Briefcase className="h-3.5 w-3.5 text-[var(--color-muted)]" aria-hidden="true" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--color-muted)]">{exp.location}</div>
                  </div>
                </div>

                <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[var(--color-ink-2)]">
                  {exp.highlights.map((item, idx) => (
                    <li key={idx} className="max-w-[78ch]">
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5 pt-1">
                  {exp.techStack.map((tool) => {
                    const isToolActive = activeStackFilter?.toLowerCase() === tool.toLowerCase();
                    return (
                      <button
                        key={tool}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleStackFilter(tool);
                        }}
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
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
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
