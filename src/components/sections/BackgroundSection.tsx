import React from 'react';
import { Award } from 'lucide-react';
import { resumeData } from '../../data/resumeData.ts';

export const BackgroundSection: React.FC = () => {
  return (
    <section id="record" className="relative z-[var(--z-base)] border-t border-[var(--color-rule)] py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[var(--container)] px-5 sm:px-8">
        <div className="mb-10">
          <h2 className="text-[length:var(--text-section)] text-[var(--color-ink)]">
            Education and achievements
          </h2>
          <p className="mt-2.5 max-w-[54ch] text-base text-[var(--color-muted)]">
            Academic standing, hackathon placements, and competitive programming track record.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {resumeData.achievements.map((item) => (
            <article key={item.title} className="ribbon-card p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-accent)]">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.organization}</span>
                </span>
                <span className="font-mono text-xs text-[var(--color-muted)]">{item.period}</span>
              </div>

              <h3 className="mt-3 text-lg text-[var(--color-ink)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
