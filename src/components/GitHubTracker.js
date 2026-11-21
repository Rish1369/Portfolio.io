import { githubFallback } from '../data/githubFallback.js';

const CACHE_KEY = 'rk_github_repos_v2';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

export class GitHubTracker {
  constructor(containerSelector) {
    this.container = document.querySelector(containerSelector);
    this.userData = githubFallback.user;
    this.repos = githubFallback.repos;
    this.currentFilter = 'all';
    this.searchQuery = '';
    this.isLive = false;
    this.gridEl = null;

    this.init();
  }

  async init() {
    this.loadFromCache();
    this.renderSkeleton();
    await this.fetchLiveData();
  }

  loadFromCache() {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const { timestamp, user, repos } = JSON.parse(cached);
        if (Date.now() - timestamp < CACHE_TTL_MS) {
          if (user) this.userData = user;
          if (repos && repos.length > 0) this.repos = repos;
          this.isLive = true;
        }
      }
    } catch (e) {
      console.warn('LocalStorage read error:', e);
    }
  }

  saveToCache() {
    try {
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({
          timestamp: Date.now(),
          user: this.userData,
          repos: this.repos
        })
      );
    } catch (e) {
      console.warn('LocalStorage write error:', e);
    }
  }

  async fetchLiveData() {
    // If cached within the last 15 minutes, skip fresh fetch to conserve API rate limit
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const { timestamp } = JSON.parse(cached);
        if (Date.now() - timestamp < 15 * 60 * 1000) {
          this.updateGrid();
          return;
        }
      }
    } catch (e) {}

    try {
      const userRes = await fetch('https://api.github.com/users/rish1369', {
        headers: { Accept: 'application/vnd.github.v3+json' }
      });

      if (userRes.ok) {
        this.userData = await userRes.json();
        this.isLive = true;
      }

      const reposRes = await fetch('https://api.github.com/users/rish1369/repos?per_page=100&sort=pushed', {
        headers: { Accept: 'application/vnd.github.v3+json' }
      });

      if (reposRes.ok) {
        const liveRepos = await reposRes.json();
        if (Array.isArray(liveRepos) && liveRepos.length > 0) {
          this.repos = liveRepos;
          this.isLive = true;
          this.saveToCache();
        }
      }
    } catch (e) {
      console.warn('GitHub API live fetch error (using fallback):', e);
      this.isLive = false;
    }

    this.updateStats();
    this.updateGrid();
  }

  filterRepos() {
    return this.repos.filter((repo) => {
      const name = (repo.name || '').toLowerCase();
      const desc = (repo.description || '').toLowerCase();
      const lang = (repo.language || '').toLowerCase();
      const query = this.searchQuery.toLowerCase();

      const matchesSearch = name.includes(query) || desc.includes(query) || lang.includes(query);
      if (!matchesSearch) return false;

      if (this.currentFilter === 'all') return true;
      if (this.currentFilter === 'ai') {
        return lang === 'python' && (name.includes('sense') || name.includes('recover') || desc.includes('agent') || desc.includes('rag') || desc.includes('forecast'));
      }
      if (this.currentFilter === 'backend') {
        return lang === 'python' || lang === 'java' || name.includes('service') || name.includes('monitor') || name.includes('crypto');
      }
      if (this.currentFilter === 'hackathons') {
        return name.toLowerCase().includes('sheield') || name.toLowerCase().includes('scan') || name.toLowerCase().includes('leave');
      }
      return true;
    });
  }

  formatDate(dateStr) {
    if (!dateStr) return 'Active';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    } catch (e) {
      return dateStr;
    }
  }

  renderSkeleton() {
    if (!this.container) return;

    this.container.innerHTML = `
      <div class="gh-tracker">
        <!-- Header & Profile Telemetry -->
        <div class="gh-tracker__header">
          <div class="gh-tracker__profile">
            <div class="gh-tracker__avatar-wrap">
              <img src="${this.userData.avatar_url || '/avatar.jpg'}" alt="${this.userData.name}" class="gh-tracker__avatar" width="48" height="48" loading="lazy" />
              <span class="gh-tracker__status-dot" title="Active on GitHub"></span>
            </div>
            <div class="gh-tracker__info">
              <div class="gh-tracker__title-row">
                <h3 class="gh-tracker__name">${this.userData.name || 'Rishabh Kumar'}</h3>
                <a href="${this.userData.html_url || 'https://github.com/Rish1369'}" target="_blank" rel="noopener noreferrer" class="gh-tracker__handle" data-cursor-label="GitHub Profile">
                  @${this.userData.login || 'rish1369'}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
                </a>
              </div>
              <p class="gh-tracker__bio">Tracking distributed backends, AI agents, and open-source systems.</p>
            </div>
          </div>

          <div class="gh-tracker__stats-grid">
            <div class="gh-stat-card">
              <span class="gh-stat-card__val" id="gh-stat-repos">${this.userData.public_repos || 27}</span>
              <span class="gh-stat-card__lbl">Public Repos</span>
            </div>
            <div class="gh-stat-card">
              <span class="gh-stat-card__val" id="gh-stat-status">${this.isLive ? 'LIVE' : 'SYNCED'}</span>
              <span class="gh-stat-card__lbl"><span class="pulse-indicator"></span> GitHub API</span>
            </div>
            <div class="gh-stat-card">
              <span class="gh-stat-card__val">2.5K+</span>
              <span class="gh-stat-card__lbl">Tests Added</span>
            </div>
          </div>
        </div>

        <!-- Filter & Search Toolbar -->
        <div class="gh-tracker__toolbar">
          <div class="gh-tracker__filters">
            <button class="gh-filter-btn ${this.currentFilter === 'all' ? 'active' : ''}" data-filter="all">All Repos (${this.repos.length})</button>
            <button class="gh-filter-btn ${this.currentFilter === 'ai' ? 'active' : ''}" data-filter="ai">AI & Agents</button>
            <button class="gh-filter-btn ${this.currentFilter === 'backend' ? 'active' : ''}" data-filter="backend">Backend & Microservices</button>
            <button class="gh-filter-btn ${this.currentFilter === 'hackathons' ? 'active' : ''}" data-filter="hackathons">Hackathons & Projects</button>
          </div>

          <div class="gh-tracker__search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input type="text" placeholder="Filter repositories by name or tech..." class="gh-search-input" value="${this.searchQuery}" aria-label="Search repositories" />
          </div>
        </div>

        <!-- Repositories Grid Container -->
        <div class="gh-repos-grid"></div>
      </div>
    `;

    this.gridEl = this.container.querySelector('.gh-repos-grid');
    this.bindToolbarEvents();
    this.updateGrid();
  }

  updateStats() {
    const reposEl = this.container.querySelector('#gh-stat-repos');
    const statusEl = this.container.querySelector('#gh-stat-status');
    if (reposEl) reposEl.textContent = this.userData.public_repos || 27;
    if (statusEl) statusEl.textContent = this.isLive ? 'LIVE' : 'SYNCED';
  }

  bindToolbarEvents() {
    const filterBtns = this.container.querySelectorAll('.gh-filter-btn');
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentFilter = btn.getAttribute('data-filter');
        this.updateGrid();
      });
    });

    const searchInput = this.container.querySelector('.gh-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.trim();
        this.updateGrid();
      });
    }
  }

  updateGrid() {
    if (!this.gridEl) return;

    const filteredRepos = this.filterRepos();

    if (filteredRepos.length === 0) {
      this.gridEl.innerHTML = `
        <div class="gh-empty-state" style="grid-column: 1 / -1; padding: 2.5rem; text-align: center; color: var(--text-muted); font-family: var(--font-mono); font-size: 0.85rem;">
          > NO MATCHING REPOSITORIES FOUND FOR "${this.searchQuery}"
        </div>
      `;
      return;
    }

    this.gridEl.innerHTML = filteredRepos.slice(0, 12).map((repo) => `
      <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="gh-repo-card reveal-on-scroll" data-cursor-label="Open Repo">
        <div class="gh-repo-card__head">
          <div class="gh-repo-card__title">
            <svg class="gh-repo-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10M6 10h10"/></svg>
            <span>${repo.name}</span>
          </div>
          <span class="gh-repo-card__arrow">↗</span>
        </div>

        <p class="gh-repo-card__desc">${repo.description || 'Distributed backend architecture and systems experimentation repository.'}</p>

        <div class="gh-repo-card__meta">
          <div class="gh-repo-card__lang">
            <span class="gh-repo-card__lang-dot" style="background: ${this.getLangColor(repo.language)};"></span>
            <span>${repo.language || 'Code'}</span>
          </div>
          <div class="gh-repo-card__stars">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            <span>${repo.stargazers_count || 0}</span>
          </div>
          <span class="gh-repo-card__date">${this.formatDate(repo.pushed_at || repo.updated_at)}</span>
        </div>
      </a>
    `).join('');

    // Trigger reveal class
    requestAnimationFrame(() => {
      this.gridEl.querySelectorAll('.reveal-on-scroll').forEach((el) => {
        el.classList.add('is-revealed');
      });
    });
  }

  getLangColor(lang) {
    const colors = {
      Python: '#3572A5',
      TypeScript: '#3178c6',
      JavaScript: '#f7df1e',
      Java: '#b07219',
      'C++': '#f34b7d',
      HTML: '#e34c26',
      CSS: '#563d7c'
    };
    return colors[lang] || '#00f2fe';
  }

  destroy() {
    this.container = null;
    this.gridEl = null;
  }
}
