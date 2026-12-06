import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Check, Copy, Radio } from 'lucide-react';
import { resumeData } from '../../data/resumeData.ts';
import { TELEMETRY_NODES, useObservability } from '../../context/ObservabilityContext';

export const HeroSection: React.FC = () => {
  const { selectedNode, triggerNodeBurst, copyEmail } = useObservability();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await copyEmail();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="hero"
      className="relative z-[var(--z-base)] flex min-h-[calc(100dvh-64px)] items-center py-12 sm:py-16 pointer-events-none"
    >
      <div className="mx-auto grid w-full max-w-[var(--container)] grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto lg:col-span-7"
        >
          <h1 className="max-w-[18ch] text-[length:var(--text-display)] leading-[1.06] text-[var(--color-ink)]">
            Backend systems and LLM infrastructure.
          </h1>

          <p className="mt-4 max-w-[54ch] text-lg leading-relaxed text-[var(--color-ink-2)]">
            {resumeData.personal.tagline}
          </p>

          <p className="mt-3 font-mono text-xs text-[var(--color-muted)]">
            {resumeData.personal.location} / {resumeData.personal.status}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-5 text-sm font-semibold text-[var(--color-accent-ink)] no-underline transition-colors hover:bg-[var(--color-accent-deep)]"
            >
              Inspect systems
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-surface-elevated)] px-4 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)]"
            >
              {copied ? (
                <Check className="h-4 w-4 text-[var(--color-healthy)]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4 text-[var(--color-muted)]" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied email' : 'Copy email'}</span>
            </button>
          </div>

          {/* Interactive Telemetry Micro-HUD tied to 3D Mesh Nodes */}
          <div className="deck-surface mt-8 max-w-xl rounded-[var(--radius-md)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-rule)] pb-2.5">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--color-ink-2)]">
                <Activity className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                <span>Live Telemetry Mesh</span>
              </div>
              <span className="font-mono text-xs text-[var(--color-healthy)]">
                status: {selectedNode.status}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3 font-mono text-xs sm:grid-cols-4">
              <div>
                <div className="text-[11px] text-[var(--color-muted)]">source</div>
                <div className="mt-0.5 truncate text-[var(--color-ink)]">{selectedNode.label}</div>
              </div>
              <div>
                <div className="text-[11px] text-[var(--color-muted)]">span_id</div>
                <div className="mt-0.5 text-[var(--color-accent)]">{selectedNode.spanId}</div>
              </div>
              <div>
                <div className="text-[11px] text-[var(--color-muted)]">latency</div>
                <div className="mt-0.5 tabular-nums text-[var(--color-ink)]">{selectedNode.latencyMs} ms</div>
              </div>
              <div>
                <div className="text-[11px] text-[var(--color-muted)]">protocol</div>
                <div className="mt-0.5 text-[var(--color-ink-2)]">{selectedNode.protocol}</div>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[var(--color-rule)] pt-3">
              <span className="mr-1 inline-flex items-center gap-1 text-xs text-[var(--color-muted)]">
                <Radio className="h-3 w-3 text-[var(--color-accent)]" aria-hidden="true" />
                <span>Trigger burst:</span>
              </span>
              {TELEMETRY_NODES.map((node) => {
                const isSelected = selectedNode.id === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => triggerNodeBurst(node.id)}
                    aria-pressed={isSelected}
                    className={`min-h-[30px] rounded-[4px] border px-2 font-mono text-xs transition-colors ${
                      isSelected
                        ? 'border-[var(--color-accent-border)] bg-[var(--color-accent-wash)] text-[var(--color-accent)]'
                        : 'border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-muted)] hover:border-[var(--color-rule-2)] hover:text-[var(--color-ink)]'
                    }`}
                  >
                    {node.label}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right columns left visually open so the 3D Telemetry Mesh stays unobstructed */}
        <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
      </div>
    </section>
  );
};
