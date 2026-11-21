export class CustomCursor {
  constructor() {
    this.cursor = document.querySelector('[data-cursor]');
    this.cursorLabel = document.querySelector('[data-cursor-text]');
    this.mouse = { x: -100, y: -100 };
    this.pos = { x: -100, y: -100 };
    this.isHovered = false;
    this.isLabelActive = false;

    // Check if touch device
    if (window.matchMedia('(pointer: coarse)').matches) {
      if (this.cursor) this.cursor.style.display = 'none';
      return;
    }

    this.init();
  }

  init() {
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    this.bindHoverElements();
    this.render();
  }

  bindHoverElements() {
    document.querySelectorAll('[data-cursor-label]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        const text = el.getAttribute('data-cursor-label');
        this.setLabel(text);
      });
      el.addEventListener('mouseleave', () => {
        this.resetLabel();
      });
    });

    document.querySelectorAll('a, button, .interactive').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        if (!this.cursor) return;
        this.cursor.classList.add('cursor--active');
      });
      el.addEventListener('mouseleave', () => {
        if (!this.cursor) return;
        this.cursor.classList.remove('cursor--active');
      });
    });
  }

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

    requestAnimationFrame(() => this.render());
  }
}
