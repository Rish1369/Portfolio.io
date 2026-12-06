import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { TELEMETRY_NODES, useObservability } from '../../context/ObservabilityContext';

const CORE_POS = new THREE.Vector3(2.45, -0.1, -0.4);
const PACKET_COUNT = 112;
const HORIZON_LIGHTS = 22;

interface PacketState {
  nodeIndex: number;
  t: number;
  speed: number;
  burstBoost: number;
  jitterY: number;
}

export const TelemetryMesh: React.FC = () => {
  const { activeSection, nodeBurst, selectedNode, wireframeMode } = useObservability();
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const horizonRef = useRef<THREE.InstancedMesh>(null);

  const curves = useMemo(() => {
    return TELEMETRY_NODES.map((node, idx) => {
      const start = new THREE.Vector3(...node.position);
      const mid = start.clone().lerp(CORE_POS, 0.5);
      mid.z += idx % 2 === 0 ? 0.55 : -0.45;
      mid.y += idx < 2 ? 0.22 : -0.22;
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
      speed: 0.11 + Math.random() * 0.14,
      burstBoost: 0,
      jitterY: (Math.random() - 0.5) * 0.05
    }))
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const posVec = useMemo(() => new THREE.Vector3(), []);
  const amberColor = useMemo(() => new THREE.Color('#e5b978'), []);
  const softAmber = useMemo(() => new THREE.Color('#b88e52'), []);
  const nightMist = useMemo(() => new THREE.Color('#647490'), []);

  // Packet burst on fader/node trigger
  useEffect(() => {
    if (nodeBurst.nonce === 0) return;
    const nodeIdx = TELEMETRY_NODES.findIndex((n) => n.id === nodeBurst.nodeId);
    if (nodeIdx === -1) return;

    let launched = 0;
    for (const pkt of packetsRef.current) {
      if (pkt.nodeIndex === nodeIdx && launched < 20) {
        pkt.t = (launched / 20) * 0.35;
        pkt.burstBoost = 0.95;
        launched += 1;
      }
    }
  }, [nodeBurst]);

  // Initialize packet & horizon colors once
  useEffect(() => {
    const mesh = instancedRef.current;
    if (mesh) {
      for (let i = 0; i < PACKET_COUNT; i += 1) {
        const mod = i % 5;
        mesh.setColorAt(i, mod === 0 ? amberColor : mod === 1 ? softAmber : nightMist);
      }
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }

    const hMesh = horizonRef.current;
    if (hMesh) {
      for (let i = 0; i < HORIZON_LIGHTS; i += 1) {
        const spread = (i - HORIZON_LIGHTS / 2) * 0.16;
        const gap = i % 6 === 0 ? 0.12 : 0;
        dummy.position.set(spread + gap, -2.55, -2.2);
        dummy.scale.set(0.022, 0.012, 0.012);
        dummy.updateMatrix();
        hMesh.setMatrixAt(i, dummy.matrix);
        hMesh.setColorAt(i, i % 3 === 0 ? amberColor : softAmber);
      }
      hMesh.instanceMatrix.needsUpdate = true;
      if (hMesh.instanceColor) hMesh.instanceColor.needsUpdate = true;
    }
  }, [amberColor, softAmber, nightMist, dummy]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const tClock = state.clock.elapsedTime;

    const targetScale = activeSection === 'hero' ? 1 : activeSection === 'experience' ? 0.68 : 0.78;
    if (groupRef.current) {
      groupRef.current.scale.x = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 2.2, dt);
      groupRef.current.scale.y = THREE.MathUtils.damp(groupRef.current.scale.y, targetScale, 2.2, dt);
      groupRef.current.scale.z = THREE.MathUtils.damp(groupRef.current.scale.z, targetScale, 2.2, dt);
      groupRef.current.position.y = Math.sin(tClock * 0.3) * 0.04;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.12;
      coreRef.current.rotation.x += dt * 0.06;
    }

    const mesh = instancedRef.current;
    if (!mesh) return;

    const dimmed = activeSection !== 'hero';
    const speedMul = dimmed ? 0.45 : 1.0;

    for (let i = 0; i < PACKET_COUNT; i += 1) {
      const pkt = packetsRef.current[i];
      pkt.burstBoost = THREE.MathUtils.damp(pkt.burstBoost, 0, 1.8, dt);
      pkt.t += dt * (pkt.speed + pkt.burstBoost) * speedMul;
      if (pkt.t > 1) pkt.t -= 1;

      curves[pkt.nodeIndex].getPoint(pkt.t, posVec);
      posVec.y += pkt.jitterY;

      const edgeFade = Math.sin(pkt.t * Math.PI);
      const baseSize = dimmed ? 0.018 : 0.03 + pkt.burstBoost * 0.02;
      const s = baseSize * Math.max(0.2, edgeFade);

      dummy.position.copy(posVec);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  const meshOpacity = activeSection === 'hero' ? 0.68 : 0.16;

  return (
    <group>
      <group ref={groupRef}>
        {/* Quiet night central core */}
        <mesh ref={coreRef} position={CORE_POS}>
          <icosahedronGeometry args={[0.56, 1]} />
          <meshStandardMaterial
            color="#151b2a"
            emissive="#e5b978"
            emissiveIntensity={wireframeMode ? 0.35 : 0.12}
            roughness={0.5}
            metalness={0.5}
            wireframe={wireframeMode}
            transparent
            opacity={meshOpacity}
          />
        </mesh>

        {/* Subtle Bezier traces from 4 streams to core */}
        {linePoints.map((pts, idx) => {
          const node = TELEMETRY_NODES[idx];
          const isActive = selectedNode.id === node.id;
          return (
            <Line
              key={node.id}
              points={pts}
              color={isActive ? '#e5b978' : '#2c364c'}
              lineWidth={isActive ? 1.25 : 0.85}
              transparent
              opacity={activeSection === 'hero' ? (isActive ? 0.45 : 0.22) : 0.08}
            />
          );
        })}

        {/* 4 quiet outer stream nodes */}
        {TELEMETRY_NODES.map((node) => {
          const isSelected = selectedNode.id === node.id;
          return (
            <mesh key={node.id} position={node.position}>
              <octahedronGeometry args={[0.16, 0]} />
              <meshStandardMaterial
                color="#182032"
                emissive={isSelected ? '#e5b978' : '#4a5772'}
                emissiveIntensity={isSelected ? 0.65 : 0.2}
                wireframe={wireframeMode}
                transparent
                opacity={meshOpacity}
              />
            </mesh>
          );
        })}

        {/* Single draw-call instanced light packets */}
        <instancedMesh ref={instancedRef} args={[undefined, undefined, PACKET_COUNT]}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={activeSection === 'hero' ? 0.72 : 0.2}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </instancedMesh>
      </group>

      {/* Ribbon signature: distant row of lit amber horizon points */}
      <instancedMesh
        ref={horizonRef}
        args={[undefined, undefined, HORIZON_LIGHTS]}
        visible={activeSection === 'hero'}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.65} depthWrite={false} />
      </instancedMesh>
    </group>
  );
};
