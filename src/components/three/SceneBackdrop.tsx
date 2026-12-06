import React, { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useObservability } from '../../context/ObservabilityContext';
import { CameraRig } from './CameraRig';
import { TelemetryMesh } from './TelemetryMesh';
import { MorphingTopology } from './MorphingTopology';
import { StaticTopologyFallback } from './StaticTopologyFallback';

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export const SceneBackdrop: React.FC = () => {
  const { activeSection } = useObservability();
  const [useWebGL, setUseWebGL] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const hasWebGL = detectWebGL();

    const sync = () => {
      setUseWebGL(hasWebGL && desktopQuery.matches && !reducedMotion.matches);
    };

    sync();
    reducedMotion.addEventListener('change', sync);
    desktopQuery.addEventListener('change', sync);

    const onVisChange = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisChange);

    return () => {
      reducedMotion.removeEventListener('change', sync);
      desktopQuery.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', onVisChange);
    };
  }, []);

  if (!useWebGL) {
    return <StaticTopologyFallback />;
  }

  return (
    <div
      className="fixed inset-0 z-0"
      style={{ pointerEvents: activeSection === 'hero' ? 'auto' : 'none' }}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={tabVisible ? 'always' : 'never'}
        camera={{ position: [0.2, 0.25, 9.2], fov: 44, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[6, 6, 8]} intensity={0.9} color="#e2e8f0" />
        <pointLight position={[2.3, 0, 2.5]} intensity={1.8} color="#38bdf8" distance={14} />

        <CameraRig />
        <TelemetryMesh />
        <MorphingTopology />
      </Canvas>
    </div>
  );
};
