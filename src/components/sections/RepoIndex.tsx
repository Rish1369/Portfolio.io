import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { githubFallback } from '../../data/githubFallback.ts';
import type { GitHubRepo, GitHubUser } from '../../types/portfolio';

const CACHE_KEY = 'rk_github_deck_v1';
const CACHE_TTL_MS = 60 * 60 * 1000;

type RepoFilter = 'all' | 'ai' | 'backend' | 'hackathons';

function formatRepoDate(dateStr?: string): string {
  if (!dateStr) return 'Active';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export const RepoIndex: React.FC = () => {
  const [user, setUser] = useState<GitHubUser>(githubFallback.user);
  const [repos, setRepos] = useState<GitHubRepo[]>(githubFallback.repos);
  const [filter, setFilter] = useState<RepoFilter>('all');
  const [query, setQuery] = useState('');
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;

    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as { timestamp: number; user?: GitHubUser; repos?: GitHubRepo[] };
        if (Date.now() - parsed.timestamp < CACHE_TTL_MS) {
          if (parsed.user) setUser(parsed.user);
          if (parsed.repos && parsed.repos.length > 0) setRepos(parsed.repos);
          setIsLive(true);
          if (Date.now() - parsed.timestamp < 15 * 60 * 1000) return;
        }
      }
    } catch {
      // ignore cache errors
    }

    const load = async () => {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch('https://api.github.com/users/rish1369', {
            headers: { Accept: 'application/vnd.github.v3+json' }
          }),
          fetch('https://api.github.com/users/rish1369/repos?per_page=100&sort=pushed', {
            headers: { Accept: 'application/vnd.github.v3+json' }
          })
        ]);

        if (!active) return;

        let nextUser = user;
        let nextRepos = repos;

        if (uRes.ok) {
          nextUser = (await uRes.json()) as GitHubUser;
          setUser(nextUser);
          setIsLive(true);
        }
        if (rRes.ok) {
          const liveRepos = (await rRes.json()) as GitHubRepo[];
          if (Array.isArray(liveRepos) && liveRepos.length > 0) {
            nextRepos = liveRepos;
            setRepos(liveRepos);
            setIsLive(true);
            try {
              localStorage.setItem(
                CACHE_KEY,
                JSON.stringify({ timestamp: Date.now(), user: nextUser, repos: nextRepos })
              );
            } catch {
              // ignore quota errors
            }
          }
        }
      } catch {
        // fallback remains rendered
      }
    };

    void load();
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return repos
      .filter((repo) => {
        const name = (repo.name || '').toLowerCase();
        const desc = (repo.description || '').toLowerCase();
        const lang = (repo.language || '').toLowerCase();

        if (q && !name.includes(q) && !desc.includes(q) && !lang.includes(q)) {
          return false;
        }

        if (filter === 'all') return true;
        if (filter === 'ai') {
          return (
            lang === 'python' &&
            (name.includes('sense') ||
              name.includes('recover') ||
              desc.includes('agent') ||
              desc.includes('rag') ||
              desc.includes('forecast'))
          );
        }
        if (filter === 'backend') {
          return (
            lang === 'python' ||
            lang === 'java' ||
            name.includes('service') ||
            name.includes('monitor') ||
            name.includes('crypto')
          );
        }
        return name.includes('sheield') || name.includes('scan') || name.includes('leave');
      })
      .slice(0, 10);
  }, [repos, filter, query]);

  return (
    <section id="repositories" className="relative z-[var(--z-base)] border-t border-[var(--color-rule)] py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[var(--container)] px-5 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <h2 className="text-[length:var(--text-section)] leading-tight text-[var(--color-ink)]">
              Public repositories
            </h2>
            <p className="mt-2 max-w-[58ch] text-base text-[var(--color-muted)]">
              Synced from GitHub for @{user.login} with local fallback caching.
            </p>
          </div>
          <div className="font-mono text-xs text-[var(--color-muted)]">
            {user.public_repos} public repos ({isLive ? 'GitHub API' : 'cached snapshot'})
          </div>
        </div>

        <div className="deck-surface rounded-[var(--radius-lg)] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-rule)] bg-[var(--color-paper-2)] p-4">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter repositories">
              {(
                [
                  ['all', `All (${repos.length})`],
                  ['ai', 'AI and retrieval'],
                  ['backend', 'Backend'],
                  ['hackathons', 'Hackathons']
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setFilter(id)}
                  aria-pressed={filter === id}
                  className={`min-h-[36px] rounded-[var(--radius-sm)] border px-3 text-xs font-medium transition-colors ${
                    filter === id
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent-wash)] text-[var(--color-accent)]'
                      : 'border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--color-muted)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by name or language"
                aria-label="Filter repositories"
                className="min-h-[38px] w-full rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] py-1.5 pr-3 pl-8 font-mono text-xs text-[var(--color-ink)] placeholder:text-[var(--color-muted)]"
              />
            </div>
          </div>

          <div className="divide-y divide-[var(--color-rule)]">
            {filtered.length === 0 ? (
              <div className="p-8 text-center font-mono text-xs text-[var(--color-muted)]">
                No repositories match "{query}".
              </div>
            ) : (
              filtered.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid grid-cols-1 items-baseline gap-2 px-4 py-3.5 no-underline transition-colors hover:bg-[var(--color-surface-hover)] sm:grid-cols-12 sm:gap-4"
                >
                  <div className="flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--color-ink)] sm:col-span-3">
                    <span className="truncate">{repo.name}</span>
                    <ExternalLink className="h-3 w-3 shrink-0 text-[var(--color-muted)]" aria-hidden="true" />
                  </div>
                  <div className="text-xs leading-relaxed text-[var(--color-ink-2)] sm:col-span-7">
                    {repo.description || 'Repository source on GitHub.'}
                  </div>
                  <div className="flex justify-start gap-3 font-mono text-[11px] text-[var(--color-muted)] sm:col-span-2 sm:justify-end">
                    <span>{repo.language || 'Code'}</span>
                    <span>{formatRepoDate(repo.pushed_at || repo.updated_at)}</span>
                  </div>
                </a>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
