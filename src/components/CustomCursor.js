export class CustomCursor {
  constructor() {
    this.cursor = document.querySelector('[data-cursor]');
    this.cursorLabel = document.querySelector('[data-cursor-text]');
    this.mouse = { x: -100, y: -100 };
    this.pos = { x: -100, y: -100 };
    this.isHovered = false;
    this.isLabelActive = false;
    this.animationFrameId = null;

    // Check if touch device or reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;

    if (isTouch || prefersReducedMotion) {
      if (this.cursor) this.cursor.style.display = 'none';
      return;
    }

    this.init();
  }

  init() {
    this.handleMouseMove = (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', this.handleMouseMove, { passive: true });

    this.bindDelegatedHover();
    this.render();
  }

  bindDelegatedHover() {
    this.handleMouseOver = (e) => {
      if (!this.cursor) return;

      // Check for label hover
      const labelTarget = e.target.closest('[data-cursor-label]');
      if (labelTarget) {
        const text = labelTarget.getAttribute('data-cursor-label');
        if (text) this.setLabel(text);
      }

      // Check for interactive button/link hover
      const interactiveTarget = e.target.closest('a, button, .interactive, .btn, .chip, .scene-btn, .skills__tab-btn, .gh-filter-btn');
      if (interactiveTarget) {
        this.cursor.classList.add('cursor--active');
      }
    };

    this.handleMouseOut = (e) => {
      if (!this.cursor) return;

      const labelTarget = e.target.closest('[data-cursor-label]');
      if (labelTarget) {
        this.resetLabel();
      }

      const interactiveTarget = e.target.closest('a, button, .interactive, .btn, .chip, .scene-btn, .skills__tab-btn, .gh-filter-btn');
      if (interactiveTarget) {
        this.cursor.classList.remove('cursor--active');
      }
    };

    document.body.addEventListener('mouseover', this.handleMouseOver, { passive: true });
    document.body.addEventListener('mouseout', this.handleMouseOut, { passive: true });
  }

  // Backward compatibility stub if called externally
  bindHoverElements() {}

  setLabel(text) {
    if (!this.cursor || !this.cursorLabel) return;
    this.cursorLabel.textContent = text;
    this.cursor.classList.add('cursor--has-label');
  }

  resetLabel() {
    if (!this.cursor || !this.cursorLabel) return;
    this.cursorLabel.textContent = '';
    this.cursor.classList.remove('cursor--has-label');
  }

  render() {
    this.pos.x += (this.mouse.x - this.pos.x) * 0.18;
    this.pos.y += (this.mouse.y - this.pos.y) * 0.18;

    if (this.cursor) {
      this.cursor.style.transform = `translate3d(${this.pos.x}px, ${this.pos.y}px, 0)`;
    }

    this.animationFrameId = requestAnimationFrame(() => this.render());
  }

  destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    if (this.handleMouseMove) {
      window.removeEventListener('mousemove', this.handleMouseMove);
    }
    if (this.handleMouseOver) {
      document.body.removeEventListener('mouseover', this.handleMouseOver);
    }
    if (this.handleMouseOut) {
      document.body.removeEventListener('mouseout', this.handleMouseOut);
    }
  }
}
