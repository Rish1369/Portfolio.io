import React, { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { projectsData } from '../../data/projectsData.ts';
import { useObservability } from '../../context/ObservabilityContext';
import { NimbusRbacSim } from '../simulations/NimbusRbacSim';
import { ControlMDagSim } from '../simulations/ControlMDagSim';
import { RevRecoverWebhookSim } from '../simulations/RevRecoverWebhookSim';

export const ProjectDrawer: React.FC = () => {
  const { selectedProjectId, setSelectedProjectId, toggleStackFilter } = useObservability();
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const project = projectsData.find((p) => p.id === selectedProjectId) ?? null;

  useEffect(() => {
    if (!project) return;
    if (drawerRef.current) drawerRef.current.scrollTop = 0;
    closeBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProjectId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, setSelectedProjectId]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[var(--z-modal)]"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} architecture specification`}
    >
      <div
        className="absolute inset-0 bg-[var(--color-overlay)]"
        onClick={() => setSelectedProjectId(null)}
      />

      <div
        ref={drawerRef}
        className="absolute inset-y-0 right-0 flex w-full max-w-2xl flex-col overflow-y-auto border-l border-[var(--color-rule-2)] bg-[var(--color-surface-solid)] p-6 sm:p-8"
      >
        <div className="flex items-center justify-between border-b border-[var(--color-rule)] pb-4">
          <div className="font-mono text-xs text-[var(--color-accent)]">
            spec://{project.id}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => setSelectedProjectId(null)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <div className="flex flex-wrap gap-2 font-mono text-xs text-[var(--color-muted)]">
              <span>{project.category}</span>
              <span aria-hidden="true">/</span>
              <span>{project.badge}</span>
              <span aria-hidden="true">/</span>
              <span>{project.year}</span>
            </div>
            <h2 className="mt-2 text-2xl font-semibold text-[var(--color-ink)]">{project.title}</h2>
            <p className="mt-1 text-sm text-[var(--color-ink-2)]">{project.subtitle}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 border-y border-[var(--color-rule)] py-4 sm:grid-cols-3">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <div className="font-mono text-base font-medium tabular-nums text-[var(--color-ink)]">
                  {m.value}
                </div>
                <div className="text-xs text-[var(--color-muted)]">{m.label}</div>
              </div>
            ))}
          </div>

          {project.simulationType === 'nimbus-rbac' && <NimbusRbacSim />}
          {project.simulationType === 'controlm-dag' && <ControlMDagSim />}
          {project.simulationType === 'revrecover-webhook' && <RevRecoverWebhookSim />}

          <div>
            <h3 className="text-base font-semibold text-[var(--color-ink)]">Pipeline stages</h3>
            <dl className="mt-3 divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)]">
              {Object.entries(project.architecture).map(([stage, detail]) => (
                <div key={stage} className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:gap-4">
                  <dt className="font-mono text-xs capitalize text-[var(--color-accent)] sm:col-span-3">
                    {stage}
                  </dt>
                  <dd className="text-sm text-[var(--color-ink-2)] sm:col-span-9">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="text-base font-semibold text-[var(--color-ink)]">Verification notes</h3>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-[var(--color-ink-2)]">
              {project.keyHighlights.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold text-[var(--color-ink)]">Stack</h3>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {project.tech.map((tool) => (
                <button
                  key={tool}
                  type="button"
                  onClick={() => {
                    toggleStackFilter(tool);
                    setSelectedProjectId(null);
                  }}
                  className="rounded-[4px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-2 py-1 font-mono text-xs text-[var(--color-ink-2)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  {tool}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[var(--color-rule)] pt-5">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-4 text-sm font-semibold text-[var(--color-accent-ink)] no-underline hover:bg-[var(--color-accent-deep)]"
            >
              <span>View source on GitHub</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setSelectedProjectId(null)}
              className="inline-flex min-h-[42px] items-center rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-4 text-sm font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)]"
            >
              Close specification
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
