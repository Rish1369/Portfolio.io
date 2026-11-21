import gsap from 'gsap';

export class Preloader {
  constructor(onComplete) {
    this.container = document.querySelector('.preloader');
    this.counterEl = document.querySelector('.preloader__counter');
    this.barEl = document.querySelector('.preloader__bar-fill');
    this.statusEl = document.querySelector('.preloader__status');
    this.onComplete = onComplete;
    this.progress = 0;

    this.bootMessages = [
      "INITIALIZING RISHABH KUMAR CORE v2.6.4",
      "ALLOCATING DISTRIBUTED BACKEND BUFFERS",
      "COMPILING THREE.JS 3D NEURAL SHADERS",
      "CONNECTING TO GITHUB API [rish1369]",
      "CALIBRATING HIGH-THROUGHPUT ENGINE",
      "SYSTEM STATUS: ONLINE & NOMINAL"
    ];

    this.init();
  }

  init() {
    if (!this.container) {
      if (this.onComplete) this.onComplete();
      return;
    }

    let currentMsgIdx = 0;
    const interval = setInterval(() => {
      this.progress += Math.floor(Math.random() * 14) + 6;
      if (this.progress > 100) this.progress = 100;

      if (this.counterEl) {
        this.counterEl.textContent = `${this.progress}%`;
      }
      if (this.barEl) {
        this.barEl.style.width = `${this.progress}%`;
      }

      const msgStep = Math.floor((this.progress / 100) * (this.bootMessages.length - 1));
      if (msgStep !== currentMsgIdx && this.statusEl) {
        currentMsgIdx = msgStep;
        this.statusEl.textContent = `> ${this.bootMessages[currentMsgIdx]}`;
      }

      if (this.progress >= 100) {
        clearInterval(interval);
        setTimeout(() => this.finish(), 300);
      }
    }, 45);

    // Fast skip listener
    const skipBtn = document.querySelector('.preloader__skip');
    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        clearInterval(interval);
        this.finish();
      });
    }
  }

  finish() {
    gsap.to(this.container, {
      opacity: 0,
      yPercent: -100,
      duration: 0.85,
      ease: "power4.inOut",
      onComplete: () => {
        if (this.container) {
          this.container.style.display = 'none';
        }
        document.body.classList.remove('loading');
        if (this.onComplete) this.onComplete();
      }
    });
  }
}
