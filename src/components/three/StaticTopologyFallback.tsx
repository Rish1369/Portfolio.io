import React from 'react';
import { useObservability } from '../../context/ObservabilityContext';

export const StaticTopologyFallback: React.FC = () => {
  const { wireframeMode } = useObservability();

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <svg
        viewBox="0 0 1200 720"
        className="h-full w-full opacity-30"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="deck-radial" cx="72%" cy="32%" r="48%">
            <stop offset="0%" stopColor="rgba(56, 189, 248, 0.16)" />
            <stop offset="100%" stopColor="rgba(7, 9, 14, 0)" />
          </radialGradient>
        </defs>
        <rect width="1200" height="720" fill="url(#deck-radial)" />
        <g stroke={wireframeMode ? '#38bdf8' : '#1e293b'} strokeWidth="1" fill="none">
          <circle cx="880" cy="260" r="140" strokeDasharray="4 6" />
          <circle cx="880" cy="260" r="220" strokeDasharray="2 8" />
          <line x1="720" y1="140" x2="880" y2="260" />
          <line x1="1040" y1="150" x2="880" y2="260" />
          <line x1="1020" y1="390" x2="880" y2="260" />
          <line x1="735" y1="395" x2="880" y2="260" />
        </g>
        <g fill="#38bdf8">
          <circle cx="880" cy="260" r="6" />
          <circle cx="720" cy="140" r="4" />
          <circle cx="1040" cy="150" r="4" />
          <circle cx="1020" cy="390" r="4" />
          <circle cx="735" cy="395" r="4" />
        </g>
      </svg>
    </div>
  );
};
