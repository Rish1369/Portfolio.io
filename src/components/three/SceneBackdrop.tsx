import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useObservability } from '../../context/ObservabilityContext';

const COLS = 34;
const ROWS = 16;
const COUNT = COLS * ROWS;

const SECTION_TINT: Record<string, string> = {
  hero: '#e5b978',
  experience: '#64d2a3',
  projects: '#e5b978',
  stack: '#7aa2f7',
  repositories: '#64d2a3',
  record: '#e5b978',
  contact: '#7aa2f7'
};

const WaveField: React.FC = () => {
  const { activeSection } = useObservability();
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const targetColor = useMemo(
    () => new THREE.Color(SECTION_TINT[activeSection] ?? '#e5b978'),
    [activeSection]
  );

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime * 0.55;

    if (matRef.current) {
      matRef.current.color.lerp(targetColor, Math.min(delta * 2.5, 1));
    }

    let idx = 0;
    for (let r = 0; r < ROWS; r += 1) {
      for (let c = 0; c < COLS; c += 1) {
        const x = (c - COLS / 2) * 0.62;
        const z = (r - ROWS / 2) * 0.62 - 2.5;
        const wave =
          Math.sin(x * 0.42 + t) * 0.22 +
          Math.cos(z * 0.48 + t * 0.8) * 0.18;

        dummy.position.set(x, -3.35 + wave, z);
        const depthFade = 1 - r / ROWS;
        dummy.scale.setScalar(0.022 + depthFade * 0.018);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);
        idx += 1;
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, COUNT]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial ref={matRef} color="#e5b978" transparent opacity={0.26} depthWrite={false} />
    </instancedMesh>
  );
};

export const SceneBackdrop: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 768px)');
    let webglOk = false;
    try {
      const c = document.createElement('canvas');
      webglOk = Boolean(c.getContext('webgl2') || c.getContext('webgl'));
    } catch {
      webglOk = false;
    }

    const sync = () => setEnabled(webglOk && desktop.matches && !reduced.matches);
    sync();
    reduced.addEventListener('change', sync);
    desktop.addEventListener('change', sync);

    const onVis = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);

    return () => {
      reduced.removeEventListener('change', sync);
      desktop.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-x-0 top-0 h-[520px] opacity-[0.16]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--color-rule) 1px, transparent 1px), linear-gradient(to bottom, var(--color-rule) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 12%, black 15%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 12%, black 15%, transparent 75%)'
        }}
      />

      {enabled && (
        <div className="absolute inset-x-0 bottom-0 h-[46vh] opacity-75">
          <Canvas
            dpr={[1, 1.4]}
            frameloop={visible ? 'always' : 'never'}
            camera={{ position: [0, 0.5, 6.8], fov: 46, near: 0.1, far: 40 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <WaveField />
          </Canvas>
        </div>
      )}
    </div>
  );
};
