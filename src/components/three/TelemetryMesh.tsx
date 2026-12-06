import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { TELEMETRY_NODES, useObservability } from '../../context/ObservabilityContext';
import type { TelemetryNodeSpec } from '../../types/portfolio';

const CORE_POS = new THREE.Vector3(2.35, 0.0, 0.0);
const PACKET_COUNT = 136;

interface PacketState {
  nodeIndex: number;
  t: number;
  speed: number;
  burstBoost: number;
  jitterY: number;
}

export const TelemetryMesh: React.FC = () => {
  const { activeSection, nodeBurst, triggerNodeBurst, selectedNode, wireframeMode } = useObservability();
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const [hoveredNode, setHoveredNode] = useState<TelemetryNodeSpec['id'] | null>(null);

  const curves = useMemo(() => {
    return TELEMETRY_NODES.map((node, idx) => {
      const start = new THREE.Vector3(...node.position);
      const mid = start.clone().lerp(CORE_POS, 0.5);
      mid.z += idx % 2 === 0 ? 0.65 : -0.55;
      mid.y += idx < 2 ? 0.25 : -0.25;
      return new THREE.QuadraticBezierCurve3(start, mid, CORE_POS);
    });
  }, []);

  const linePoints = useMemo(() => {
    return curves.map((curve) => curve.getPoints(28).map((p) => [p.x, p.y, p.z] as [number, number, number]));
  }, [curves]);

  const packetsRef = useRef<PacketState[]>(
    Array.from({ length: PACKET_COUNT }, (_, i) => ({
      nodeIndex: i % TELEMETRY_NODES.length,
      t: Math.random(),
      speed: 0.22 + Math.random() * 0.28,
      burstBoost: 0,
      jitterY: (Math.random() - 0.5) * 0.06
    }))
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const posVec = useMemo(() => new THREE.Vector3(), []);
  const cyanColor = useMemo(() => new THREE.Color('#38bdf8'), []);
  const emeraldColor = useMemo(() => new THREE.Color('#10b981'), []);
  const amberColor = useMemo(() => new THREE.Color('#f59e0b'), []);

  // Trigger packet velocity burst when a cloud node is clicked
  useEffect(() => {
    if (nodeBurst.nonce === 0) return;
    const nodeIdx = TELEMETRY_NODES.findIndex((n) => n.id === nodeBurst.nodeId);
    if (nodeIdx === -1) return;

    let launched = 0;
    for (const pkt of packetsRef.current) {
      if (pkt.nodeIndex === nodeIdx && launched < 24) {
        pkt.t = (launched / 24) * 0.35;
        pkt.burstBoost = 1.65;
        launched += 1;
      }
    }
  }, [nodeBurst]);

  // Update cursor when hovering interactive 3D nodes in Hero
  useEffect(() => {
    if (activeSection === 'hero' && hoveredNode) {
      document.body.style.cursor = 'pointer';
    } else {
      document.body.style.cursor = '';
    }
    return () => {
      document.body.style.cursor = '';
    };
  }, [activeSection, hoveredNode]);

  // Initialize instance colors once
  useEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;
    for (let i = 0; i < PACKET_COUNT; i += 1) {
      const mod = i % 10;
      const color = mod === 0 ? emeraldColor : mod === 9 ? amberColor : cyanColor;
      mesh.setColorAt(i, color);
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [cyanColor, emeraldColor, amberColor]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const tClock = state.clock.elapsedTime;

    const targetScale = activeSection === 'hero' ? 1 : activeSection === 'experience' ? 0.72 : 0.82;
    if (groupRef.current) {
      groupRef.current.scale.x = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 3, dt);
      groupRef.current.scale.y = THREE.MathUtils.damp(groupRef.current.scale.y, targetScale, 3, dt);
      groupRef.current.scale.z = THREE.MathUtils.damp(groupRef.current.scale.z, targetScale, 3, dt);
      groupRef.current.position.y = Math.sin(tClock * 0.45) * 0.06;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.28;
      coreRef.current.rotation.x += dt * 0.14;
    }
    if (cageRef.current) {
      cageRef.current.rotation.y -= dt * 0.18;
    }

    const mesh = instancedRef.current;
    if (!mesh) return;

    const dimmed = activeSection === 'experience';
    const speedMul = dimmed ? 0.45 : 1.0;

    for (let i = 0; i < PACKET_COUNT; i += 1) {
      const pkt = packetsRef.current[i];
      pkt.burstBoost = THREE.MathUtils.damp(pkt.burstBoost, 0, 2.2, dt);
      pkt.t += dt * (pkt.speed + pkt.burstBoost) * speedMul;
      if (pkt.t > 1) {
        pkt.t -= 1;
      }

      curves[pkt.nodeIndex].getPoint(pkt.t, posVec);
      posVec.y += pkt.jitterY;

      const edgeFade = Math.sin(pkt.t * Math.PI);
      const baseSize = dimmed ? 0.025 : 0.042 + pkt.burstBoost * 0.024;
      const s = baseSize * Math.max(0.2, edgeFade);

      dummy.position.copy(posVec);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  const meshOpacity = activeSection === 'experience' ? 0.16 : activeSection === 'hero' ? 0.92 : 0.34;

  return (
    <group ref={groupRef}>
      {/* Central processing core */}
      <mesh ref={coreRef} position={CORE_POS}>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshStandardMaterial
          color="#0f172a"
          emissive="#38bdf8"
          emissiveIntensity={wireframeMode ? 0.45 : 0.22}
          roughness={0.3}
          metalness={0.7}
          wireframe={wireframeMode}
          transparent
          opacity={meshOpacity}
        />
      </mesh>

      <mesh ref={cageRef} position={CORE_POS}>
        <octahedronGeometry args={[0.92, 0]} />
        <meshBasicMaterial
          color="#38bdf8"
          wireframe
          transparent
          opacity={activeSection === 'experience' ? 0.08 : wireframeMode ? 0.55 : 0.28}
        />
      </mesh>

      {/* Connection paths from 4 cloud nodes to core */}
      {linePoints.map((pts, idx) => {
        const node = TELEMETRY_NODES[idx];
        const isActive = selectedNode.id === node.id || hoveredNode === node.id;
        return (
          <Line
            key={node.id}
            points={pts}
            color={isActive ? '#38bdf8' : '#334155'}
            lineWidth={isActive ? 1.5 : 1}
            transparent
            opacity={activeSection === 'experience' ? 0.12 : isActive ? 0.72 : 0.36}
          />
        );
      })}

      {/* 4 interactive outer cloud nodes */}
      {TELEMETRY_NODES.map((node) => {
        const isSelected = selectedNode.id === node.id;
        const isHovered = hoveredNode === node.id;
        const nodeColor = isSelected || isHovered ? '#38bdf8' : '#94a3b8';

        return (
          <group key={node.id} position={node.position}>
            <mesh
              onClick={(e) => {
                if (activeSection !== 'hero') return;
                e.stopPropagation();
                triggerNodeBurst(node.id);
              }}
              onPointerOver={(e) => {
                if (activeSection !== 'hero') return;
                e.stopPropagation();
                setHoveredNode(node.id);
              }}
              onPointerOut={() => setHoveredNode(null)}
            >
              <octahedronGeometry args={[0.24, 0]} />
              <meshStandardMaterial
                color="#0f172a"
                emissive={nodeColor}
                emissiveIntensity={isSelected || isHovered ? 0.9 : 0.35}
                wireframe={wireframeMode}
                transparent
                opacity={meshOpacity}
              />
            </mesh>

            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.32, 0.36, 32]} />
              <meshBasicMaterial
                color={nodeColor}
                side={THREE.DoubleSide}
                transparent
                opacity={activeSection === 'experience' ? 0.08 : isSelected ? 0.75 : 0.28}
              />
            </mesh>
          </group>
        );
      })}

      {/* Single draw-call InstancedMesh streaming telemetry packets */}
      <instancedMesh ref={instancedRef} args={[undefined, undefined, PACKET_COUNT]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={activeSection === 'experience' ? 0.25 : 0.9}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
};
