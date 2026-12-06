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
    <div className="rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-[var(--color-ink-2)]">
          Control-M 4-Node DAG Validator
        </span>
        <button
          type="button"
          onClick={runValidator}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 font-mono text-xs text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{phase === 'idle' ? 'Validate' : 'Re-run validator'}</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {DAG_NODES.map((node) => {
          const isAmber = phase === 'conflict' && node.conflictNode;
          const isEmerald = phase === 'resolved';

          return (
            <div
              key={node.id}
              className={`rounded-[var(--radius-sm)] border p-2.5 font-mono text-xs transition-colors ${
                isAmber
                  ? 'border-[var(--color-warning)] bg-[var(--color-warning-wash)] text-[var(--color-warning)]'
                  : isEmerald
                    ? 'border-[var(--color-healthy-border)] bg-[var(--color-healthy-wash)] text-[var(--color-healthy)]'
                    : 'border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink-2)]'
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
            Pool cap QR_DB = 10 slots. Click Validate to check batch graph.
          </span>
        )}
        {phase === 'conflict' && (
          <>
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[var(--color-warning)]" aria-hidden="true" />
            <span className="text-[var(--color-warning)]">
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
