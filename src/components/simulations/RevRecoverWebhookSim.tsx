import React, { useEffect, useRef, useState } from 'react';
import { Check, Zap } from 'lucide-react';
import { useObservability } from '../../context/ObservabilityContext';

const PIPELINE_STEPS = [
  { id: 'hmac', label: 'HMAC Verified (2 ms)', detail: 'X-Razorpay-Signature matched' },
  { id: 'idempotency', label: 'Idempotency Check (0 duplicates)', detail: 'Key evt_pay_94a1 locked in Redis' },
  { id: 'hash', label: 'SHA-256 Hash Appended', detail: 'prev: 9c4e.. -> curr: 4b81f2a9..' }
];

export const RevRecoverWebhookSim: React.FC = () => {
  const { markInspected } = useObservability();
  const [activeStep, setActiveStep] = useState<number>(-1);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  const fireWebhook = () => {
    clearTimers();
    markInspected('sim-revrecover');
    setActiveStep(0);

    timersRef.current.push(
      window.setTimeout(() => setActiveStep(1), 420),
      window.setTimeout(() => setActiveStep(2), 860)
    );
  };

  return (
    <div className="ribbon-card p-5">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-sm font-medium text-[var(--color-ink)]">Payment failure webhook</div>
          <div className="text-xs text-[var(--color-muted)]">3-step signature, idempotency, and hash-chain verification</div>
        </div>
        <button type="button" onClick={fireWebhook} className="ribbon-pill ribbon-pill--sm">
          <Zap className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
          <span>Fire Payment Failure</span>
        </button>
      </div>

      <ol className="ribbon-well grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-3">
        {PIPELINE_STEPS.map((step, index) => {
          const passed = activeStep >= index;
          return (
            <li
              key={step.id}
              className={`rounded-[var(--radius-sm)] border p-2.5 transition-colors ${
                passed
                  ? 'border-[var(--color-healthy-border)] bg-[var(--color-healthy-wash)]'
                  : 'border-[var(--color-rule)] bg-[var(--color-paper-2)]'
              }`}
            >
              <div className="flex items-center gap-1.5 font-mono text-xs font-medium">
                <Check
                  className={`h-3.5 w-3.5 shrink-0 ${
                    passed ? 'text-[var(--color-healthy)]' : 'text-[var(--color-rule-2)]'
                  }`}
                  aria-hidden="true"
                />
                <span className={passed ? 'text-[var(--color-healthy)]' : 'text-[var(--color-muted)]'}>
                  {step.label}
                </span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-[var(--color-muted)]">{step.detail}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
