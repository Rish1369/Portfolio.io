import React from 'react';
import { useObservability } from '../../context/ObservabilityContext';

export const StaticTopologyFallback: React.FC = () => {
  const { wireframeMode } = useObservability();

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <svg
        viewBox="0 0 1200 720"
        className="h-full w-full opacity-45"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="ribbon-horizon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(16, 22, 36, 0)" />
            <stop offset="76%" stopColor="rgba(26, 36, 56, 0.35)" />
            <stop offset="100%" stopColor="rgba(9, 12, 20, 0.9)" />
          </linearGradient>
        </defs>
        <rect width="1200" height="720" fill="url(#ribbon-horizon)" />
        {/* Soft horizon line with distant warm amber points (Ribbon signature) */}
        <line
          x1="0"
          y1="560"
          x2="1200"
          y2="560"
          stroke={wireframeMode ? '#e5b978' : '#283246'}
          strokeWidth="1"
          opacity="0.55"
        />
        <g fill="#e5b978" opacity="0.65">
          {[500, 514, 526, 546, 558, 570, 594, 606, 622, 646, 658, 672, 690].map((x) => (
            <rect key={x} x={x} y="558" width="4" height="2" rx="1" />
          ))}
        </g>
      </svg>
    </div>
  );
};
