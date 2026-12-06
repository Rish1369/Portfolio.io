import React from 'react';
import { resumeData } from '../../data/resumeData.ts';

export const BackgroundSection: React.FC = () => {
  return (
    <section id="record" className="relative z-[var(--z-base)] border-t border-[var(--color-rule)] py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[var(--container)] px-5 sm:px-6">
        <div className="mb-10">
          <h2 className="text-[length:var(--text-section)] leading-tight text-[var(--color-ink)]">
            Education and competition record
          </h2>
          <p className="mt-2 max-w-[58ch] text-base text-[var(--color-muted)]">
            Coursework standing, hackathon placements, and algorithmic problem solving.
          </p>
        </div>

        <div className="deck-surface divide-y divide-[var(--color-rule)] rounded-[var(--radius-lg)]">
          {resumeData.achievements.map((item) => (
            <div
              key={item.title}
              className="grid grid-cols-1 gap-2 p-5 sm:p-6 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-4">
                <div className="text-sm font-medium text-[var(--color-ink)]">{item.organization}</div>
                <div className="mt-0.5 font-mono text-xs text-[var(--color-muted)]">{item.period}</div>
              </div>
              <div className="lg:col-span-8">
                <h3 className="text-base font-semibold text-[var(--color-ink)]">{item.title}</h3>
                <p className="mt-1 text-sm text-[var(--color-ink-2)]">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
