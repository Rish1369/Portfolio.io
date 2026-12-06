import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, FolderGit2, Search } from 'lucide-react';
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
      .slice(0, 8);
  }, [repos, filter, query]);

  const langStats = useMemo(() => {
    const counts: Record<string, number> = {};
    let total = 0;
    repos.forEach((r) => {
      const l = r.language || 'Other';
      counts[l] = (counts[l] || 0) + 1;
      total += 1;
    });
    const palette: Record<string, string> = {
      Python: 'var(--color-accent)',
      TypeScript: '#7aa2f7',
      Java: 'var(--color-healthy)',
      JavaScript: '#c099ff',
      Other: 'var(--color-rule-2)'
    };
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([lang, count]) => ({
        lang,
        count,
        pct: Math.max(6, Math.round((count / Math.max(total, 1)) * 100)),
        color: palette[lang] ?? 'var(--color-muted)'
      }));
  }, [repos]);

  return (
    <section id="repositories" className="relative z-[var(--z-base)] flex min-h-dvh flex-col justify-center border-t border-[var(--color-rule)] py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[var(--container)] px-5 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-[length:var(--text-section)] text-[var(--color-ink)]">
              Open-source repositories
            </h2>
            <p className="mt-2.5 max-w-[54ch] text-base text-[var(--color-muted)]">
              Public repositories synced from GitHub (@{user.login}).
            </p>
          </div>
          <span className="font-mono text-xs text-[var(--color-muted)]">
            {user.public_repos} repositories ({isLive ? 'Live GitHub API' : 'Cached'})
          </span>
        </div>

        {/* Visual Language Breakdown Telemetry Bar */}
        <div className="ribbon-card mb-6 p-5">
          <div className="mb-2.5 flex items-center justify-between text-xs text-[var(--color-muted)]">
            <span>Repository language distribution</span>
            <span className="font-mono">{repos.length} indexed</span>
          </div>
          <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[var(--color-recess)]">
            {langStats.map((item) => (
              <div
                key={item.lang}
                style={{ width: `${item.pct}%`, backgroundColor: item.color }}
                className="h-full border-r border-[var(--color-paper)] last:border-r-0"
              />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-5 font-mono text-xs">
            {langStats.map((item) => (
              <div key={item.lang} className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                <span className="text-[var(--color-ink)]">{item.lang}</span>
                <span className="text-[var(--color-muted)]">{item.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter repositories">
            {(
              [
                ['all', `All (${repos.length})`],
                ['ai', 'AI & Retrieval'],
                ['backend', 'Backend'],
                ['hackathons', 'Hackathons']
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setFilter(id)}
                aria-pressed={filter === id}
                className={`min-h-[36px] rounded-full border px-3.5 text-xs font-medium transition-colors ${
                  filter === id
                    ? 'border-[var(--color-accent-border)] bg-[var(--color-accent-wash)] text-[var(--color-accent)]'
                    : 'border-[var(--color-rule)] bg-[var(--color-paper-2)] text-[var(--color-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative min-w-[240px] flex-1 sm:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--color-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search repositories..."
              aria-label="Filter repositories"
              className="ribbon-well min-h-[38px] w-full rounded-full px-4 py-1.5 pl-9 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="ribbon-card p-8 text-center text-sm text-[var(--color-muted)]">
            No repositories match "{query}".
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filtered.map((repo) => (
              <a
                key={repo.name}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="ribbon-card flex flex-col justify-between p-5 no-underline transition-colors hover:border-[var(--color-rule-2)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2 font-mono text-sm font-medium text-[var(--color-ink)]">
                      <FolderGit2 className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                      <span className="truncate">{repo.name}</span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--color-muted)]" aria-hidden="true" />
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-muted)]">
                    {repo.description || 'Source repository on GitHub.'}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--color-rule)] pt-3 font-mono text-xs text-[var(--color-muted)]">
                  <span>{repo.language || 'Code'}</span>
                  <span>{formatRepoDate(repo.pushed_at || repo.updated_at)}</span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
