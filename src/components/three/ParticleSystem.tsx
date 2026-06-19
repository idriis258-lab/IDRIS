'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ParticleSystem({ count = 1000 }) {
  const points = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    // Simple deterministic pseudo-random for React 19 purity rules
    let seed = 1;
    function random() {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    }

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (random() - 0.5) * 10;
      positions[i * 3 + 1] = (random() - 0.5) * 10;
      positions[i * 3 + 2] = (random() - 0.5) * 10;

      colors[i * 3] = 0.13;
      colors[i * 3 + 1] = 0.82;
      colors[i * 3 + 2] = 0.93;

      sizes[i] = random() * 0.05;
    }

    return { positions, colors, sizes };
  }, [count]);

  useFrame((state) => {
    if (!points.current) return;
    points.current.rotation.y += 0.001;
    points.current.rotation.x += 0.0005;

    const time = state.clock.getElapsedTime();
    points.current.position.y = Math.sin(time * 0.2) * 0.2;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.positions.length / 3}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particles.colors.length / 3}
          array={particles.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        vertexColors
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        sizeAttenuation={true}
      />
    </points>
  );
}
