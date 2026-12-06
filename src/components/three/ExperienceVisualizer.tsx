import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { InViewCanvas } from './InViewCanvas';

export type ExperienceRoleId = 'solytics' | 'alliancebernstein' | 'gdsc';

interface RoleDiagramSpec {
  title: string;
  subtitle: string;
  accent: string;
  sources: string[];
  processor: string;
  processorSub: string;
  sink: string;
  sinkMetric: string;
}

const ROLE_DIAGRAMS: Record<ExperienceRoleId, RoleDiagramSpec> = {
  solytics: {
    title: 'Multi-Cloud OTel Fan-In Pipeline',
    subtitle: 'Solytics Partners · Nimbus Uno Platform',
    accent: '#e5b978',
    sources: ['AWS Bedrock', 'Azure Foundry', 'LangSmith'],
    processor: 'OTel + RBAC Redactor',
    processorSub: '2,500+ test lines',
    sink: 'ClickHouse + ES',
    sinkMetric: '4 Cloud Providers'
  },
  alliancebernstein: {
    title: 'Declarative Batch Rule Validator',
    subtitle: 'AllianceBernstein · Control-M & SQL Server',
    accent: '#64d2a3',
    sources: ['Job XML', 'Schedule JSON', 'Resource Quotas'],
    processor: '25+ Rule DAG Engine',
    processorSub: 'Pre-deploy check',
    sink: 'MS SQL Server',
    sinkMetric: '-20% (~400 MB/mo)'
  },
  gdsc: {
    title: 'High-Concurrency Event Infrastructure',
    subtitle: 'GDSC AIT Pune · Chapter Portals',
    accent: '#7aa2f7',
    sources: ['Web Clients', 'QR Check-in', 'Team API'],
    processor: 'FastAPI + Docker Pool',
    processorSub: 'CI/CD gated',
    sink: 'PostgreSQL ACID',
    sinkMetric: '1,500+ Concurrent'
  }
};

const Role3DGraph: React.FC<{ roleId: ExperienceRoleId; accent: string }> = ({ roleId, accent }) => {
  const groupRef = useRef<THREE.Group>(null);
  const packetRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const layout = useMemo(() => {
    if (roleId === 'solytics') {
      const nodes: [number, number, number][] = [
        [-1.5, 0.85, 0.2],
        [-1.5, 0.0, -0.3],
        [-1.5, -0.85, 0.2],
        [0.0, 0.0, 0.0],
        [1.45, 0.45, 0.1],
        [1.45, -0.45, -0.1]
      ];
      const edges: [number, number][] = [
        [0, 3],
        [1, 3],
        [2, 3],
        [3, 4],
        [3, 5]
      ];
      return { nodes, edges };
    }
    if (roleId === 'alliancebernstein') {
      const nodes: [number, number, number][] = [
        [-1.45, 0.0, 0.0],
        [-0.3, 0.8, 0.3],
        [-0.3, -0.8, -0.3],
        [0.75, 0.0, 0.0],
        [1.6, 0.0, 0.0]
      ];
      const edges: [number, number][] = [
        [0, 1],
        [0, 2],
        [1, 3],
        [2, 3],
        [3, 4]
      ];
      return { nodes, edges };
    }
    // gdsc ring cluster
    const nodes: [number, number, number][] = [
      [0, 0, 0],
      [1.35, 0.55, 0.2],
      [-1.35, 0.55, -0.2],
      [1.1, -0.75, -0.3],
      [-1.1, -0.75, 0.3],
      [0, 1.1, -0.25]
    ];
    const edges: [number, number][] = [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
      [1, 3],
      [2, 4]
    ];
    return { nodes, edges };
  }, [roleId]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.35) * 0.32;
      groupRef.current.rotation.x = Math.cos(t * 0.25) * 0.12;
    }

    const pMesh = packetRef.current;
    if (pMesh) {
      const total = 24;
      for (let i = 0; i < total; i += 1) {
        const edge = layout.edges[i % layout.edges.length];
        const a = layout.nodes[edge[0]];
        const b = layout.nodes[edge[1]];
        const prog = ((t * 0.55 + i / total) % 1 + 1) % 1;
        dummy.position.set(
          THREE.MathUtils.lerp(a[0], b[0], prog),
          THREE.MathUtils.lerp(a[1], b[1], prog),
          THREE.MathUtils.lerp(a[2], b[2], prog)
        );
        dummy.scale.setScalar(0.05 * Math.max(0.3, Math.sin(prog * Math.PI)));
        dummy.updateMatrix();
        pMesh.setMatrixAt(i, dummy.matrix);
      }
      pMesh.instanceMatrix.needsUpdate = true;
    }
    void dt;
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.65} />
      <directionalLight position={[3, 4, 5]} intensity={1.0} color="#ffffff" />
      <pointLight position={[0, 0, 2.2]} intensity={1.4} color={accent} distance={7} />

      {layout.edges.map(([i, j], idx) => (
        <Line
          key={`${roleId}-e-${idx}`}
          points={[layout.nodes[i], layout.nodes[j]]}
          color={accent}
          lineWidth={1.3}
          transparent
          opacity={0.42}
        />
      ))}

      {layout.nodes.map((pos, idx) => {
        const isHub = (roleId === 'solytics' && idx === 3) || (roleId !== 'solytics' && idx === 0);
        return (
          <group key={`${roleId}-n-${idx}`} position={pos}>
            <mesh>
              {isHub ? (
                <icosahedronGeometry args={[0.34, 1]} />
              ) : (
                <boxGeometry args={[0.28, 0.28, 0.28]} />
              )}
              <meshStandardMaterial
                color="#172033"
                emissive={accent}
                emissiveIntensity={isHub ? 0.55 : 0.28}
                roughness={0.35}
                metalness={0.7}
              />
            </mesh>
            <mesh scale={1.16}>
              {isHub ? (
                <icosahedronGeometry args={[0.34, 1]} />
              ) : (
                <boxGeometry args={[0.28, 0.28, 0.28]} />
              )}
              <meshBasicMaterial color={accent} wireframe transparent opacity={0.35} />
            </mesh>
          </group>
        );
      })}

      <instancedMesh ref={packetRef} args={[undefined, undefined, 24]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial
          color={accent}
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
};

export const ExperienceVisualizer: React.FC<{
  activeRole: ExperienceRoleId;
  onSelectRole: (id: ExperienceRoleId) => void;
}> = ({ activeRole, onSelectRole }) => {
  const spec = ROLE_DIAGRAMS[activeRole];

  return (
    <div className="ribbon-card mb-8 p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-rule)] pb-4">
        <div>
          <div className="text-base font-medium text-[var(--color-ink)]" style={{ fontFamily: 'var(--font-display)' }}>
            {spec.title}
          </div>
          <div className="mt-0.5 font-mono text-xs text-[var(--color-muted)]">{spec.subtitle}</div>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Select role architecture">
          {(
            [
              ['solytics', 'Solytics Partners'],
              ['alliancebernstein', 'AllianceBernstein'],
              ['gdsc', 'GDSC AIT']
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeRole === id}
              onClick={() => onSelectRole(id)}
              className={`min-h-[34px] rounded-full border px-3 text-xs font-medium transition-colors ${
                activeRole === id
                  ? 'border-[var(--color-accent-border)] bg-[var(--color-accent-wash)] text-[var(--color-accent)]'
                  : 'border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-muted)] hover:text-[var(--color-ink)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
        {/* Left: Crisp Animated Vector System Pipeline Schematic */}
        <div className="ribbon-well p-4 lg:col-span-7">
          <svg viewBox="0 0 540 190" className="h-auto w-full" role="img" aria-label={spec.title}>
            {/* Animated connection paths */}
            {[38, 95, 152].map((y, idx) => (
              <g key={y}>
                <path
                  d={`M 142 ${y} C 185 ${y}, 185 95, 218 95`}
                  fill="none"
                  stroke="var(--color-rule-2)"
                  strokeWidth="1.5"
                />
                <circle r="3" fill={spec.accent}>
                  <animateMotion
                    dur={`${2.1 + idx * 0.35}s`}
                    repeatCount="indefinite"
                    path={`M 142 ${y} C 185 ${y}, 185 95, 218 95`}
                  />
                </circle>
              </g>
            ))}

            <path d="M 358 95 L 402 95" fill="none" stroke="var(--color-rule-2)" strokeWidth="1.5" />
            <circle r="3.5" fill={spec.accent}>
              <animateMotion dur="1.6s" repeatCount="indefinite" path="M 358 95 L 402 95" />
            </circle>

            {/* 3 Source Nodes */}
            {spec.sources.map((src, idx) => {
              const y = 20 + idx * 57;
              return (
                <g key={src} transform={`translate(12, ${y})`}>
                  <rect
                    width="130"
                    height="36"
                    rx="8"
                    fill="var(--color-paper-2)"
                    stroke="var(--color-rule-2)"
                  />
                  <circle cx="16" cy="18" r="3.5" fill={spec.accent} />
                  <text
                    x="28"
                    y="22"
                    fill="var(--color-ink)"
                    fontSize="11"
                    fontFamily="var(--font-mono)"
                  >
                    {src}
                  </text>
                </g>
              );
            })}

            {/* Central Engine Node */}
            <g transform="translate(218, 56)">
              <rect
                width="140"
                height="78"
                rx="12"
                fill="var(--color-paper-2)"
                stroke={spec.accent}
                strokeOpacity="0.65"
              />
              <text
                x="70"
                y="34"
                textAnchor="middle"
                fill="var(--color-ink)"
                fontSize="11.5"
                fontWeight="500"
                fontFamily="var(--font-display)"
              >
                {spec.processor}
              </text>
              <text
                x="70"
                y="54"
                textAnchor="middle"
                fill="var(--color-muted)"
                fontSize="10.5"
                fontFamily="var(--font-mono)"
              >
                {spec.processorSub}
              </text>
            </g>

            {/* Output / Storage Node */}
            <g transform="translate(402, 56)">
              <rect
                width="126"
                height="78"
                rx="12"
                fill="var(--color-paper-2)"
                stroke="var(--color-rule-2)"
              />
              <text
                x="63"
                y="34"
                textAnchor="middle"
                fill="var(--color-ink)"
                fontSize="11.5"
                fontWeight="500"
                fontFamily="var(--font-display)"
              >
                {spec.sink}
              </text>
              <text
                x="63"
                y="55"
                textAnchor="middle"
                fill={spec.accent}
                fontSize="11"
                fontWeight="500"
                fontFamily="var(--font-mono)"
              >
                {spec.sinkMetric}
              </text>
            </g>
          </svg>
        </div>

        {/* Right: Interactive 3D Role Topology Stage */}
        <div className="ribbon-well relative h-[250px] overflow-hidden sm:h-[280px] lg:col-span-5">
          <div className="pointer-events-none absolute top-2.5 left-3 z-10 font-mono text-[11px] text-[var(--color-muted)]">
            3D Node Topology · Drag to rotate
          </div>
          <InViewCanvas
            className="h-full w-full cursor-grab active:cursor-grabbing"
            camera={{ position: [0, 0.2, 4.4], fov: 44 }}
            fallback={
              <div className="flex h-full items-center justify-center font-mono text-xs text-[var(--color-muted)]">
                {spec.title}
              </div>
            }
          >
            <Role3DGraph roleId={activeRole} accent={spec.accent} />
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
          </InViewCanvas>
        </div>
      </div>
    </div>
  );
};
