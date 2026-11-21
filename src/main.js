import confetti from 'canvas-confetti';
import { SceneManager } from './three/SceneManager.js';
import { CustomCursor } from './components/CustomCursor.js';
import { Preloader } from './components/Preloader.js';
import { AudioEngine } from './components/AudioEngine.js';
import { GitHubTracker } from './components/GitHubTracker.js';
import { ProjectModal } from './components/ProjectModal.js';
import { resumeData } from './data/resumeData.js';
import { projectsData } from './data/projectsData.js';

class PortfolioApp {
  constructor() {
    this.audio = new AudioEngine();
    this.clockInterval = null;
    this.initPreloader();
  }

  initPreloader() {
    new Preloader(() => {
      this.initApp();
    });
  }

  initApp() {
    // 1. Initialize 3D Scene in dedicated hero stage
    const canvasContainer = document.getElementById('hero-3d-mount') || document.getElementById('webgl-canvas-container');
    if (canvasContainer) {
      this.sceneManager = new SceneManager(canvasContainer);
    }

    // 2. Initialize Custom Magnetic Cursor
    this.cursor = new CustomCursor();

    // 3. Initialize Project Modal Drawer
    this.projectModal = new ProjectModal();

    // 4. Initialize GitHub Live Tracker
    this.githubTracker = new GitHubTracker('#github-tracker-root');

    // 5. Render Sections Content
    this.renderSkills('ai_ml');
    this.renderWorks();
    this.renderExperience();
    this.renderAchievements();

    // 6. Bind Interactivity & Events
    this.bindAudioToggle();
    this.bind3DControls();
    this.bindSkillsTabs();
    this.bindCopyButtons();
    this.bindContactForm();
    this.bindResumeDownload();
    this.bindMobileDrawer();
    this.initScrollReveal();
    this.startPuneClock();
  }

  bindAudioToggle() {
    const toggleBtn = document.getElementById('audio-toggle-btn');
    const iconOff = document.getElementById('sound-icon-off');
    const iconOn = document.getElementById('sound-icon-on');

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const isUnmuted = this.audio.toggleSound();
        if (isUnmuted) {
          iconOff.style.display = 'none';
          iconOn.style.display = 'block';
          this.showToast('Audio Synthesizer: ACTIVE 🔊');
        } else {
          iconOff.style.display = 'block';
          iconOn.style.display = 'none';
          this.showToast('Audio Synthesizer: MUTED 🔇');
        }
      });
    }
  }

  bind3DControls() {
    const sceneButtons = document.querySelectorAll('.scene-btn');
    sceneButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        sceneButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const mode = btn.getAttribute('data-mode');
        if (this.sceneManager) {
          this.sceneManager.setMode(mode);
        }
        this.audio.playPulse();
      });
    });
  }

  bindSkillsTabs() {
    const tabs = document.querySelectorAll('.skills__tab-btn');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');

        const cat = tab.getAttribute('data-category');
        this.renderSkills(cat);
        this.audio.playBlip(720, 0.05);

        // Animate newly rendered skill bars
        setTimeout(() => this.triggerSkillBarsAnimation(), 50);
      });
    });
  }

  renderSkills(categoryKey) {
    const container = document.getElementById('skills-grid-container');
    if (!container) return;

    const skills = resumeData.skills[categoryKey] || [];
    container.innerHTML = skills.map((skill) => `
      <div class="skill-bar-card" data-cursor-label="${skill.name}">
        <div class="skill-bar-card__head">
          <span class="skill-bar-card__name">${skill.name}</span>
          <span class="skill-bar-card__level">${skill.level}%</span>
        </div>
        <p class="skill-bar-card__focus">${skill.focus}</p>
        <div class="skill-bar-card__track">
          <div class="skill-bar-card__progress" data-level="${skill.level}" style="width: 0%;"></div>
        </div>
      </div>
    `).join('');

    setTimeout(() => this.triggerSkillBarsAnimation(), 50);
  }

  triggerSkillBarsAnimation() {
    const progressBars = document.querySelectorAll('.skill-bar-card__progress');
    progressBars.forEach((bar) => {
      const level = bar.getAttribute('data-level');
      if (level) {
        bar.style.width = `${level}%`;
      }
    });
  }

  renderWorks() {
    const container = document.getElementById('works-grid-container');
    if (!container) return;

    container.innerHTML = projectsData.map((project) => `
      <article class="work-card">
        <div>
          <div class="work-card__top">
            <span class="badge ${project.featured ? 'badge--cyan' : 'badge--purple'}">${project.badge}</span>
            <span class="modal-year">${project.year}</span>
          </div>

          <h3 class="work-card__title">${project.title}</h3>
          <p class="work-card__sub">${project.subtitle}</p>
          <p class="work-card__summary">${project.summary}</p>

          <div class="work-card__metrics">
            ${project.metrics.slice(0, 2).map((m) => `
              <div class="wmetric">
                <span class="wmetric__val">${m.value}</span>
                <span class="wmetric__lbl">${m.label}</span>
              </div>
            `).join('')}
          </div>

          <div class="work-card__tags">
            ${project.tech.slice(0, 4).map((t) => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
        </div>

        <div class="work-card__footer">
          <button class="work-card__inspect-btn" data-project-id="${project.id}" data-cursor-label="View Spec">
            <span>Inspect Architecture</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>

          <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="work-card__code-btn" data-cursor-label="GitHub">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
          </a>
        </div>
      </article>
    `).join('');
  }

  renderExperience() {
    const container = document.getElementById('experience-timeline-container');
    if (!container) return;

    container.innerHTML = resumeData.experience.map((exp) => `
      <div class="timeline-item">
        <span class="timeline-item__dot"></span>
        <div class="timeline-card">
          <div class="timeline-card__head">
            <div>
              <h3 class="timeline-card__role">${exp.role}</h3>
              <div class="timeline-card__company">${exp.company} • <span class="badge" style="font-size: 0.68rem;">${exp.type}</span></div>
            </div>
            <span class="timeline-card__period">${exp.period} | ${exp.location}</span>
          </div>

          <p class="timeline-card__desc">${exp.description}</p>

          <ul class="timeline-card__list">
            ${exp.highlights.map((h) => `<li>${this.highlightMetrics(h)}</li>`).join('')}
          </ul>

          <div class="work-card__tags">
            ${exp.techStack.map((t) => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
        </div>
      </div>
    `).join('');
  }

  highlightMetrics(text) {
    return text.replace(/(\b\d[\d,]*\+?\s*(?:lines|problems|MB\/month|providers)?|\b\d+%\b|\bGPA:\s*9\.1\/10\.0\b|\b2,500\+\b|\b25\+\b)/gi, '<strong>$1</strong>');
  }

  renderAchievements() {
    const container = document.getElementById('achievements-grid-container');
    if (!container) return;

    container.innerHTML = resumeData.achievements.map((ach) => `
      <div class="achieve-card" data-cursor-label="Accolade">
        <div class="achieve-card__top">
          <span class="badge badge--green">Verified Honor</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--accent-amber);"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
        </div>
        <h3 class="achieve-card__title">${ach.title}</h3>
        <p class="achieve-card__org">${ach.organization} • ${ach.project}</p>
        <p class="achieve-card__desc">${ach.description}</p>
      </div>
    `).join('');
  }

  bindCopyButtons() {
    const copyHandler = () => {
      const email = resumeData.personal.email;
      navigator.clipboard.writeText(email).then(() => {
        this.showToast(`Email copied: ${email}`);
        this.audio.playSuccess();
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.85 }
        });
      });
    };

    const heroBtn = document.getElementById('hero-copy-email');
    if (heroBtn) heroBtn.addEventListener('click', copyHandler);

    const contactBtn = document.getElementById('contact-copy-email');
    if (contactBtn) contactBtn.addEventListener('click', copyHandler);
  }

  bindContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value;
      const email = form.email.value;
      const msg = form.message.value;

      this.audio.playSuccess();
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 }
      });

      this.showToast(`Thank you ${name}! Launching email client...`);

      const mailtoUrl = `mailto:${resumeData.personal.email}?subject=Inquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(msg + '\n\nSender Email: ' + email)}`;
      window.location.href = mailtoUrl;

      form.reset();
    });
  }

  bindResumeDownload() {
    const resumeBtn = document.getElementById('download-resume-btn');
    if (!resumeBtn) return;

    resumeBtn.addEventListener('click', (e) => {
      this.audio.playSuccess();
      confetti({
        particleCount: 75,
        spread: 80,
        origin: { y: 0.8 }
      });
      this.showToast('Downloading Rishabh Kumar Resume (PDF)... 📄');
    });
  }

  bindMobileDrawer() {
    const toggleBtn = document.getElementById('mobile-nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const closeBtn = document.getElementById('mobile-drawer-close');
    const backdrop = document.getElementById('mobile-drawer-backdrop');
    const links = document.querySelectorAll('.mobile-drawer__link');

    if (!toggleBtn || !drawer) return;

    const openDrawer = () => {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      this.audio.playBlip(540, 0.05);
    };

    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    toggleBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    links.forEach((link) => {
      link.addEventListener('click', () => {
        closeDrawer();
      });
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  initScrollReveal() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal-on-scroll').forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');

          // If expertise section entered, animate skill bars
          if (entry.target.id === 'skills-grid-container' || entry.target.closest('#expertise')) {
            this.triggerSkillBarsAnimation();
          }

          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
      observer.observe(el);
    });
  }

  startPuneClock() {
    const clockEl = document.getElementById('live-time-pune');
    if (!clockEl) return;

    const updateClock = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      const timeStr = new Intl.DateTimeFormat('en-US', options).format(now);
      clockEl.textContent = `Pune, IN • ${timeStr} IST`;
    };

    updateClock();
    this.clockInterval = setInterval(updateClock, 1000);
  }

  showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    // Limit active toasts to 3
    const activeToasts = container.querySelectorAll('.toast');
    if (activeToasts.length >= 3) {
      activeToasts[0].remove();
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="pulse-indicator"></span>
      <span>${message}</span>
    `;

    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 350);
    }, 3200);
  }

  destroy() {
    if (this.clockInterval) {
      clearInterval(this.clockInterval);
    }
    if (this.sceneManager) {
      this.sceneManager.destroy();
    }
    if (this.cursor) {
      this.cursor.destroy();
    }
    if (this.projectModal) {
      this.projectModal.destroy();
    }
    if (this.githubTracker) {
      this.githubTracker.destroy();
    }
    if (this.audio) {
      this.audio.destroy();
    }
  }
}

// Instantiate on DOM load
window.addEventListener('DOMContentLoaded', () => {
  new PortfolioApp();
});
