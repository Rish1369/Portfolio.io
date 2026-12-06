import React, { useState } from 'react';
import { useObservability } from '../../context/ObservabilityContext';

export const NimbusRbacSim: React.FC = () => {
  const { markInspected } = useObservability();
  const [restricted, setRestricted] = useState(false);

  const toggleRole = () => {
    setRestricted((prev) => !prev);
    markInspected('sim-nimbus');
  };

  return (
    <div className="ribbon-card p-5">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-sm font-medium text-[var(--color-ink)]">RBAC prompt masking</div>
          <div className="text-xs text-[var(--color-muted)]">
            {restricted ? 'Role: Restricted (PII and API keys scrubbed)' : 'Role: Admin (unmasked audit stream)'}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs text-[var(--color-muted)]">
            {restricted ? 'Restricted' : 'Admin'}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={restricted}
            aria-label="Toggle restricted RBAC prompt masking"
            onClick={toggleRole}
            className="ribbon-switch"
          >
            <span className="ribbon-switch__knob" aria-hidden="true" />
          </button>
        </div>
      </div>

      <pre className="ribbon-well overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[var(--color-ink-2)]">
        <code>
          {`{\n  "provider": "aws.bedrock",\n  "trace_id": "tr_98c40f21",\n  "api_key": `}
          <span
            className={
              restricted
                ? 'rounded bg-[var(--color-accent-wash)] px-1 text-[var(--color-accent)]'
                : 'text-[var(--color-ink)]'
            }
          >
            {restricted ? '"[REDACTED]"' : '"sk-br-9a7f31e8c402"'}
          </span>
          {`,\n  "prompt_user": `}
          <span
            className={
              restricted
                ? 'rounded bg-[var(--color-accent-wash)] px-1 text-[var(--color-accent)]'
                : 'text-[var(--color-ink)]'
            }
          >
            {restricted ? '"[REDACTED]"' : '"analyst@bank.example"'}
          </span>
          {`,\n  "prompt_excerpt": `}
          <span
            className={
              restricted
                ? 'rounded bg-[var(--color-accent-wash)] px-1 text-[var(--color-accent)]'
                : 'text-[var(--color-ink)]'
            }
          >
            {restricted
              ? '"Summarize ledger for acct [REDACTED]"'
              : '"Summarize ledger for acct 4401-8892"'}
          </span>
          {`,\n  "mask_policy": `}
          <span className={restricted ? 'text-[var(--color-accent)]' : 'text-[var(--color-healthy)]'}>
            {restricted ? '"pii_strict_v2"' : '"unmasked_audit"'}
          </span>
          {`\n}`}
        </code>
      </pre>
    </div>
  );
};
