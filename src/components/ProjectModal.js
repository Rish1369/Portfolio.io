import { projectsData } from '../data/projectsData.js';

export class ProjectModal {
  constructor() {
    this.modalEl = document.querySelector('.project-modal');
    this.backdropEl = document.querySelector('.project-modal__backdrop');
    this.contentEl = document.querySelector('.project-modal__content');
    this.closeBtn = document.querySelector('.project-modal__close');

    this.bindEvents();
  }

  bindEvents() {
    if (this.backdropEl) {
      this.backdropEl.addEventListener('click', () => this.close());
    }
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen()) {
        this.close();
      }
    });

    // Delegate clicks for project inspection
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-project-id]');
      if (trigger) {
        const projectId = trigger.getAttribute('data-project-id');
        this.open(projectId);
      }
    });
  }

  isOpen() {
    return this.modalEl && this.modalEl.classList.contains('is-open');
  }

  open(projectId) {
    const project = projectsData.find((p) => p.id === projectId);
    if (!project || !this.modalEl || !this.contentEl) return;

    this.contentEl.innerHTML = `
      <div class="modal-body">
        <div class="modal-header">
          <div class="modal-badge-row">
            <span class="badge badge--cyan">${project.category}</span>
            <span class="badge badge--purple">${project.badge}</span>
            <span class="modal-year">${project.year}</span>
          </div>
          <h2 class="modal-title">${project.title}</h2>
          <p class="modal-subtitle">${project.subtitle}</p>
        </div>

        <!-- Metrics Row -->
        <div class="modal-metrics-grid">
          ${project.metrics.map((m) => `
            <div class="modal-metric-card">
              <span class="modal-metric-val">${m.value}</span>
              <span class="modal-metric-lbl">${m.label}</span>
            </div>
          `).join('')}
        </div>

        <!-- Project Overview -->
        <div class="modal-section">
          <h3 class="modal-sec-title">Architectural Overview</h3>
          <p class="modal-desc">${project.summary}</p>
        </div>

        <!-- Technical Pipeline Breakdown -->
        <div class="modal-section">
          <h3 class="modal-sec-title">System Architecture Pipeline</h3>
          <div class="modal-arch-grid">
            ${Object.entries(project.architecture).map(([key, val]) => `
              <div class="modal-arch-step">
                <span class="modal-arch-key">${key.toUpperCase()}</span>
                <p class="modal-arch-val">${val}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Key Engineering Highlights -->
        <div class="modal-section">
          <h3 class="modal-sec-title">Key Engineering Highlights</h3>
          <ul class="modal-highlights-list">
            ${project.keyHighlights.map((h) => `
              <li>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                <span>${h}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <!-- Tech Stack -->
        <div class="modal-section">
          <h3 class="modal-sec-title">Technology Stack</h3>
          <div class="modal-tags">
            ${project.tech.map((t) => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
        </div>

        <!-- Actions -->
        <div class="modal-actions">
          <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" data-cursor-label="View Code">
            <span>Explore on GitHub</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
          </a>
          <button class="btn btn--outline modal-close-action" data-cursor-label="Dismiss">Close Specification</button>
        </div>
      </div>
    `;

    const closeAction = this.contentEl.querySelector('.modal-close-action');
    if (closeAction) {
      closeAction.addEventListener('click', () => this.close());
    }

    this.modalEl.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  close() {
    if (!this.modalEl) return;
    this.modalEl.classList.remove('is-open');
    document.body.style.overflow = '';
  }
}
