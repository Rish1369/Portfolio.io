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
        className="absolute inset-y-0 right-0 flex w-full max-w-2xl flex-col overflow-y-auto border-l border-[var(--color-rule)] bg-[var(--color-surface-solid)] p-6 sm:p-8"
      >
        <div className="flex items-center justify-between border-b border-[var(--color-rule)] pb-4">
          <span className="font-mono text-xs text-[var(--color-accent)]">
            {project.id} / {project.year}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => setSelectedProjectId(null)}
            className="ribbon-pill ribbon-pill--sm"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <div className="mt-6 space-y-7">
          <div>
            <p className="text-xs text-[var(--color-muted)]">
              {project.category}, {project.badge}
            </p>
            <h2 className="mt-2 text-3xl text-[var(--color-ink)]">{project.title}</h2>
            <p className="mt-1.5 text-base text-[var(--color-muted)]">{project.subtitle}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 border-y border-[var(--color-rule)] py-5 sm:grid-cols-3">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <div className="ribbon-figure text-2xl text-[var(--color-ink)]">{m.value}</div>
                <div className="mt-0.5 text-xs text-[var(--color-muted)]">{m.label}</div>
              </div>
            ))}
          </div>

          {project.simulationType === 'nimbus-rbac' && <NimbusRbacSim />}
          {project.simulationType === 'controlm-dag' && <ControlMDagSim />}
          {project.simulationType === 'revrecover-webhook' && <RevRecoverWebhookSim />}

          <div>
            <h3 className="text-xl text-[var(--color-ink)]">Pipeline stages</h3>
            <dl className="mt-3 divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)]">
              {Object.entries(project.architecture).map(([stage, detail]) => (
                <div key={stage} className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-xs font-medium capitalize text-[var(--color-accent)] sm:col-span-3">
                    {stage}
                  </dt>
                  <dd className="text-sm text-[var(--color-muted)] sm:col-span-9">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="text-xl text-[var(--color-ink)]">Verification notes</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--color-muted)]">
              {project.keyHighlights.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl text-[var(--color-ink)]">Stack</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((tool) => (
                <button
                  key={tool}
                  type="button"
                  onClick={() => {
                    toggleStackFilter(tool);
                    setSelectedProjectId(null);
                  }}
                  className="rounded-full border border-[var(--color-rule)] bg-[var(--color-paper-2)] px-3 py-1 text-xs font-medium text-[var(--color-ink-2)] hover:border-[var(--color-accent-border)] hover:text-[var(--color-accent)]"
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
              className="ribbon-pill ribbon-pill--primary"
            >
              <span>View source on GitHub</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setSelectedProjectId(null)}
              className="ribbon-pill"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
