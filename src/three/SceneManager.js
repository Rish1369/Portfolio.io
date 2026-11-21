import * as THREE from 'three';

export class SceneManager {
  constructor(canvasContainer) {
    this.container = canvasContainer;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.z = 24;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;
    this.container.appendChild(this.renderer.domElement);

    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.scrollProgress = 0;
    this.clock = new THREE.Clock();
    this.currentMode = 'neural'; // 'neural', 'matrix', 'cyber'

    this.initLights();
    this.initParticleDust();
    this.initNeuralCore();
    this.initQuantumMatrix();
    this.initCyberTorus();
    this.bindEvents();
    this.animate();
  }

  initLights() {
    this.ambientLight = new THREE.AmbientLight(0x0a1020, 2.5);
    this.scene.add(this.ambientLight);

    this.cyanLight = new THREE.PointLight(0x00f2fe, 40, 50);
    this.cyanLight.position.set(10, 10, 10);
    this.scene.add(this.cyanLight);

    this.purpleLight = new THREE.PointLight(0x9d4edd, 35, 50);
    this.purpleLight.position.set(-10, -8, 8);
    this.scene.add(this.purpleLight);

    this.emeraldLight = new THREE.PointLight(0x10b981, 20, 40);
    this.emeraldLight.position.set(0, 12, -5);
    this.scene.add(this.emeraldLight);
  }

  initParticleDust() {
    const particleCount = 1200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    const color1 = new THREE.Color(0x00f2fe);
    const color2 = new THREE.Color(0x7928ca);
    const color3 = new THREE.Color(0x38bdf8);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;

      const mixed = Math.random();
      const c = mixed < 0.4 ? color1 : mixed < 0.8 ? color2 : color3;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      sizes[i] = Math.random() * 2.5 + 0.5;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    // Custom point material with soft glow
    const material = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending
    });

    this.dustParticles = new THREE.Points(geometry, material);
    this.scene.add(this.dustParticles);
  }

  initNeuralCore() {
    this.neuralGroup = new THREE.Group();

    // 1. Inner glowing nucleus
    const nucleusGeo = new THREE.IcosahedronGeometry(2.4, 2);
    const nucleusMat = new THREE.MeshStandardMaterial({
      color: 0x051329,
      emissive: 0x00f2fe,
      emissiveIntensity: 0.8,
      wireframe: true,
      roughness: 0.2,
      metalness: 0.8
    });
    this.nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    this.neuralGroup.add(this.nucleus);

    // 2. Outer geodesic shell
    const outerGeo = new THREE.IcosahedronGeometry(3.6, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    this.outerShell = new THREE.Mesh(outerGeo, outerMat);
    this.neuralGroup.add(this.outerShell);

    // 3. Floating Node Vertices
    const pos = outerGeo.attributes.position;
    const nodeGroup = new THREE.Group();
    const nodeGeo = new THREE.SphereGeometry(0.12, 12, 12);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0x00f2fe });

    for (let i = 0; i < pos.count; i++) {
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(pos.getX(i), pos.getY(i), pos.getZ(i));
      nodeGroup.add(node);
    }
    this.nodeGroup = nodeGroup;
    this.neuralGroup.add(nodeGroup);

    // 4. Orbiting Data Rings
    const ringGeo1 = new THREE.TorusGeometry(5.0, 0.03, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x00f2fe,
      transparent: true,
      opacity: 0.5
    });
    this.ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    this.ring1.rotation.x = Math.PI / 3;
    this.neuralGroup.add(this.ring1);

    const ringGeo2 = new THREE.TorusGeometry(5.8, 0.02, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x9d4edd,
      transparent: true,
      opacity: 0.4
    });
    this.ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    this.ring2.rotation.y = Math.PI / 4;
    this.neuralGroup.add(this.ring2);

    this.neuralGroup.position.set(5.5, 0, 0); // Positioned to right on hero for visual balance
    this.scene.add(this.neuralGroup);
  }

  initQuantumMatrix() {
    this.matrixGroup = new THREE.Group();
    this.matrixGroup.visible = false;

    const count = 70;
    const nodes = [];
    const sphereGeo = new THREE.SphereGeometry(0.18, 12, 12);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0x00f2fe,
      emissive: 0x00f2fe,
      emissiveIntensity: 0.6
    });

    for (let i = 0; i < count; i++) {
      const node = new THREE.Mesh(sphereGeo, sphereMat);
      node.position.set(
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 10
      );
      this.matrixGroup.add(node);
      nodes.push(node);
    }

    // Connect close nodes with lines
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.25
    });

    const linePoints = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = nodes[i].position.distanceTo(nodes[j].position);
        if (dist < 4.2) {
          linePoints.push(nodes[i].position.clone());
          linePoints.push(nodes[j].position.clone());
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
    const lineMesh = new THREE.LineSegments(lineGeo, lineMat);
    this.matrixGroup.add(lineMesh);

    this.matrixGroup.position.set(5.5, 0, 0);
    this.scene.add(this.matrixGroup);
  }

  initCyberTorus() {
    this.cyberGroup = new THREE.Group();
    this.cyberGroup.visible = false;

    const torusGeo = new THREE.TorusKnotGeometry(2.8, 0.75, 128, 32, 2, 3);
    const torusMat = new THREE.MeshStandardMaterial({
      color: 0x0b132b,
      roughness: 0.1,
      metalness: 0.9,
      wireframe: true,
      emissive: 0x7928ca,
      emissiveIntensity: 0.4
    });
    this.torus = new THREE.Mesh(torusGeo, torusMat);
    this.cyberGroup.add(this.torus);

    // Orbiting particle halo
    const haloCount = 300;
    const haloGeo = new THREE.BufferGeometry();
    const haloPos = new Float32Array(haloCount * 3);
    for (let i = 0; i < haloCount; i++) {
      const u = Math.random() * Math.PI * 2;
      const r = 4.5 + Math.random() * 1.5;
      haloPos[i * 3] = Math.cos(u) * r;
      haloPos[i * 3 + 1] = (Math.random() - 0.5) * 2;
      haloPos[i * 3 + 2] = Math.sin(u) * r;
    }
    haloGeo.setAttribute('position', new THREE.BufferAttribute(haloPos, 3));
    const haloMat = new THREE.PointsMaterial({
      size: 0.12,
      color: 0x00f2fe,
      transparent: true,
      opacity: 0.7
    });
    this.halo = new THREE.Points(haloGeo, haloMat);
    this.cyberGroup.add(this.halo);

    this.cyberGroup.position.set(5.5, 0, 0);
    this.scene.add(this.cyberGroup);
  }

  setMode(mode) {
    this.currentMode = mode;
    this.neuralGroup.visible = (mode === 'neural');
    this.matrixGroup.visible = (mode === 'matrix');
    this.cyberGroup.visible = (mode === 'cyber');

    // Trigger visual pulse
    this.triggerPulse();
  }

  triggerPulse() {
    if (this.cyanLight) {
      const origIntensity = 40;
      this.cyanLight.intensity = 100;
      setTimeout(() => {
        this.cyanLight.intensity = origIntensity;
      }, 350);
    }
  }

  bindEvents() {
    window.addEventListener('mousemove', (e) => {
      this.mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    window.addEventListener('scroll', () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      this.scrollProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    }, { passive: true });

    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Responsive positioning for mobile vs desktop
      const isMobile = window.innerWidth < 992;
      const targetX = isMobile ? 0 : 5.5;
      const targetY = isMobile ? 3 : 0;
      this.neuralGroup.position.set(targetX, targetY, 0);
      this.matrixGroup.position.set(targetX, targetY, 0);
      this.cyberGroup.position.set(targetX, targetY, 0);
    });

    // Initial mobile check
    if (window.innerWidth < 992) {
      this.neuralGroup.position.set(0, 3, 0);
      this.matrixGroup.position.set(0, 3, 0);
      this.cyberGroup.position.set(0, 3, 0);
    }
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const delta = this.clock.getDelta();
    const time = this.clock.getElapsedTime();

    // Smooth mouse lerp
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

    // Scroll-driven camera dynamics
    const scrollOffsetY = this.scrollProgress * 15;
    this.camera.position.y = -scrollOffsetY + (this.mouse.y * 1.2);
    this.camera.position.x = this.mouse.x * 1.5;

    // Dust particles drift
    if (this.dustParticles) {
      this.dustParticles.rotation.y = time * 0.03;
      this.dustParticles.rotation.x = time * 0.015;
    }

    // Neural Core Animations
    if (this.neuralGroup && this.neuralGroup.visible) {
      this.neuralGroup.rotation.y = time * 0.25 + this.mouse.x * 0.8;
      this.neuralGroup.rotation.x = Math.sin(time * 0.2) * 0.15 - this.mouse.y * 0.5;

      this.nucleus.rotation.y = -time * 0.4;
      this.outerShell.rotation.z = time * 0.15;
      this.ring1.rotation.z = time * 0.5;
      this.ring2.rotation.x = time * 0.35;

      // Subtle breath scale
      const scale = 1 + Math.sin(time * 2) * 0.04;
      this.nucleus.scale.set(scale, scale, scale);
    }

    // Quantum Matrix Animations
    if (this.matrixGroup && this.matrixGroup.visible) {
      this.matrixGroup.rotation.y = time * 0.18 + this.mouse.x * 0.6;
      this.matrixGroup.rotation.x = time * 0.12 - this.mouse.y * 0.4;
    }

    // Cyber Torus Animations
    if (this.cyberGroup && this.cyberGroup.visible) {
      this.cyberGroup.rotation.x = time * 0.3 + this.mouse.y * 0.5;
      this.cyberGroup.rotation.y = time * 0.4 + this.mouse.x * 0.7;
      this.halo.rotation.z = -time * 0.5;
    }

    // Dynamic light movement
    this.cyanLight.position.x = Math.sin(time * 0.7) * 12 + 4;
    this.cyanLight.position.y = Math.cos(time * 0.5) * 10;
    this.purpleLight.position.x = -Math.cos(time * 0.6) * 12;
    this.purpleLight.position.y = Math.sin(time * 0.8) * 8;

    this.renderer.render(this.scene, this.camera);
  }
}
