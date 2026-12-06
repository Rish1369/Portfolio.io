import React, { useEffect, useState } from 'react';
import { Command, Download, Menu, X } from 'lucide-react';
import { useObservability } from '../../context/ObservabilityContext';
import type { SectionId } from '../../types/portfolio';

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Skills' },
  { id: 'repositories', label: 'GitHub' },
  { id: 'record', label: 'Education' },
  { id: 'contact', label: 'Contact' }
];

export const TopNav: React.FC = () => {
  const { activeSection, activeStackFilter, setActiveStackFilter, setCommandOpen } = useObservability();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-[var(--z-sticky-nav)] border-b border-[var(--color-rule)] bg-[var(--color-surface-elevated)] backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[var(--container)] items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#hero"
            className="flex shrink-0 items-center gap-3 text-base font-medium text-[var(--color-ink)] no-underline"
            style={{ fontFamily: 'var(--font-display)' }}
            aria-label="Rishabh Kumar home"
          >
            <img
              src="/avatar.jpg"
              alt=""
              width={30}
              height={30}
              className="h-7.5 w-7.5 rounded-full border border-[var(--color-rule-2)] object-cover"
            />
            <span className="whitespace-nowrap">Rishabh Kumar</span>
          </a>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`whitespace-nowrap text-sm font-medium no-underline transition-colors ${
                    isActive
                      ? 'text-[var(--color-accent)]'
                      : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            {activeStackFilter && (
              <button
                type="button"
                onClick={() => setActiveStackFilter(null)}
                className="hidden min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-wash)] px-3 font-mono text-xs text-[var(--color-accent)] sm:inline-flex"
                title="Clear active skill filter"
              >
                <span>Filter: {activeStackFilter}</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="ribbon-pill ribbon-pill--sm"
              aria-label="Open quick search"
            >
              <Command className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden font-mono text-[11px] text-[var(--color-muted)] lg:inline">Ctrl+K</kbd>
            </button>

            <a
              href="/Rishabh_Resume.pdf"
              download="Rishabh_Kumar_Resume.pdf"
              className="ribbon-pill ribbon-pill--sm hidden sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5 text-[var(--color-muted)]" aria-hidden="true" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open mobile navigation"
              aria-expanded={drawerOpen}
              className="ribbon-pill ribbon-pill--sm md:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-[var(--z-modal)] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="absolute inset-0 bg-[var(--color-overlay)]"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-72 max-w-full flex-col justify-between border-l border-[var(--color-rule)] bg-[var(--color-surface-solid)] p-6">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--color-rule)] pb-4">
                <span className="text-base font-medium text-[var(--color-ink)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Rishabh Kumar
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close mobile navigation"
                  className="ribbon-pill ribbon-pill--sm"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <nav className="mt-4 flex flex-col divide-y divide-[var(--color-rule)]" aria-label="Mobile links">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setDrawerOpen(false)}
                    className="py-3.5 text-base font-medium text-[var(--color-ink-2)] no-underline hover:text-[var(--color-ink)]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <a
              href="/Rishabh_Resume.pdf"
              download="Rishabh_Kumar_Resume.pdf"
              className="ribbon-pill ribbon-pill--primary w-full"
            >
              Download Resume (PDF)
            </a>
          </div>
        </div>
      )}
    </>
  );
};
