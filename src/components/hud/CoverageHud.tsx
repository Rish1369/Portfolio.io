import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Box, Check, CheckCircle2, ChevronDown, ChevronUp, Copy } from 'lucide-react';
import { INSPECTION_MILESTONES, useObservability } from '../../context/ObservabilityContext';

export const CoverageHud: React.FC = () => {
  const {
    inspectedSystems,
    wireframeMode,
    wireframeUnlocked,
    toggleWireframe,
    copyEmail,
    toastMessage
  } = useObservability();
  const [expanded, setExpanded] = useState(false);

  const count = inspectedSystems.size;
  const total = INSPECTION_MILESTONES.length;

  return (
    <>
      {/* Status Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-20 right-4 z-[var(--z-toast)] flex max-w-sm items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-healthy-border)] bg-[var(--color-surface-solid)] px-3.5 py-2.5 font-mono text-xs text-[var(--color-healthy)] shadow-lg sm:right-6"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-right System Coverage HUD */}
      <aside
        aria-label="System coverage telemetry"
        className="fixed right-4 bottom-4 z-[var(--z-hud)] w-auto max-w-[calc(100vw-2rem)] sm:right-6 sm:bottom-6"
      >
        <div className="deck-surface-elevated rounded-[var(--radius-md)] shadow-lg">
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.18 }}
                className="overflow-hidden border-b border-[var(--color-rule)]"
              >
                <div className="p-3">
                  <div className="mb-2 font-mono text-[11px] text-[var(--color-muted)]">
                    Inspection checklist
                  </div>
                  <ul className="space-y-1.5 font-mono text-xs">
                    {INSPECTION_MILESTONES.map((item) => {
                      const done = inspectedSystems.has(item.id);
                      return (
                        <li key={item.id} className="flex items-center gap-2">
                          <Check
                            className={`h-3.5 w-3.5 shrink-0 ${
                              done ? 'text-[var(--color-healthy)]' : 'text-[var(--color-rule-2)]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className={done ? 'text-[var(--color-ink)]' : 'text-[var(--color-muted)]'}>
                            {item.label}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-wrap items-center gap-2.5 px-3 py-2">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="flex items-center gap-2 font-mono text-xs text-[var(--color-ink-2)] hover:text-[var(--color-ink)]"
            >
              <span>
                Systems inspected: <strong className="text-[var(--color-ink)]">{count} / {total}</strong>
              </span>
              <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                {INSPECTION_MILESTONES.map((m) => (
                  <span
                    key={m.id}
                    className={`inline-block h-2.5 w-2 rounded-[2px] ${
                      inspectedSystems.has(m.id)
                        ? count === total
                          ? 'bg-[var(--color-healthy)]'
                          : 'bg-[var(--color-accent)]'
                        : 'bg-[var(--color-rule-2)]'
                    }`}
                  />
                ))}
              </span>
              {expanded ? (
                <ChevronDown className="h-3.5 w-3.5 text-[var(--color-muted)]" aria-hidden="true" />
              ) : (
                <ChevronUp className="h-3.5 w-3.5 text-[var(--color-muted)]" aria-hidden="true" />
              )}
            </button>

            {wireframeUnlocked && (
              <div className="flex items-center gap-1.5 border-l border-[var(--color-rule)] pl-2.5">
                <button
                  type="button"
                  onClick={toggleWireframe}
                  aria-pressed={wireframeMode}
                  className={`inline-flex min-h-[28px] items-center gap-1 rounded-[4px] border px-2 font-mono text-[11px] transition-colors ${
                    wireframeMode
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent-wash)] text-[var(--color-accent)]'
                      : 'border-[var(--color-rule-2)] bg-[var(--color-paper)] text-[var(--color-ink-2)] hover:border-[var(--color-accent)]'
                  }`}
                >
                  <Box className="h-3 w-3" aria-hidden="true" />
                  <span>Wireframe</span>
                </button>
                <button
                  type="button"
                  onClick={() => void copyEmail()}
                  className="inline-flex min-h-[28px] items-center gap-1 rounded-[4px] border border-[var(--color-healthy-border)] bg-[var(--color-healthy-wash)] px-2 font-mono text-[11px] text-[var(--color-healthy)]"
                >
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  <span>Email</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};
