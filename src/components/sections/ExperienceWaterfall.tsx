import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { resumeData } from '../../data/resumeData.ts';
import { useObservability } from '../../context/ObservabilityContext';

export const ExperienceWaterfall: React.FC = () => {
  const { activeStackFilter, toggleStackFilter, markInspected } = useObservability();
  const [expandedId, setExpandedId] = useState<string | null>('solytics');

  const handleSelectSpan = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
    markInspected('trace-waterfall');
  };

  return (
    <section id="experience" className="relative z-[var(--z-base)] border-t border-[var(--color-rule)] py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[var(--container)] px-5 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <h2 className="text-[length:var(--text-section)] leading-tight text-[var(--color-ink)]">
              OpenTelemetry trace waterfall
            </h2>
            <p className="mt-2 max-w-[60ch] text-base text-[var(--color-muted)]">
              Engineering roles mapped as timeline spans. Select any span bar to inspect child execution logs and stack.
            </p>
          </div>
          <div className="font-mono text-xs text-[var(--color-muted)]">
            timeline: 2024.01 to 2026.12
          </div>
        </div>

        <div className="deck-surface rounded-[var(--radius-lg)] overflow-hidden">
          {/* Waterfall ruler header */}
          <div className="grid grid-cols-12 border-b border-[var(--color-rule)] bg-[var(--color-paper-2)] px-4 py-2.5 font-mono text-xs text-[var(--color-muted)]">
            <div className="col-span-12 sm:col-span-4">Service / Role</div>
            <div className="hidden justify-between sm:col-span-8 sm:flex">
              <span>2024</span>
              <span>2025</span>
              <span>Mid 2026</span>
              <span>Present</span>
            </div>
          </div>

          <div className="divide-y divide-[var(--color-rule)]">
            {resumeData.experience.map((exp) => {
              const isExpanded = expandedId === exp.id;
              const matchesFilter =
                !activeStackFilter ||
                exp.techStack.some((t) => t.toLowerCase() === activeStackFilter.toLowerCase());

              return (
                <div
                  key={exp.id}
                  className={`transition-opacity ${matchesFilter ? 'opacity-100' : 'opacity-35'}`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectSpan(exp.id)}
                    aria-expanded={isExpanded}
                    className="grid w-full grid-cols-12 items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-[var(--color-surface-hover)]"
                  >
                    <div className="col-span-12 flex items-start gap-2.5 sm:col-span-4">
                      {isExpanded ? (
                        <ChevronDown className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                      ) : (
                        <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-muted)]" aria-hidden="true" />
                      )}
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-[var(--color-ink)]">
                          {exp.company}
                        </div>
                        <div className="truncate text-xs text-[var(--color-ink-2)]">{exp.role}</div>
                        <div className="mt-0.5 font-mono text-[11px] text-[var(--color-muted)]">
                          {exp.serviceName} ({exp.spanId})
                        </div>
                      </div>
                    </div>

                    <div className="col-span-12 sm:col-span-8">
                      <div className="relative h-8 w-full rounded-[var(--radius-sm)] border border-[var(--color-rule)] bg-[var(--color-paper)]">
                        <div
                          className={`absolute top-1 bottom-1 flex items-center justify-between rounded-[4px] border px-2 font-mono text-[11px] transition-colors ${
                            isExpanded
                              ? 'border-[var(--color-accent)] bg-[var(--color-accent-wash)] text-[var(--color-accent)]'
                              : 'border-[var(--color-rule-2)] bg-[var(--color-surface-solid)] text-[var(--color-ink-2)]'
                          }`}
                          style={{
                            left: `${exp.startOffsetPct}%`,
                            width: `${exp.durationPct}%`
                          }}
                        >
                          <span className="truncate">{exp.durationLabel}</span>
                          <span className="hidden truncate text-[10px] opacity-80 lg:inline">
                            {exp.period}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden border-t border-[var(--color-rule)] bg-[var(--color-paper-2)]"
                      >
                        <div className="px-4 py-5 sm:pl-11">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-muted)]">
                            <span className="text-sm text-[var(--color-ink)]">{exp.description}</span>
                            <span className="font-mono">
                              {exp.period} ({exp.location})
                            </span>
                          </div>

                          <div className="mt-4 space-y-2.5 border-l border-[var(--color-rule-2)] pl-4">
                            {exp.highlights.map((item, idx) => (
                              <div key={idx} className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-3">
                                <span className="font-mono text-xs text-[var(--color-accent)] sm:col-span-2">
                                  span.{idx + 1}
                                </span>
                                <p className="text-sm leading-relaxed text-[var(--color-ink-2)] sm:col-span-10">
                                  {item}
                                </p>
                              </div>
                            ))}
                          </div>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {exp.techStack.map((tool) => {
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
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
