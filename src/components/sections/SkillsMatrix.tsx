import React, { useState } from 'react';
import { X } from 'lucide-react';
import { resumeData } from '../../data/resumeData.ts';
import { projectsData } from '../../data/projectsData.ts';
import { useObservability } from '../../context/ObservabilityContext';
import { Stack3DLayerStage } from '../three/Stack3DLayerStage';

export const SkillsMatrix: React.FC = () => {
  const { activeStackFilter, setActiveStackFilter, toggleStackFilter, navigateToSection } = useObservability();
  const [activeLayer, setActiveLayer] = useState(0);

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
    <section id="stack" className="relative z-[var(--z-base)] flex min-h-dvh flex-col justify-center border-t border-[var(--color-rule)] py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[var(--container)] px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-[length:var(--text-section)] text-[var(--color-ink)]">
              Technical skills
            </h2>
            <p className="mt-2.5 max-w-[56ch] text-base text-[var(--color-muted)]">
              Tools grouped by architectural layer. Click any skill to filter matching projects and experience.
            </p>
          </div>

          {activeStackFilter && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-wash)] px-3.5 py-1.5 font-mono text-[var(--color-accent)]">
                {matchedProjects.length} projects · {matchedRoles.length} roles
              </span>
              {matchedProjects.length > 0 && (
                <button
                  type="button"
                  onClick={() => navigateToSection('projects')}
                  className="ribbon-pill ribbon-pill--sm"
                >
                  Jump to projects
                </button>
              )}
              <button
                type="button"
                onClick={() => setActiveStackFilter(null)}
                className="ribbon-pill ribbon-pill--sm"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>
          )}
        </div>

        {/* Interactive 3D 4-Layer Stack Stage */}
        <Stack3DLayerStage activeLayer={activeLayer} onSelectLayer={setActiveLayer} />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {resumeData.skillGroups.map((group, idx) => {
            const isLayerFocused = activeLayer === idx;
            return (
              <div
                key={group.domain}
                onMouseEnter={() => setActiveLayer(idx)}
                className={`ribbon-card p-6 transition-colors ${
                  isLayerFocused ? 'border-[var(--color-accent-border)]' : ''
                }`}
              >
                <h3 className="text-lg text-[var(--color-ink)]">{group.domain}</h3>
                <p className="mt-1.5 text-sm text-[var(--color-muted)]">{group.summary}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.tools.map((tool) => {
                    const isActive = activeStackFilter?.toLowerCase() === tool.toLowerCase();
                    return (
                      <button
                        key={tool}
                        type="button"
                        onClick={() => {
                          setActiveLayer(idx);
                          toggleStackFilter(tool);
                        }}
                        aria-pressed={isActive}
                        className={`min-h-[34px] rounded-full border px-3 text-xs font-medium transition-colors ${
                          isActive
                            ? 'border-[var(--color-accent-border)] bg-[var(--color-accent-wash)] text-[var(--color-accent)]'
                            : 'border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink-2)] hover:border-[var(--color-rule-2)] hover:text-[var(--color-ink)]'
                        }`}
                      >
                        {tool}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
