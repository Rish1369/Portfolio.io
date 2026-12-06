import { GitHubTracker } from './components/GitHubTracker.js';
import { ProjectModal } from './components/ProjectModal.js';
import { resumeData } from './data/resumeData.js';
import { projectsData } from './data/projectsData.js';

class PortfolioApp {
  constructor() {
    this.projectModal = new ProjectModal();
    this.githubTracker = new GitHubTracker('#github-tracker-root');

    this.renderWorks();
    this.renderExperience();
    this.renderStack();
    this.renderBackground();

    this.bindCopyButtons();
    this.bindContactForm();
    this.bindMobileDrawer();
    this.initScrollReveal();
  }

  renderWorks() {
    const container = document.getElementById('works-grid-container');
    if (!container) return;

    container.innerHTML = projectsData
      .map(
        (project, index) => `
      <article class="work-row" data-reveal style="--i: ${index}">
        <div class="work-row__meta">
          <span class="work-row__year">${project.year}</span>
          <h3 class="work-row__title">${project.title}</h3>
          <p class="work-row__sub">${project.subtitle}</p>
          <div class="work-row__metrics">
            ${project.metrics
              .slice(0, 2)
              .map(
                (m) => `
              <span class="work-row__metric num">${m.value} ${m.label.toLowerCase()}</span>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="work-row__body">
          <dl class="work-row__pdr">
            <div class="work-row__pdr-item">
              <dt>Problem</dt>
              <dd>${project.problem}</dd>
            </div>
            <div class="work-row__pdr-item">
              <dt>Architecture</dt>
              <dd>${project.decision}</dd>
            </div>
            <div class="work-row__pdr-item">
              <dt>Result</dt>
              <dd>${project.result}</dd>
            </div>
          </dl>

          <div class="work-row__foot">
            <div class="tag-row">
              ${project.tech
                .slice(0, 5)
                .map((t) => `<span class="tech-tag">${t}</span>`)
                .join('')}
            </div>

            <div class="work-row__actions">
              <button type="button" class="key key--sm" data-project-id="${project.id}">Inspect specification</button>
              <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="text-link">GitHub</a>
            </div>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  renderExperience() {
    const container = document.getElementById('experience-timeline-container');
    if (!container) return;

    container.innerHTML = resumeData.experience
      .map(
        (exp, index) => `
      <article class="exp-row" data-reveal style="--i: ${index}">
        <div class="exp-row__aside">
          <h3 class="exp-row__company">${exp.company}</h3>
          <p class="exp-row__role">${exp.role}</p>
          <p class="exp-row__period">${exp.period}</p>
          <p class="exp-row__location">${exp.location}</p>
        </div>

        <div class="exp-row__body">
          <p class="exp-row__desc">${exp.description}</p>
          <ul class="exp-row__list">
            ${exp.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
          <div class="tag-row">
            ${exp.techStack.map((t) => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  renderStack() {
    const container = document.getElementById('skills-grid-container');
    if (!container) return;

    container.innerHTML = resumeData.skillGroups
      .map(
        (group, index) => `
      <div class="stack-row" data-reveal style="--i: ${index}">
        <dt>${group.domain}</dt>
        <dd>
          <p class="stack-row__summary">${group.summary}</p>
          <div class="tag-row">
            ${group.tools.map((tool) => `<span class="tech-tag">${tool}</span>`).join('')}
          </div>
        </dd>
      </div>
    `
      )
      .join('');
  }

  renderBackground() {
    const container = document.getElementById('achievements-grid-container');
    if (!container) return;

    container.innerHTML = resumeData.achievements
      .map(
        (item, index) => `
      <article class="record-row" data-reveal style="--i: ${index}">
        <div class="record-row__aside">
          <span class="record-row__org">${item.organization}</span>
          <span class="record-row__period">${item.period}</span>
        </div>
        <div class="record-row__body">
          <h3 class="record-row__title">${item.title}</h3>
          <p class="record-row__desc">${item.detail}</p>
        </div>
      </article>
    `
      )
      .join('');
  }

  bindCopyButtons() {
    const attachCopy = (btn, originalLabel) => {
      if (!btn) return;
      let timerId = null;

      btn.addEventListener('click', () => {
        const email = resumeData.personal.email;
        if (!navigator.clipboard) return;

        navigator.clipboard.writeText(email).then(() => {
          btn.textContent = 'Copied';
          if (timerId) clearTimeout(timerId);
          timerId = setTimeout(() => {
            btn.textContent = originalLabel;
          }, 2400);
        });
      });
    };

    attachCopy(document.getElementById('hero-copy-email'), 'Copy email');
    attachCopy(document.getElementById('contact-copy-email'), 'Copy');
  }

  bindContactForm() {
    const form = document.getElementById('contact-form');
    const statusEl = document.getElementById('contact-form-status');
    if (!form) return;

    const fields = [form.name, form.email, form.message].filter(Boolean);

    fields.forEach((field) => {
      field.addEventListener('input', () => {
        if (field.hasAttribute('aria-invalid')) {
          field.removeAttribute('aria-invalid');
        }
        if (statusEl) {
          statusEl.textContent = '';
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      let firstInvalid = null;
      fields.forEach((field) => {
        const valid = field.checkValidity() && field.value.trim().length > 0;
        if (!valid) {
          field.setAttribute('aria-invalid', 'true');
          if (!firstInvalid) firstInvalid = field;
        } else {
          field.removeAttribute('aria-invalid');
        }
      });

      if (firstInvalid) {
        if (statusEl) {
          statusEl.textContent = 'Fill in your name, a valid email address, and a short message.';
        }
        firstInvalid.focus();
        return;
      }

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const msg = form.message.value.trim();

      if (statusEl) {
        statusEl.textContent = 'Opening your local email client with this draft. Nothing was sent from the browser.';
      }

      const mailtoUrl = `mailto:${resumeData.personal.email}?subject=${encodeURIComponent(`Inquiry from ${name}`)}&body=${encodeURIComponent(`${msg}\n\nReply to: ${email}`)}`;
      window.location.href = mailtoUrl;
    });
  }

  bindMobileDrawer() {
    const toggleBtn = document.getElementById('mobile-nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const closeBtn = document.getElementById('mobile-drawer-close');
    const backdrop = document.getElementById('mobile-drawer-backdrop');
    const links = document.querySelectorAll('.mobile-drawer__link');

    if (!toggleBtn || !drawer) return;

    const getFocusables = () =>
      drawer.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      );

    const openDrawer = () => {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    };

    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      toggleBtn.focus();
    };

    toggleBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    links.forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    window.addEventListener('keydown', (e) => {
      if (!drawer.classList.contains('is-open')) return;

      if (e.key === 'Escape') {
        closeDrawer();
        return;
      }

      if (e.key === 'Tab') {
        const focusables = getFocusables();
        if (focusables.length === 0) return;
        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstEl) {
            e.preventDefault();
            lastEl.focus();
          }
        } else if (document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    });
  }

  initScrollReveal() {
    const elements = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  destroy() {
    if (this.projectModal) this.projectModal.destroy();
    if (this.githubTracker) this.githubTracker.destroy();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new PortfolioApp();
});
