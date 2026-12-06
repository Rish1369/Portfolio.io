import { projectsData } from '../data/projectsData.js';

export class ProjectModal {
  constructor() {
    this.modalEl = document.querySelector('.project-modal');
    this.drawerEl = document.querySelector('.project-modal__drawer');
    this.backdropEl = document.querySelector('.project-modal__backdrop');
    this.contentEl = document.querySelector('.project-modal__content');
    this.closeBtn = document.querySelector('.project-modal__close');
    this.previousFocusElement = null;

    this.bindEvents();
  }

  bindEvents() {
    this.handleKeyDown = (e) => {
      if (!this.isOpen()) return;

      if (e.key === 'Escape') {
        this.close();
        return;
      }

      if (e.key === 'Tab') {
        const focusableElements = this.modalEl.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstEl = focusableElements[0];
        const lastEl = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstEl) {
            e.preventDefault();
            lastEl.focus();
          }
        } else {
          if (document.activeElement === lastEl) {
            e.preventDefault();
            firstEl.focus();
          }
        }
      }
    };

    if (this.backdropEl) {
      this.backdropEl.addEventListener('click', () => this.close());
    }
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }
    window.addEventListener('keydown', this.handleKeyDown);

    this.handleClick = (e) => {
      const trigger = e.target.closest('[data-project-id]');
      if (trigger) {
        const projectId = trigger.getAttribute('data-project-id');
        this.open(projectId);
      }
    };
    document.addEventListener('click', this.handleClick);
  }

  isOpen() {
    return this.modalEl && this.modalEl.classList.contains('is-open');
  }

  formatStageLabel(key) {
    return key.charAt(0).toUpperCase() + key.slice(1);
  }

  open(projectId) {
    const project = projectsData.find((p) => p.id === projectId);
    if (!project || !this.modalEl || !this.contentEl) return;

    this.previousFocusElement = document.activeElement;

    this.contentEl.innerHTML = `
      <div class="modal-body" role="document">
        <div class="modal-header">
          <div class="modal-meta">
            <span>${project.category}</span>
            <span>${project.badge}</span>
            <span>${project.year}</span>
          </div>
          <h2 class="modal-title">${project.title}</h2>
          <p class="modal-subtitle">${project.subtitle}</p>
        </div>

        <div class="modal-metrics-grid">
          ${project.metrics
            .map(
              (m) => `
            <div class="modal-metric-card">
              <span class="modal-metric-val">${m.value}</span>
              <span class="modal-metric-lbl">${m.label}</span>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="modal-section">
          <h3 class="modal-sec-title">Summary</h3>
          <p class="modal-desc">${project.summary}</p>
        </div>

        <div class="modal-section">
          <h3 class="modal-sec-title">Pipeline stages</h3>
          <dl class="modal-arch-list">
            ${Object.entries(project.architecture)
              .map(
                ([key, val]) => `
              <div class="modal-arch-step">
                <dt class="modal-arch-key">${this.formatStageLabel(key)}</dt>
                <dd class="modal-arch-val">${val}</dd>
              </div>
            `
              )
              .join('')}
          </dl>
        </div>

        <div class="modal-section">
          <h3 class="modal-sec-title">Verification notes</h3>
          <ul class="modal-highlights-list">
            ${project.keyHighlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
        </div>

        <div class="modal-section">
          <h3 class="modal-sec-title">Stack</h3>
          <div class="tag-row modal-tags">
            ${project.tech.map((t) => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
        </div>

        <div class="modal-actions">
          <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="key key--primary">View source on GitHub</a>
          <button type="button" class="key key--graphite modal-close-action">Close</button>
        </div>
      </div>
    `;

    const closeAction = this.contentEl.querySelector('.modal-close-action');
    if (closeAction) {
      closeAction.addEventListener('click', () => this.close());
    }

    this.modalEl.classList.add('is-open');
    this.modalEl.setAttribute('aria-hidden', 'false');
    if (this.drawerEl) {
      this.drawerEl.scrollTop = 0;
    }
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      if (this.closeBtn) this.closeBtn.focus();
    }, 50);
  }

  close() {
    if (!this.modalEl) return;
    this.modalEl.classList.remove('is-open');
    this.modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (this.previousFocusElement && typeof this.previousFocusElement.focus === 'function') {
      this.previousFocusElement.focus();
    }
  }

  destroy() {
    window.removeEventListener('keydown', this.handleKeyDown);
    document.removeEventListener('click', this.handleClick);
  }
}
