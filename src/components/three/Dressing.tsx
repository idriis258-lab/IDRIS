'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Dressing({ scrollProgress = 0 }: { scrollProgress?: number }) {
  const group = useRef<THREE.Group>(null);

  // Layer animations based on scrollProgress
  // 0-0.2: Normal rotation
  // 0.2-0.5: Layers separate
  // 0.5-1.0: Focus on specific features

  const layer1Y = useMemo(() => (scrollProgress > 0.2 ? (scrollProgress - 0.2) * 2 : 0), [scrollProgress]);
  const layer2Y = useMemo(() => (scrollProgress > 0.3 ? (scrollProgress - 0.3) * 2 : 0), [scrollProgress]);
  const layer3Y = useMemo(() => (scrollProgress > 0.4 ? (scrollProgress - 0.4) * 2 : 0), [scrollProgress]);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y += 0.005;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
  });

  return (
    <group ref={group}>
      {/* Outer Protective Layer */}
      <mesh position={[0, layer1Y, 0]} castShadow receiveShadow>
        <boxGeometry args={[3, 0.1, 2]} />
        <meshStandardMaterial
          color="#f8fafc"
          transparent
          opacity={0.8}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>

      {/* Drug Delivery Layer */}
      <mesh position={[0, layer2Y - 0.2, 0]} castShadow>
        <boxGeometry args={[2.8, 0.05, 1.8]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.5}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Sensor Layer */}
      <mesh position={[0, layer3Y - 0.4, 0]} castShadow>
        <boxGeometry args={[2.6, 0.02, 1.6]} />
        <meshStandardMaterial color="#0891b2" metalness={0.9} roughness={0.1} />
        {/* Simple representation of a chip */}
        <mesh position={[0.5, 0.02, 0.3]}>
          <boxGeometry args={[0.3, 0.05, 0.3]} />
          <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={2} />
        </mesh>
      </mesh>

      {/* Hydrogel / Contact Layer */}
      <mesh position={[0, -0.6, 0]}>
        <boxGeometry args={[2.8, 0.1, 1.8]} />
        <meshPhysicalMaterial
          color="#e2e8f0"
          transmission={0.9}
          thickness={0.5}
          roughness={0}
        />
      </mesh>
    </group>
  );
}
