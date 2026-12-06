import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { InViewCanvas } from './InViewCanvas';

const LAYER_COLORS = ['#e5b978', '#64d2a3', '#7aa2f7', '#c099ff'];
const LAYER_Y = [1.05, 0.35, -0.35, -1.05];

const IsometricStackScene: React.FC<{ activeLayer: number }> = ({ activeLayer }) => {
  const groupRef = useRef<THREE.Group>(null);
  const busRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const pillars: [number, number][] = useMemo(
    () => [
      [-1.05, -0.65],
      [1.05, -0.65],
      [-1.05, 0.65],
      [1.05, 0.65]
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = -0.62 + Math.sin(t * 0.3) * 0.14;
      groupRef.current.rotation.x = 0.38;
    }

    const mesh = busRef.current;
    if (mesh) {
      for (let i = 0; i < 16; i += 1) {
        const col = pillars[i % pillars.length];
        const prog = ((t * 0.45 + i / 16) % 1 + 1) % 1;
        const y = THREE.MathUtils.lerp(-1.05, 1.05, prog);
        dummy.position.set(col[0], y, col[1]);
        dummy.scale.setScalar(0.045);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 4]} intensity={1.1} color="#ffffff" />

      {/* Vertical Data Bus Pillars */}
      {pillars.map(([px, pz], idx) => (
        <Line
          key={idx}
          points={[
            [px, -1.05, pz],
            [px, 1.05, pz]
          ]}
          color="#3b4863"
          lineWidth={1}
          transparent
          opacity={0.45}
        />
      ))}

      {/* 4 Architectural Stack Slabs */}
      {LAYER_Y.map((y, idx) => {
        const isSelected = activeLayer === idx;
        const col = LAYER_COLORS[idx];
        return (
          <group key={idx} position={[0, y, 0]}>
            <mesh scale={isSelected ? [1.06, 1, 1.06] : [1, 1, 1]}>
              <boxGeometry args={[2.5, 0.12, 1.65]} />
              <meshStandardMaterial
                color="#161f32"
                emissive={col}
                emissiveIntensity={isSelected ? 0.55 : 0.15}
                roughness={0.35}
                metalness={0.65}
                transparent
                opacity={isSelected ? 0.95 : 0.72}
              />
            </mesh>
            <mesh scale={isSelected ? [1.07, 1.05, 1.07] : [1.01, 1.02, 1.01]}>
              <boxGeometry args={[2.5, 0.12, 1.65]} />
              <meshBasicMaterial
                color={col}
                wireframe
                transparent
                opacity={isSelected ? 0.65 : 0.22}
              />
            </mesh>
          </group>
        );
      })}

      {/* Vertical Bus Packets */}
      <instancedMesh ref={busRef} args={[undefined, undefined, 16]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial
          color={LAYER_COLORS[activeLayer] ?? '#e5b978'}
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
};

const LAYER_META = [
  { name: 'Layer 01 · Services & Queues', desc: 'FastAPI, Django, Celery, Redis, Docker' },
  { name: 'Layer 02 · AI & Observability', desc: 'OpenTelemetry, FAISS, LangChain, Bedrock' },
  { name: 'Layer 03 · Storage Engines', desc: 'ClickHouse, PostgreSQL, SQL Server, ES' },
  { name: 'Layer 04 · Core Languages', desc: 'Python, TypeScript, Java, SQL, Linux' }
];

export const Stack3DLayerStage: React.FC<{
  activeLayer: number;
  onSelectLayer: (idx: number) => void;
}> = ({ activeLayer, onSelectLayer }) => {
  return (
    <div className="ribbon-card mb-8 grid grid-cols-1 items-center gap-6 p-6 sm:p-7 lg:grid-cols-12">
      <div className="ribbon-well relative h-[260px] overflow-hidden sm:h-[290px] lg:col-span-5">
        <div className="pointer-events-none absolute top-2.5 left-3 z-10 font-mono text-[11px] text-[var(--color-muted)]">
          3D Architecture Stack · Drag to inspect
        </div>
        <InViewCanvas
          className="h-full w-full cursor-grab active:cursor-grabbing"
          camera={{ position: [0, 0.4, 4.4], fov: 42 }}
          fallback={
            <div className="flex h-full items-center justify-center font-mono text-xs text-[var(--color-muted)]">
              4-Layer System Architecture
            </div>
          }
        >
          <IsometricStackScene activeLayer={activeLayer} />
          <OrbitControls enableZoom={false} enablePan={false} />
        </InViewCanvas>
      </div>

      <div className="space-y-2.5 lg:col-span-7">
        <div className="mb-2 text-xs font-medium text-[var(--color-muted)]">
          Select an architectural plane to highlight its layer in 3D:
        </div>
        {LAYER_META.map((layer, idx) => {
          const isSelected = activeLayer === idx;
          return (
            <button
              key={layer.name}
              type="button"
              onClick={() => onSelectLayer(idx)}
              className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius-md)] border px-4 py-2.5 text-left transition-colors ${
                isSelected
                  ? 'border-[var(--color-accent-border)] bg-[var(--color-accent-wash)]'
                  : 'border-[var(--color-rule)] bg-[var(--color-paper)] hover:border-[var(--color-rule-2)]'
              }`}
            >
              <div>
                <div className="text-sm font-medium text-[var(--color-ink)]">{layer.name}</div>
                <div className="font-mono text-xs text-[var(--color-muted)]">{layer.desc}</div>
              </div>
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: LAYER_COLORS[idx] }}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};
