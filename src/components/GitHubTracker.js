import { githubFallback } from '../data/githubFallback.js';

export class GitHubTracker {
  constructor(containerSelector) {
    this.container = document.querySelector(containerSelector);
    this.userData = githubFallback.user;
    this.repos = githubFallback.repos;
    this.currentFilter = 'all';
    this.searchQuery = '';
    this.isLive = false;

    this.init();
  }

  async init() {
    this.render();
    await this.fetchLiveData();
  }

  async fetchLiveData() {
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
        }
      }
    } catch (e) {
      console.warn('GitHub API live fetch error (using fallback):', e);
      this.isLive = false;
    }

    this.render();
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

  render() {
    if (!this.container) return;

    const filteredRepos = this.filterRepos();

    this.container.innerHTML = `
      <div class="gh-tracker">
        <!-- Header & Profile Telemetry -->
        <div class="gh-tracker__header">
          <div class="gh-tracker__profile">
            <div class="gh-tracker__avatar-wrap">
              <img src="${this.userData.avatar_url || '/avatar.jpg'}" alt="${this.userData.name}" class="gh-tracker__avatar" />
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
              <p class="gh-tracker__bio">Tracking ongoing engineering progress, active repositories, and continuous commits.</p>
            </div>
          </div>

          <div class="gh-tracker__stats-grid">
            <div class="gh-stat-card">
              <span class="gh-stat-card__val">${this.userData.public_repos || 27}</span>
              <span class="gh-stat-card__lbl">Public Repos</span>
            </div>
            <div class="gh-stat-card">
              <span class="gh-stat-card__val">${this.isLive ? 'LIVE' : 'SYNCED'}</span>
              <span class="gh-stat-card__lbl"><span class="pulse-indicator"></span> GitHub API</span>
            </div>
            <div class="gh-stat-card">
              <span class="gh-stat-card__val">500+</span>
              <span class="gh-stat-card__lbl">DSA Solved</span>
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
            <input type="text" placeholder="Filter repositories by name or tech..." class="gh-search-input" value="${this.searchQuery}" />
          </div>
        </div>

        <!-- Repositories Grid -->
        <div class="gh-repos-grid">
          ${filteredRepos.slice(0, 12).map((repo) => `
            <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="gh-repo-card" data-cursor-label="Open Repo">
              <div class="gh-repo-card__head">
                <div class="gh-repo-card__title">
                  <svg class="gh-repo-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10M6 10h10"/></svg>
                  <span>${repo.name}</span>
                </div>
                <span class="gh-repo-card__arrow">↗</span>
              </div>
              <p class="gh-repo-card__desc">${repo.description || 'Enterprise backend codebase / service repository.'}</p>
              <div class="gh-repo-card__footer">
                <span class="gh-repo-card__lang">
                  <span class="lang-color ${repo.language ? repo.language.toLowerCase() : 'other'}"></span>
                  ${repo.language || 'Code'}
                </span>
                <span class="gh-repo-card__date">Updated ${this.formatDate(repo.updated_at)}</span>
              </div>
            </a>
          `).join('')}
        </div>

        ${filteredRepos.length > 12 ? `
          <div class="gh-tracker__more">
            <a href="https://github.com/Rish1369?tab=repositories" target="_blank" rel="noopener noreferrer" class="btn btn--outline" data-cursor-label="All 27 Repos">
              View All 27 Repositories on GitHub ↗
            </a>
          </div>
        ` : ''}
      </div>
    `;

    this.bindEvents();
  }

  bindEvents() {
    this.container.querySelectorAll('.gh-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.currentFilter = btn.getAttribute('data-filter');
        this.render();
      });
    });

    const searchInput = this.container.querySelector('.gh-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        this.render();
      });
    }
  }
}
