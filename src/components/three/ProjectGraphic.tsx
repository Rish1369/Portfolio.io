import React from 'react';

export const ProjectGraphic: React.FC<{ projectId: string }> = ({ projectId }) => {
  switch (projectId) {
    case 'nimbus-uno':
      return (
        <div className="ribbon-well mt-4 overflow-hidden px-3 py-2.5">
          <svg viewBox="0 0 420 96" className="h-28 w-full sm:h-32" aria-hidden="true">
            {[20, 48, 76].map((y, idx) => (
              <g key={y}>
                <path
                  d={`M 68 ${y} C 120 ${y}, 125 48, 168 48`}
                  fill="none"
                  stroke="var(--color-rule-2)"
                  strokeWidth="1.2"
                />
                <circle r="2.5" fill="var(--color-accent)">
                  <animateMotion
                    dur={`${1.9 + idx * 0.3}s`}
                    repeatCount="indefinite"
                    path={`M 68 ${y} C 120 ${y}, 125 48, 168 48`}
                  />
                </circle>
              </g>
            ))}
            <g fontFamily="var(--font-mono)" fontSize="9.5" fill="var(--color-muted)">
              <text x="10" y="23">Bedrock</text>
              <text x="10" y="51">Foundry</text>
              <text x="10" y="79">LangSmith</text>
            </g>
            <rect x="168" y="24" width="98" height="48" rx="8" fill="var(--color-paper-2)" stroke="var(--color-accent)" strokeOpacity="0.55" />
            <text x="217" y="45" textAnchor="middle" fill="var(--color-ink)" fontSize="10" fontFamily="var(--font-display)">OTel + RBAC</text>
            <text x="217" y="60" textAnchor="middle" fill="var(--color-accent)" fontSize="9" fontFamily="var(--font-mono)">[PII Masked]</text>

            <path d="M 266 48 L 312 48" stroke="var(--color-rule-2)" strokeWidth="1.2" />
            <circle r="2.5" fill="var(--color-healthy)">
              <animateMotion dur="1.4s" repeatCount="indefinite" path="M 266 48 L 312 48" />
            </circle>

            {/* ClickHouse columnar bars */}
            <g transform="translate(314, 20)">
              <rect width="94" height="56" rx="8" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" />
              {[14, 30, 46, 62, 78].map((bx, i) => (
                <rect
                  key={bx}
                  x={bx - 4}
                  y={36 - (i % 3) * 8}
                  width="8"
                  height={12 + (i % 3) * 8}
                  rx="2"
                  fill={i % 2 === 0 ? 'var(--color-accent)' : 'var(--color-healthy)'}
                  opacity="0.8"
                />
              ))}
              <text x="47" y="15" textAnchor="middle" fill="var(--color-muted)" fontSize="8.5" fontFamily="var(--font-mono)">ClickHouse</text>
            </g>
          </svg>
        </div>
      );

    case 'control-m-engine':
      return (
        <div className="ribbon-well mt-4 overflow-hidden px-3 py-2.5">
          <svg viewBox="0 0 420 96" className="h-28 w-full sm:h-32" aria-hidden="true">
            <path d="M 86 48 L 148 24 M 86 48 L 148 72 M 234 24 L 296 48 M 234 72 L 296 48" stroke="var(--color-rule-2)" strokeWidth="1.3" fill="none" />
            <circle r="2.5" fill="var(--color-healthy)">
              <animateMotion dur="2s" repeatCount="indefinite" path="M 86 48 L 148 24 L 296 48" />
            </circle>
            <g fontFamily="var(--font-mono)" fontSize="9.5">
              <rect x="12" y="32" width="74" height="32" rx="6" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" />
              <text x="49" y="51" textAnchor="middle" fill="var(--color-ink)">INGEST_XML</text>

              <rect x="148" y="10" width="86" height="28" rx="6" fill="var(--color-paper-2)" stroke="var(--color-accent)" strokeOpacity="0.6" />
              <text x="191" y="27" textAnchor="middle" fill="var(--color-accent)">QR_POOL &lt;= 10</text>

              <rect x="148" y="58" width="86" height="28" rx="6" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" />
              <text x="191" y="75" textAnchor="middle" fill="var(--color-ink-2)">25+ DAG Rules</text>

              <rect x="296" y="28" width="110" height="40" rx="8" fill="var(--color-paper-2)" stroke="var(--color-healthy)" strokeOpacity="0.6" />
              <text x="351" y="45" textAnchor="middle" fill="var(--color-healthy)">PASS · DEPLOY</text>
              <text x="351" y="59" textAnchor="middle" fill="var(--color-muted)" fontSize="8.5">-20% SQL Logs</text>
            </g>
          </svg>
        </div>
      );

    case 'revrecover-ai':
      return (
        <div className="ribbon-well mt-4 overflow-hidden px-3 py-2.5">
          <svg viewBox="0 0 420 96" className="h-28 w-full sm:h-32" aria-hidden="true">
            <path d="M 96 48 L 142 48 M 242 48 L 286 48" stroke="var(--color-rule-2)" strokeWidth="1.3" />
            <circle r="2.8" fill="var(--color-accent)">
              <animateMotion dur="1.7s" repeatCount="indefinite" path="M 96 48 L 286 48" />
            </circle>

            <g fontFamily="var(--font-mono)" fontSize="9.5">
              <rect x="12" y="28" width="84" height="40" rx="7" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" />
              <text x="54" y="45" textAnchor="middle" fill="var(--color-ink)">HMAC-256</text>
              <text x="54" y="58" textAnchor="middle" fill="var(--color-healthy)" fontSize="8.5">&lt; 12 ms</text>

              <rect x="142" y="28" width="100" height="40" rx="7" fill="var(--color-paper-2)" stroke="var(--color-accent)" strokeOpacity="0.55" />
              <text x="192" y="45" textAnchor="middle" fill="var(--color-ink)">Idempotent Q</text>
              <text x="192" y="58" textAnchor="middle" fill="var(--color-accent)" fontSize="8.5">0 dupes</text>

              <rect x="286" y="24" width="120" height="48" rx="7" fill="var(--color-paper-2)" stroke="var(--color-healthy)" strokeOpacity="0.55" />
              <text x="346" y="43" textAnchor="middle" fill="var(--color-ink)">SHA-256 Ledger</text>
              <text x="346" y="58" textAnchor="middle" fill="var(--color-muted)" fontSize="8.5">9c4e.. ➔ 4b81..</text>
            </g>
          </svg>
        </div>
      );

    case 'codesense':
      return (
        <div className="ribbon-well mt-4 overflow-hidden px-3 py-2.5">
          <svg viewBox="0 0 420 96" className="h-28 w-full sm:h-32" aria-hidden="true">
            {/* AST Tree */}
            <path d="M 64 24 L 34 66 M 64 24 L 94 66 M 122 48 L 194 48 M 288 48 L 330 48" stroke="var(--color-rule-2)" strokeWidth="1.3" />
            <circle cx="64" cy="24" r="10" fill="var(--color-paper-2)" stroke="var(--color-accent)" />
            <circle cx="34" cy="66" r="9" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" />
            <circle cx="94" cy="66" r="9" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" />
            <text x="64" y="88" textAnchor="middle" fill="var(--color-muted)" fontSize="8.5" fontFamily="var(--font-mono)">AST Chunks</text>

            {/* Vector Lattice */}
            <rect x="194" y="24" width="94" height="48" rx="8" fill="var(--color-paper-2)" stroke="var(--color-accent)" strokeOpacity="0.55" />
            {[
              [214, 38], [234, 56], [252, 36], [268, 54], [224, 48], [258, 46]
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="2.8" fill={idx % 2 === 0 ? 'var(--color-accent)' : 'var(--color-healthy)'} />
            ))}
            <text x="241" y="86" textAnchor="middle" fill="var(--color-muted)" fontSize="8.5" fontFamily="var(--font-mono)">FAISS 384-d</text>

            <rect x="330" y="28" width="78" height="40" rx="7" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" />
            <text x="369" y="46" textAnchor="middle" fill="var(--color-ink)" fontSize="9.5" fontFamily="var(--font-mono)">src:L42</text>
            <text x="369" y="59" textAnchor="middle" fill="var(--color-healthy)" fontSize="8.5" fontFamily="var(--font-mono)">&lt; 250 ms</text>
          </svg>
        </div>
      );

    case 'sheield':
      return (
        <div className="ribbon-well mt-4 overflow-hidden px-3 py-2.5">
          <svg viewBox="0 0 420 96" className="h-28 w-full sm:h-32" aria-hidden="true">
            {/* Acoustic pulse rings */}
            <circle cx="64" cy="48" r="14" fill="none" stroke="var(--color-accent)" strokeOpacity="0.8" />
            <circle cx="64" cy="48" r="26" fill="none" stroke="var(--color-accent)" strokeOpacity="0.35" strokeDasharray="3 3" />
            <circle cx="64" cy="48" r="4" fill="var(--color-accent)" />

            <path d="M 104 48 L 166 48 M 258 48 L 314 48" stroke="var(--color-rule-2)" strokeWidth="1.3" />
            <circle r="2.5" fill="var(--color-accent)">
              <animateMotion dur="1.5s" repeatCount="indefinite" path="M 104 48 L 314 48" />
            </circle>

            <rect x="166" y="28" width="92" height="40" rx="7" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" />
            <text x="212" y="45" textAnchor="middle" fill="var(--color-ink)" fontSize="9.5" fontFamily="var(--font-mono)">Twilio SOS</text>
            <text x="212" y="58" textAnchor="middle" fill="var(--color-accent)" fontSize="8.5" fontFamily="var(--font-mono)">&lt; 3s Dispatch</text>

            <rect x="314" y="28" width="94" height="40" rx="7" fill="var(--color-paper-2)" stroke="var(--color-healthy)" strokeOpacity="0.55" />
            <text x="361" y="45" textAnchor="middle" fill="var(--color-healthy)" fontSize="9.5" fontFamily="var(--font-mono)">Safe Route</text>
            <text x="361" y="58" textAnchor="middle" fill="var(--color-muted)" fontSize="8.5" fontFamily="var(--font-mono)">24/7 Venues</text>
          </svg>
        </div>
      );

    default:
      return (
        <div className="ribbon-well mt-4 overflow-hidden px-3 py-2.5">
          <svg viewBox="0 0 420 96" className="h-28 w-full sm:h-32" aria-hidden="true">
            <path d="M 102 42 L 162 42 M 254 42 L 314 42" stroke="var(--color-rule-2)" strokeWidth="1.3" />
            <circle r="2.5" fill="var(--color-healthy)">
              <animateMotion dur="1.8s" repeatCount="indefinite" path="M 102 42 L 314 42" />
            </circle>
            <g fontFamily="var(--font-mono)" fontSize="9.5">
              <rect x="16" y="24" width="86" height="36" rx="6" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" />
              <text x="59" y="45" textAnchor="middle" fill="var(--color-ink)">Team Lead</text>

              <rect x="162" y="24" width="92" height="36" rx="6" fill="var(--color-paper-2)" stroke="var(--color-accent)" strokeOpacity="0.55" />
              <text x="208" y="45" textAnchor="middle" fill="var(--color-accent)">Dept Head</text>

              <rect x="314" y="24" width="90" height="36" rx="6" fill="var(--color-paper-2)" stroke="var(--color-healthy)" strokeOpacity="0.55" />
              <text x="359" y="45" textAnchor="middle" fill="var(--color-healthy)">HR · ACID</text>

              <text x="210" y="80" textAnchor="middle" fill="var(--color-muted)" fontSize="8.5">
                PostgreSQL Row-Level Quota Isolation
              </text>
            </g>
          </svg>
        </div>
      );
  }
};
