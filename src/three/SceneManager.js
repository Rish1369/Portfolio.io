import * as THREE from 'three';

export class SceneManager {
  constructor(canvasContainer) {
    this.container = canvasContainer;
    this.scene = new THREE.Scene();

    const width = this.container.clientWidth || 400;
    const height = this.container.clientHeight || 400;

    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    this.camera.position.set(0, 0, 13);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.3;
    this.container.appendChild(this.renderer.domElement);

    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.isDragging = false;
    this.previousMousePosition = { x: 0, y: 0 };
    this.clock = new THREE.Clock();
    this.currentMode = 'neural';
    this.isVisible = true;
    this.animationFrameId = null;

    // Telemetry tracking
    this.fps = 60;
    this.frameCount = 0;
    this.lastFpsUpdate = performance.now();
    this.telemetryEls = {
      fps: document.getElementById('hero-telemetry-fps'),
      mode: document.getElementById('hero-telemetry-mode'),
      nodes: document.getElementById('hero-telemetry-nodes')
    };

    this.initLights();
    this.initParticles();
    this.initNeuralCore();
    this.initQuantumMatrix();
    this.initCyberTorus();
    this.bindEvents();
    this.initVisibilityObserver();
    this.updateHUD();
    this.animate();
  }

  initLights() {
    this.ambientLight = new THREE.AmbientLight(0xffffff, 2.2);
    this.scene.add(this.ambientLight);

    this.mainLight = new THREE.DirectionalLight(0xffffff, 2.2);
    this.mainLight.position.set(6, 8, 8);
    this.scene.add(this.mainLight);

    this.cyanLight = new THREE.DirectionalLight(0x0284c7, 1.8);
    this.cyanLight.position.set(-6, 4, 6);
    this.scene.add(this.cyanLight);

    this.warmLight = new THREE.PointLight(0xf59e0b, 10, 25);
    this.warmLight.position.set(0, -6, -4);
    this.scene.add(this.warmLight);
  }

  initParticles() {
    const particleCount = 280;
    this.particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const c1 = new THREE.Color(0x0284c7);
    const c2 = new THREE.Color(0x94a3b8);
    const c3 = new THREE.Color(0x64748b);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14;

      const rnd = Math.random();
      const col = rnd < 0.45 ? c1 : rnd < 0.8 ? c2 : c3;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    this.particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    this.particleMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.NormalBlending
    });

    this.particles = new THREE.Points(this.particleGeo, this.particleMat);
    this.scene.add(this.particles);
  }

  initNeuralCore() {
    this.neuralGroup = new THREE.Group();

    // 1. Inner solid faceted core
    const solidGeo = new THREE.IcosahedronGeometry(1.2, 1);
    const solidMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.25,
      metalness: 0.9,
      flatShading: true
    });
    this.solidCore = new THREE.Mesh(solidGeo, solidMat);
    this.neuralGroup.add(this.solidCore);

    // 2. Wireframe architectural cage
    const nucleusGeo = new THREE.IcosahedronGeometry(1.65, 2);
    const nucleusMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      emissive: 0x0284c7,
      emissiveIntensity: 0.25,
      wireframe: true,
      roughness: 0.3,
      metalness: 0.85
    });
    this.nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    this.neuralGroup.add(this.nucleus);

    // 3. Outer geodesic shell
    const outerGeo = new THREE.IcosahedronGeometry(2.45, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });
    this.outerShell = new THREE.Mesh(outerGeo, outerMat);
    this.neuralGroup.add(this.outerShell);

    // 4. Nodes
    const pos = outerGeo.attributes.position;
    const nodeGroup = new THREE.Group();
    const nodeGeo = new THREE.SphereGeometry(0.07, 8, 8);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      metalness: 0.8,
      roughness: 0.2
    });

    for (let i = 0; i < pos.count; i++) {
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(pos.getX(i), pos.getY(i), pos.getZ(i));
      nodeGroup.add(node);
    }
    this.neuralGroup.add(nodeGroup);

    // 5. Orbiting Rings
    const ringGeo1 = new THREE.TorusGeometry(3.3, 0.02, 16, 80);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.7,
      roughness: 0.3,
      transparent: true,
      opacity: 0.6
    });
    this.ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    this.ring1.rotation.x = Math.PI / 3;
    this.neuralGroup.add(this.ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.8, 0.016, 16, 80);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      metalness: 0.8,
      roughness: 0.2,
      transparent: true,
      opacity: 0.5
    });
    this.ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    this.ring2.rotation.y = Math.PI / 4;
    this.neuralGroup.add(this.ring2);

    this.scene.add(this.neuralGroup);
  }

  initQuantumMatrix() {
    this.matrixGroup = new THREE.Group();
    this.matrixGroup.visible = false;

    const count = 44;
    const nodes = [];
    const sphereGeo = new THREE.SphereGeometry(0.1, 8, 8);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      emissive: 0x0284c7,
      emissiveIntensity: 0.3,
      roughness: 0.25,
      metalness: 0.85
    });

    for (let i = 0; i < count; i++) {
      const node = new THREE.Mesh(sphereGeo, sphereMat);
      node.position.set(
        (Math.random() - 0.5) * 5.8,
        (Math.random() - 0.5) * 5.8,
        (Math.random() - 0.5) * 5.0
      );
      this.matrixGroup.add(node);
      nodes.push(node);
    }

    const lineMat = new THREE.LineBasicMaterial({
      color: 0x64748b,
      transparent: true,
      opacity: 0.35
    });

    const linePoints = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].position.distanceTo(nodes[j].position) < 2.2) {
          linePoints.push(nodes[i].position.clone());
          linePoints.push(nodes[j].position.clone());
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
    this.matrixGroup.add(new THREE.LineSegments(lineGeo, lineMat));
    this.scene.add(this.matrixGroup);
  }

  initCyberTorus() {
    this.cyberGroup = new THREE.Group();
    this.cyberGroup.visible = false;

    const torusGeo = new THREE.TorusKnotGeometry(1.9, 0.48, 96, 24, 2, 3);
    const torusMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.35,
      metalness: 0.85,
      wireframe: true,
      emissive: 0x0284c7,
      emissiveIntensity: 0.25
    });
    this.torus = new THREE.Mesh(torusGeo, torusMat);
    this.cyberGroup.add(this.torus);

    const haloCount = 180;
    const haloGeo = new THREE.BufferGeometry();
    const haloPos = new Float32Array(haloCount * 3);
    for (let i = 0; i < haloCount; i++) {
      const u = Math.random() * Math.PI * 2;
      const r = 2.9 + Math.random() * 0.7;
      haloPos[i * 3] = Math.cos(u) * r;
      haloPos[i * 3 + 1] = (Math.random() - 0.5) * 1.3;
      haloPos[i * 3 + 2] = Math.sin(u) * r;
    }
    haloGeo.setAttribute('position', new THREE.BufferAttribute(haloPos, 3));
    const haloMat = new THREE.PointsMaterial({
      size: 0.08,
      color: 0x0284c7,
      transparent: true,
      opacity: 0.45,
      blending: THREE.NormalBlending
    });
    this.cyberGroup.add(new THREE.Points(haloGeo, haloMat));
    this.scene.add(this.cyberGroup);
  }

  initVisibilityObserver() {
    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver((entries) => {
        const entry = entries[0];
        const wasVisible = this.isVisible;
        this.isVisible = entry.isIntersecting;

        if (this.isVisible && !wasVisible) {
          this.clock.start();
          this.animate();
        }
      }, { threshold: 0.05 });

      this.observer.observe(this.container);
    }
  }

  setMode(mode) {
    this.currentMode = mode;
    this.neuralGroup.visible = (mode === 'neural');
    this.matrixGroup.visible = (mode === 'matrix');
    this.cyberGroup.visible = (mode === 'cyber');
    this.updateHUD();
    this.triggerPulse();
  }

  updateHUD() {
    const modeLabels = {
      neural: 'NEURAL LATTICE',
      matrix: 'QUANTUM MATRIX',
      cyber: 'TORUS TOPOLOGY'
    };
    const nodeCounts = {
      neural: '14.2K NODES',
      matrix: '4.8K NODES',
      cyber: '8.6K NODES'
    };

    if (this.telemetryEls.mode) {
      this.telemetryEls.mode.innerHTML = `<span class="pulse-indicator"></span> ${modeLabels[this.currentMode] || 'CORE'}`;
    }
    if (this.telemetryEls.nodes) {
      this.telemetryEls.nodes.textContent = nodeCounts[this.currentMode] || 'ACTIVE';
    }
  }

  triggerPulse() {
    if (this.cyanLight) {
      this.cyanLight.intensity = 2.8;
      setTimeout(() => {
        if (this.cyanLight) this.cyanLight.intensity = 1.8;
      }, 280);
    }
  }

  bindEvents() {
    const el = this.container;

    this.handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      this.mouse.targetX = x * 1.4;
      this.mouse.targetY = y * 1.4;

      if (this.isDragging) {
        const deltaX = e.clientX - this.previousMousePosition.x;
        const deltaY = e.clientY - this.previousMousePosition.y;

        const currentActive = this.neuralGroup.visible ? this.neuralGroup
          : this.matrixGroup.visible ? this.matrixGroup
          : this.cyberGroup;

        if (currentActive) {
          currentActive.rotation.y += deltaX * 0.01;
          currentActive.rotation.x += deltaY * 0.01;
        }
      }

      this.previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    this.handleMouseDown = (e) => {
      this.isDragging = true;
      this.previousMousePosition = { x: e.clientX, y: e.clientY };
      this.triggerPulse();
    };

    this.handleMouseUp = () => {
      this.isDragging = false;
    };

    this.handleMouseLeave = () => {
      this.mouse.targetX = 0;
      this.mouse.targetY = 0;
      this.isDragging = false;
    };

    this.handleResize = () => {
      const w = el.clientWidth || 360;
      const h = el.clientHeight || 360;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    el.addEventListener('mousemove', this.handleMouseMove, { passive: true });
    el.addEventListener('mousedown', this.handleMouseDown);
    window.addEventListener('mouseup', this.handleMouseUp);
    el.addEventListener('mouseleave', this.handleMouseLeave);
    window.addEventListener('resize', this.handleResize);

    // Touch support for mobile devices
    this.handleTouchStart = (e) => {
      if (e.touches.length === 1) {
        this.isDragging = true;
        this.previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };
    this.handleTouchMove = (e) => {
      if (this.isDragging && e.touches.length === 1) {
        const deltaX = e.touches[0].clientX - this.previousMousePosition.x;
        const deltaY = e.touches[0].clientY - this.previousMousePosition.y;

        const currentActive = this.neuralGroup.visible ? this.neuralGroup
          : this.matrixGroup.visible ? this.matrixGroup
          : this.cyberGroup;

        if (currentActive) {
          currentActive.rotation.y += deltaX * 0.01;
          currentActive.rotation.x += deltaY * 0.01;
        }
        this.previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };
    this.handleTouchEnd = () => {
      this.isDragging = false;
    };

    el.addEventListener('touchstart', this.handleTouchStart, { passive: true });
    el.addEventListener('touchmove', this.handleTouchMove, { passive: true });
    window.addEventListener('touchend', this.handleTouchEnd);
  }

  animate() {
    if (!this.isVisible) return; // Pause execution loop when scrolled off-screen

    this.animationFrameId = requestAnimationFrame(() => this.animate());

    const time = this.clock.getElapsedTime();

    // FPS calculation
    this.frameCount++;
    const now = performance.now();
    if (now - this.lastFpsUpdate >= 800) {
      this.fps = Math.round((this.frameCount * 1000) / (now - this.lastFpsUpdate));
      this.frameCount = 0;
      this.lastFpsUpdate = now;
      if (this.telemetryEls.fps) {
        this.telemetryEls.fps.textContent = `${this.fps} FPS • INTERACTIVE`;
      }
    }

    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.08;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.08;

    if (this.particles) {
      this.particles.rotation.y = time * 0.035;
    }

    if (this.neuralGroup && this.neuralGroup.visible && !this.isDragging) {
      this.neuralGroup.rotation.y = time * 0.28 + this.mouse.x * 0.5;
      this.neuralGroup.rotation.x = Math.sin(time * 0.25) * 0.12 - this.mouse.y * 0.35;
      this.nucleus.rotation.y = -time * 0.45;
      if (this.solidCore) {
        this.solidCore.rotation.y = time * 0.3;
        this.solidCore.rotation.x = -time * 0.2;
      }
      this.ring1.rotation.z = time * 0.5;
      this.ring2.rotation.x = time * 0.35;

      const scale = 1 + Math.sin(time * 2.2) * 0.03;
      this.nucleus.scale.set(scale, scale, scale);
    }

    if (this.matrixGroup && this.matrixGroup.visible && !this.isDragging) {
      this.matrixGroup.rotation.y = time * 0.2 + this.mouse.x * 0.45;
      this.matrixGroup.rotation.x = time * 0.14 - this.mouse.y * 0.25;
    }

    if (this.cyberGroup && this.cyberGroup.visible && !this.isDragging) {
      this.cyberGroup.rotation.x = time * 0.3 + this.mouse.y * 0.35;
      this.cyberGroup.rotation.y = time * 0.4 + this.mouse.x * 0.45;
    }

    this.renderer.render(this.scene, this.camera);
  }

  destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    if (this.observer) {
      this.observer.disconnect();
    }
    if (this.renderer && this.renderer.domElement) {
      this.renderer.dispose();
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
