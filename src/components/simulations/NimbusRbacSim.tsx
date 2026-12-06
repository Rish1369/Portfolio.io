import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck } from 'lucide-react';
import { useObservability } from '../../context/ObservabilityContext';

type AccessRole = 'admin' | 'restricted';

export const NimbusRbacSim: React.FC = () => {
  const { markInspected } = useObservability();
  const [role, setRole] = useState<AccessRole>('admin');

  const handleToggle = (nextRole: AccessRole) => {
    setRole(nextRole);
    markInspected('sim-nimbus');
  };

  const isRestricted = role === 'restricted';

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-medium text-[var(--color-ink-2)]">
          {isRestricted ? (
            <ShieldCheck className="h-4 w-4 text-[var(--color-warning)]" aria-hidden="true" />
          ) : (
            <ShieldAlert className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
          )}
          <span>RBAC Masking Toggle</span>
        </div>

        <div className="inline-flex rounded-[var(--radius-sm)] border border-[var(--color-rule)] bg-[var(--color-paper)] p-0.5" role="group" aria-label="RBAC viewer role">
          <button
            type="button"
            onClick={() => handleToggle('admin')}
            aria-pressed={role === 'admin'}
            className={`min-h-[32px] rounded-[4px] px-2.5 font-mono text-xs transition-colors ${
              role === 'admin'
                ? 'bg-[var(--color-accent-wash)] text-[var(--color-accent)]'
                : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
            }`}
          >
            Role: Admin
          </button>
          <button
            type="button"
            onClick={() => handleToggle('restricted')}
            aria-pressed={role === 'restricted'}
            className={`min-h-[32px] rounded-[4px] px-2.5 font-mono text-xs transition-colors ${
              role === 'restricted'
                ? 'bg-[var(--color-warning-wash)] text-[var(--color-warning)]'
                : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
            }`}
          >
            Role: Restricted
          </button>
        </div>
      </div>

      <pre className="overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--color-rule)] bg-[var(--color-paper)] p-3 font-mono text-xs leading-relaxed text-[var(--color-ink-2)]">
        <code>
          {`{\n  "provider": "aws.bedrock",\n  "trace_id": "tr_98c40f21",\n  "api_key": `}
          <span
            className={
              isRestricted
                ? 'rounded bg-[var(--color-warning-wash)] px-1 text-[var(--color-warning)]'
                : 'text-[var(--color-accent)]'
            }
          >
            {isRestricted ? '"[REDACTED]"' : '"sk-br-9a7f31e8c402"'}
          </span>
          {`,\n  "prompt_user": `}
          <span
            className={
              isRestricted
                ? 'rounded bg-[var(--color-warning-wash)] px-1 text-[var(--color-warning)]'
                : 'text-[var(--color-ink)]'
            }
          >
            {isRestricted ? '"[REDACTED]"' : '"analyst@bank.example"'}
          </span>
          {`,\n  "prompt_excerpt": `}
          <span
            className={
              isRestricted
                ? 'rounded bg-[var(--color-warning-wash)] px-1 text-[var(--color-warning)]'
                : 'text-[var(--color-ink)]'
            }
          >
            {isRestricted
              ? '"Summarize ledger for acct [REDACTED]"'
              : '"Summarize ledger for acct 4401-8892"'}
          </span>
          {`,\n  "clickhouse_partition": "2026-10",\n  "mask_policy": `}
          <span className={isRestricted ? 'text-[var(--color-warning)]' : 'text-[var(--color-healthy)]'}>
            {isRestricted ? '"pii_strict_v2"' : '"unmasked_audit"'}
          </span>
          {`\n}`}
        </code>
      </pre>
    </div>
  );
};
