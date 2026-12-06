import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Play } from 'lucide-react';
import { useObservability } from '../../context/ObservabilityContext';

type ValidatorState = 'idle' | 'conflict' | 'resolved';

const DAG_NODES = [
  { id: 'INGEST_EOD', qr: 'QR_IO: 2', conflictNode: false },
  { id: 'CALC_RISK', qr: 'QR_DB: 6', conflictNode: false },
  { id: 'SETTLE_TX', qr: 'QR_DB: 6', conflictNode: true },
  { id: 'ARCHIVE_LOG', qr: 'QR_IO: 1', conflictNode: false }
];

export const ControlMDagSim: React.FC = () => {
  const { markInspected } = useObservability();
  const [phase, setPhase] = useState<ValidatorState>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const runValidator = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    markInspected('sim-controlm');
    setPhase('conflict');
    timerRef.current = window.setTimeout(() => {
      setPhase('resolved');
      timerRef.current = null;
    }, 1100);
  };

  return (
    <div className="ribbon-card p-5">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-sm font-medium text-[var(--color-ink)]">Control-M rule validator</div>
          <div className="text-xs text-[var(--color-muted)]">4-node dependency graph (pool cap QR_DB = 10)</div>
        </div>
        <button type="button" onClick={runValidator} className="ribbon-pill ribbon-pill--sm">
          <Play className="h-3 w-3 fill-current text-[var(--color-accent)]" aria-hidden="true" />
          <span>{phase === 'idle' ? 'Validate' : 'Re-run validator'}</span>
        </button>
      </div>

      <div className="ribbon-well grid grid-cols-2 gap-2.5 p-3 sm:grid-cols-4">
        {DAG_NODES.map((node) => {
          const isAmber = phase === 'conflict' && node.conflictNode;
          const isEmerald = phase === 'resolved';

          return (
            <div
              key={node.id}
              className={`rounded-[var(--radius-sm)] border p-2.5 font-mono text-xs transition-colors ${
                isAmber
                  ? 'border-[var(--color-accent)] bg-[var(--color-accent-wash)] text-[var(--color-accent)]'
                  : isEmerald
                    ? 'border-[var(--color-healthy-border)] bg-[var(--color-healthy-wash)] text-[var(--color-healthy)]'
                    : 'border-[var(--color-rule)] bg-[var(--color-paper-2)] text-[var(--color-ink-2)]'
              }`}
            >
              <div className="truncate font-medium">{node.id}</div>
              <div className="mt-1 text-[11px] opacity-85">
                {isEmerald && node.conflictNode ? 'QR_DB: 4 (staggered)' : node.qr}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex min-h-[24px] items-center gap-2 font-mono text-xs">
        {phase === 'idle' && (
          <span className="text-[var(--color-muted)]">
            Run validator to check Quantitative Resource conflicts before deployment.
          </span>
        )}
        {phase === 'conflict' && (
          <>
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
            <span className="text-[var(--color-accent)]">
              QR_DB conflict detected (12/10 slots on SETTLE_TX). Re-scheduling window...
            </span>
          </>
        )}
        {phase === 'resolved' && (
          <>
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--color-healthy)]" aria-hidden="true" />
            <span className="text-[var(--color-healthy)]">
              25/25 rules passed. QR_DB peak 10/10. Ready for deployment.
            </span>
          </>
        )}
      </div>
    </div>
  );
};
