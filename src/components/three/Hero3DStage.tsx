import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { InViewCanvas } from './InViewCanvas';

type StageMode = 'mesh' | 'ast' | 'dag';

const SATELLITES: [number, number, number][] = [
  [1.85, 0.85, 0.4],
  [-1.8, 0.9, -0.35],
  [1.7, -0.95, -0.45],
  [-1.75, -0.85, 0.5]
];

const PACKETS = 48;

const CoreTopology: React.FC<{ mode: StageMode }> = ({ mode }) => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const packetRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const posVec = useMemo(() => new THREE.Vector3(), []);

  const curves = useMemo(() => {
    const center = new THREE.Vector3(0, 0, 0);
    return SATELLITES.map((s, idx) => {
      const start = new THREE.Vector3(...s);
      const mid = start.clone().multiplyScalar(0.5);
      mid.y += idx % 2 === 0 ? 0.45 : -0.45;
      return new THREE.QuadraticBezierCurve3(start, mid, center);
    });
  }, []);

  const linePoints = useMemo(
    () => curves.map((c) => c.getPoints(22).map((p) => [p.x, p.y, p.z] as [number, number, number])),
    [curves]
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.35;
      coreRef.current.rotation.x += dt * 0.18;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.22;
      ringARef.current.rotation.x = 1.05 + Math.sin(t * 0.5) * 0.12;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * 0.18;
      ringBRef.current.rotation.y = 0.75 + Math.cos(t * 0.4) * 0.12;
    }

    const pMesh = packetRef.current;
    if (pMesh) {
      for (let i = 0; i < PACKETS; i += 1) {
        const curveIdx = i % curves.length;
        const progress = ((t * 0.32 + i / PACKETS) % 1 + 1) % 1;
        curves[curveIdx].getPoint(progress, posVec);
        const pulse = Math.sin(progress * Math.PI);
        dummy.position.copy(posVec);
        dummy.scale.setScalar(0.038 * Math.max(0.25, pulse));
        dummy.updateMatrix();
        pMesh.setMatrixAt(i, dummy.matrix);
      }
      pMesh.instanceMatrix.needsUpdate = true;
    }
  });

  const accentHex = mode === 'mesh' ? '#e5b978' : mode === 'ast' ? '#64d2a3' : '#7aa2f7';

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 5, 5]} intensity={1.1} color="#fff5e6" />
      <pointLight position={[0, 0, 2.2]} intensity={1.5} color={accentHex} distance={8} />

      {/* Central Faceted Core */}
      <mesh ref={coreRef}>
        {mode === 'mesh' ? (
          <icosahedronGeometry args={[0.68, 1]} />
        ) : mode === 'ast' ? (
          <octahedronGeometry args={[0.74, 1]} />
        ) : (
          <torusKnotGeometry args={[0.46, 0.14, 64, 12]} />
        )}
        <meshStandardMaterial
          color="#161e2e"
          emissive={accentHex}
          emissiveIntensity={0.28}
          roughness={0.32}
          metalness={0.75}
          flatShading
        />
      </mesh>

      {/* Wireframe shell */}
      <mesh scale={1.18}>
        <icosahedronGeometry args={[0.68, 1]} />
        <meshBasicMaterial color={accentHex} wireframe transparent opacity={0.32} />
      </mesh>

      {/* Orbital Telemetry Rings */}
      <mesh ref={ringARef}>
        <torusGeometry args={[1.45, 0.012, 8, 64]} />
        <meshBasicMaterial color={accentHex} transparent opacity={0.35} />
      </mesh>
      <mesh ref={ringBRef}>
        <torusGeometry args={[1.85, 0.01, 8, 64]} />
        <meshBasicMaterial color="#4b5a78" transparent opacity={0.35} />
      </mesh>

      {/* 4 Cloud Provider Satellites + Bezier Streams */}
      {linePoints.map((pts, i) => (
        <Line key={i} points={pts} color={accentHex} lineWidth={1.1} transparent opacity={0.35} />
      ))}

      {SATELLITES.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh>
            <octahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial color="#1a2438" emissive={accentHex} emissiveIntensity={0.75} />
          </mesh>
        </group>
      ))}

      {/* Streaming Instanced Telemetry Packets */}
      <instancedMesh ref={packetRef} args={[undefined, undefined, PACKETS]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial
          color={accentHex}
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
};

export const Hero3DStage: React.FC = () => {
  const [mode, setMode] = useState<StageMode>('mesh');

  return (
    <div className="ribbon-well relative h-[300px] w-full overflow-hidden sm:h-[350px] lg:h-[380px]">
      <div className="pointer-events-none absolute top-3 left-3.5 z-10 flex items-center gap-2 font-mono text-[11px] text-[var(--color-muted)]">
        <span className="inline-block h-2 w-2 rounded-full bg-[var(--color-healthy)]" />
        <span>3D System Core · Drag to orbit</span>
      </div>

      <div className="absolute right-3 bottom-3 z-10 flex items-center gap-1 rounded-full border border-[var(--color-rule-2)] bg-[var(--color-surface-elevated)] p-1 backdrop-blur-sm">
        {(
          [
            ['mesh', 'OTel Mesh'],
            ['ast', 'AST Index'],
            ['dag', 'Batch DAG']
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            aria-pressed={mode === id}
            className={`rounded-full px-2.5 py-1 font-mono text-[11px] transition-colors ${
              mode === id
                ? 'bg-[var(--color-accent)] font-medium text-[var(--color-accent-ink)]'
                : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <InViewCanvas
        className="h-full w-full cursor-grab active:cursor-grabbing"
        camera={{ position: [0, 0.2, 4.6], fov: 44 }}
        fallback={
          <div className="flex h-full w-full items-center justify-center">
            <svg viewBox="0 0 320 180" className="h-40 w-72" aria-hidden="true">
              <ellipse cx="160" cy="90" rx="110" ry="42" fill="none" stroke="var(--color-rule-2)" strokeDasharray="4 4" />
              <ellipse cx="160" cy="90" rx="72" ry="28" fill="none" stroke="var(--color-accent)" strokeOpacity="0.5" />
              <polygon points="160,58 188,90 160,122 132,90" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" />
              <circle cx="62" cy="56" r="4" fill="var(--color-accent)" />
              <circle cx="258" cy="56" r="4" fill="var(--color-accent)" />
              <circle cx="66" cy="126" r="4" fill="var(--color-healthy)" />
              <circle cx="254" cy="126" r="4" fill="var(--color-healthy)" />
            </svg>
          </div>
        }
      >
        <CoreTopology mode={mode} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.9} />
      </InViewCanvas>
    </div>
  );
};
