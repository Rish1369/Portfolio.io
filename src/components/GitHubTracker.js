import { githubFallback } from '../data/githubFallback.js';

const CACHE_KEY = 'rk_github_repos_v3';
const CACHE_TTL_MS = 60 * 60 * 1000;

export class GitHubTracker {
  constructor(containerSelector) {
    this.container = document.querySelector(containerSelector);
    this.userData = githubFallback.user;
    this.repos = githubFallback.repos;
    this.currentFilter = 'all';
    this.searchQuery = '';
    this.isLive = false;
    this.listEl = null;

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
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const { timestamp } = JSON.parse(cached);
        if (Date.now() - timestamp < 15 * 60 * 1000) {
          this.updateList();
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

    this.updateMeta();
    this.updateList();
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
        return name.includes('sheield') || name.includes('scan') || name.includes('leave');
      }
      return true;
    });
  }

  escapeHtml(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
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
        <div class="gh-tracker__toolbar">
          <div class="gh-tracker__filters" role="group" aria-label="Filter repositories">
            <button type="button" class="gh-filter-btn ${this.currentFilter === 'all' ? 'active' : ''}" data-filter="all" aria-pressed="${this.currentFilter === 'all'}">All (${this.repos.length})</button>
            <button type="button" class="gh-filter-btn ${this.currentFilter === 'ai' ? 'active' : ''}" data-filter="ai" aria-pressed="${this.currentFilter === 'ai'}">AI and retrieval</button>
            <button type="button" class="gh-filter-btn ${this.currentFilter === 'backend' ? 'active' : ''}" data-filter="backend" aria-pressed="${this.currentFilter === 'backend'}">Backend services</button>
            <button type="button" class="gh-filter-btn ${this.currentFilter === 'hackathons' ? 'active' : ''}" data-filter="hackathons" aria-pressed="${this.currentFilter === 'hackathons'}">Hackathons</button>
          </div>

          <div class="gh-tracker__search">
            <input type="search" placeholder="Filter by name or language" class="gh-search-input" value="${this.escapeHtml(this.searchQuery)}" aria-label="Search repositories" />
          </div>
        </div>

        <div class="gh-tracker__meta-strip">
          <span>
            Account: <a href="${this.escapeHtml(this.userData.html_url || 'https://github.com/Rish1369')}" target="_blank" rel="noopener noreferrer" class="text-link">@${this.escapeHtml(this.userData.login || 'Rish1369')}</a>
          </span>
          <span id="gh-stat-summary" class="mono-val">
            ${this.escapeHtml(this.userData.public_repos || 27)} public repositories (${this.isLive ? 'synced from GitHub API' : 'cached snapshot'})
          </span>
        </div>

        <div class="gh-repos-list"></div>
      </div>
    `;

    this.listEl = this.container.querySelector('.gh-repos-list');
    this.bindToolbarEvents();
    this.updateList();
  }

  updateMeta() {
    const summaryEl = this.container.querySelector('#gh-stat-summary');
    if (summaryEl) {
      summaryEl.textContent = `${this.userData.public_repos || 27} public repositories (${this.isLive ? 'synced from GitHub API' : 'cached snapshot'})`;
    }
  }

  bindToolbarEvents() {
    const filterBtns = this.container.querySelectorAll('.gh-filter-btn');
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        this.currentFilter = btn.getAttribute('data-filter');
        this.updateList();
      });
    });

    const searchInput = this.container.querySelector('.gh-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.trim();
        this.updateList();
      });
    }
  }

  updateList() {
    if (!this.listEl) return;

    const filteredRepos = this.filterRepos();

    if (filteredRepos.length === 0) {
      this.listEl.innerHTML = `
        <div class="gh-empty-state">
          No repositories match "${this.escapeHtml(this.searchQuery)}".
        </div>
      `;
      return;
    }

    this.listEl.innerHTML = filteredRepos
      .slice(0, 10)
      .map(
        (repo) => `
      <a href="${this.escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer" class="gh-repo-row">
        <span class="gh-repo-row__name">${this.escapeHtml(repo.name)}</span>
        <span class="gh-repo-row__desc">${this.escapeHtml(repo.description || 'Repository source on GitHub.')}</span>
        <span class="gh-repo-row__meta">
          <span>${this.escapeHtml(repo.language || 'Code')}</span>
          <span>${this.escapeHtml(this.formatDate(repo.pushed_at || repo.updated_at))}</span>
        </span>
      </a>
    `
      )
      .join('');
  }

  destroy() {
    this.container = null;
    this.listEl = null;
  }
}
