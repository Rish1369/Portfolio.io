import React, { useEffect, useState } from 'react';
import { Command, FileText, Menu, X } from 'lucide-react';
import { useObservability } from '../../context/ObservabilityContext';
import type { SectionId } from '../../types/portfolio';

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'experience', label: 'Traces' },
  { id: 'projects', label: 'Systems' },
  { id: 'stack', label: 'Stack' },
  { id: 'repositories', label: 'Repos' },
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
        <div className="mx-auto flex h-16 w-full max-w-[var(--container)] items-center justify-between gap-4 px-5 sm:px-6">
          <a
            href="#hero"
            className="flex shrink-0 items-center gap-2.5 text-sm font-semibold text-[var(--color-ink)] no-underline"
            aria-label="Observability Deck home"
          >
            <img
              src="/avatar.jpg"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] object-cover"
            />
            <span className="whitespace-nowrap">Rishabh Kumar</span>
            <span className="hidden rounded-[4px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-1.5 py-0.5 font-mono text-[11px] font-normal text-[var(--color-muted)] sm:inline">
              deck/v2
            </span>
          </a>

          <nav className="hidden items-center gap-5 md:flex" aria-label="Primary navigation">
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

          <div className="flex shrink-0 items-center gap-2">
            {activeStackFilter && (
              <button
                type="button"
                onClick={() => setActiveStackFilter(null)}
                className="hidden items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--color-accent-border)] bg-[var(--color-accent-wash)] px-2.5 py-1.5 font-mono text-xs text-[var(--color-accent)] sm:inline-flex"
                title="Clear active stack filter"
              >
                <span>stack:{activeStackFilter}</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-2.5 font-mono text-xs text-[var(--color-ink-2)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-ink)]"
              aria-label="Open command palette"
            >
              <Command className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              <span className="hidden sm:inline">Cmd+K</span>
            </button>

            <a
              href="/Rishabh_Resume.pdf"
              download="Rishabh_Kumar_Resume.pdf"
              className="hidden min-h-[38px] items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-xs font-medium text-[var(--color-ink)] no-underline transition-colors hover:border-[var(--color-accent)] lg:inline-flex"
            >
              <FileText className="h-3.5 w-3.5 text-[var(--color-muted)]" aria-hidden="true" />
              <span className="whitespace-nowrap">Resume PDF</span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open mobile navigation"
              aria-expanded={drawerOpen}
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] text-[var(--color-ink)] md:hidden"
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
                <span className="font-mono text-sm font-medium text-[var(--color-ink)]">
                  Observability Deck
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close mobile navigation"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-rule)] text-[var(--color-ink)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <nav className="mt-5 flex flex-col gap-1" aria-label="Mobile links">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setDrawerOpen(false)}
                    className="rounded-[var(--radius-sm)] px-3 py-2.5 text-base font-medium text-[var(--color-ink-2)] no-underline hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-ink)]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <a
              href="/Rishabh_Resume.pdf"
              download="Rishabh_Kumar_Resume.pdf"
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-4 text-sm font-semibold text-[var(--color-accent-ink)] no-underline"
            >
              Download Resume (PDF)
            </a>
          </div>
        </div>
      )}
    </>
  );
};
