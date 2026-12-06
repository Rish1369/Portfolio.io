import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { projectsData } from '../../data/projectsData.ts';
import { useObservability } from '../../context/ObservabilityContext';

const TONE_COLOR: Record<'cyan' | 'emerald' | 'amber', string> = {
  cyan: '#8294b4',
  emerald: '#80bfa5',
  amber: '#e5b978'
};

export const MorphingTopology: React.FC = () => {
  const { activeSection, hoveredProjectId, selectedProjectId, wireframeMode } = useObservability();
  const gridRef = useRef<THREE.GridHelper>(null);
  const topoRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);

  const activeProject = useMemo(() => {
    const id = selectedProjectId ?? hoveredProjectId;
    return projectsData.find((p) => p.id === id) ?? projectsData[0];
  }, [hoveredProjectId, selectedProjectId]);

  const targetColor = useMemo(() => {
    return new THREE.Color(TONE_COLOR[activeProject.accentTone]);
  }, [activeProject]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (gridRef.current) {
      const targetGridY = activeSection === 'experience' ? -2.35 : -4.2;
      gridRef.current.position.y = THREE.MathUtils.damp(gridRef.current.position.y, targetGridY, 2.2, dt);
      const gridMat = gridRef.current.material as THREE.Material;
      const wantOpacity = activeSection === 'experience' ? 0.28 : wireframeMode ? 0.22 : 0.06;
      gridMat.transparent = true;
      gridMat.opacity = THREE.MathUtils.damp(gridMat.opacity, wantOpacity, 2.5, dt);
    }

    if (topoRef.current && matRef.current) {
      const isProjects = activeSection === 'projects';
      const targetScale = isProjects ? 1.4 : wireframeMode ? 1.05 : 0.6;
      topoRef.current.scale.x = THREE.MathUtils.damp(topoRef.current.scale.x, targetScale, 2.2, dt);
      topoRef.current.scale.y = THREE.MathUtils.damp(topoRef.current.scale.y, targetScale, 2.2, dt);
      topoRef.current.scale.z = THREE.MathUtils.damp(topoRef.current.scale.z, targetScale, 2.2, dt);

      topoRef.current.rotation.y += dt * (isProjects ? 0.12 : 0.05);
      topoRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.18) * 0.12;

      matRef.current.color.lerp(targetColor, dt * 3);
      const wantTopoOpacity = isProjects ? 0.22 : wireframeMode ? 0.18 : 0.04;
      matRef.current.opacity = THREE.MathUtils.damp(matRef.current.opacity, wantTopoOpacity, 2.5, dt);
    }
  });

  const geometryKey = activeProject.topologyMode;

  return (
    <group>
      <gridHelper ref={gridRef} args={[28, 28, '#283246', '#212a3c']} position={[0, -3.5, -1]} />

      <mesh ref={topoRef} position={[2.6, 0.1, -2.5]}>
        {geometryKey === 'dag' ? (
          <dodecahedronGeometry args={[1.3, 0]} />
        ) : geometryKey === 'hash-ring' ? (
          <torusGeometry args={[1.25, 0.3, 12, 32]} />
        ) : geometryKey === 'ast-cluster' ? (
          <octahedronGeometry args={[1.4, 1]} />
        ) : (
          <icosahedronGeometry args={[1.35, 1]} />
        )}
        <meshBasicMaterial ref={matRef} color="#e5b978" wireframe transparent opacity={0.08} />
      </mesh>
    </group>
  );
};
