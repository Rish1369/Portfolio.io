import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useObservability } from '../../context/ObservabilityContext';

const SECTION_CAMERA: Record<string, { pos: [number, number, number]; look: [number, number, number] }> = {
  hero: { pos: [0.25, 0.2, 9.1], look: [1.35, 0.0, 0] },
  experience: { pos: [-0.8, 3.2, 13.8], look: [0.5, -0.4, 0] },
  projects: { pos: [1.1, 0.9, 10.6], look: [1.8, -0.1, 0] },
  stack: { pos: [0.4, 1.8, 12.6], look: [1.2, 0, 0] },
  repositories: { pos: [-0.4, 2.2, 13.2], look: [0.8, -0.2, 0] },
  record: { pos: [0.1, 1.6, 13.6], look: [1.0, 0, 0] },
  contact: { pos: [0.5, 0.7, 11.4], look: [1.4, 0, 0] }
};

export const CameraRig: React.FC = () => {
  const { activeSection } = useObservability();
  const { camera } = useThree();
  const pointerRef = useRef({ x: 0, y: 0 });
  const lookTargetRef = useRef(new THREE.Vector3(1.35, 0, 0));

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const preset = SECTION_CAMERA[activeSection] ?? SECTION_CAMERA.hero;
    const parallaxScale = activeSection === 'hero' ? 0.55 : 0.25;

    const targetX = preset.pos[0] + pointerRef.current.x * parallaxScale;
    const targetY = preset.pos[1] + pointerRef.current.y * (parallaxScale * 0.65);
    const targetZ = preset.pos[2];

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3.2, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 3.2, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3.2, dt);

    lookTargetRef.current.x = THREE.MathUtils.damp(lookTargetRef.current.x, preset.look[0], 3.2, dt);
    lookTargetRef.current.y = THREE.MathUtils.damp(lookTargetRef.current.y, preset.look[1], 3.2, dt);
    lookTargetRef.current.z = THREE.MathUtils.damp(lookTargetRef.current.z, preset.look[2], 3.2, dt);

    camera.lookAt(lookTargetRef.current);
  });

  return null;
};
