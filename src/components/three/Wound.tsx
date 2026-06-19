'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Wound({ healingProgress = 0 }: { healingProgress?: number }) {
  const mesh = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uHealing: { value: healingProgress },
    uColorHealthy: { value: new THREE.Color('#fecaca') },
    uColorWound: { value: new THREE.Color('#991b1b') },
  }), [healingProgress]);

  useFrame((state) => {
    if (!mesh.current || !mesh.current.material) return;
    const material = mesh.current.material as THREE.ShaderMaterial;
    if (material.uniforms && material.uniforms.uTime) {
      material.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <group>
      <mesh ref={mesh} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
        <planeGeometry args={[10, 10, 64, 64]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={`
            varying vec2 vUv;
            varying float vElevation;
            uniform float uTime;
            uniform float uHealing;

            void main() {
              vUv = uv;
              vec4 modelPosition = modelMatrix * vec4(position, 1.0);

              float dist = distance(uv, vec2(0.5));
              float woundMask = smoothstep(0.3, 0.0, dist);
              float elevation = -0.3 * woundMask * (1.0 - uHealing);

              elevation += sin(modelPosition.x * 10.0 + uTime) * 0.02 * woundMask;

              modelPosition.y += elevation;
              vElevation = elevation;

              gl_Position = projectionMatrix * viewMatrix * modelPosition;
            }
          `}
          fragmentShader={`
            varying vec2 vUv;
            varying float vElevation;
            uniform vec3 uColorHealthy;
            uniform vec3 uColorWound;
            uniform float uHealing;

            void main() {
              float dist = distance(vUv, vec2(0.5));
              float woundMask = smoothstep(0.4, 0.1, dist);

              vec3 color = mix(uColorHealthy, uColorWound, woundMask * (1.0 - uHealing));

              float edge = smoothstep(0.3, 0.28, dist) * smoothstep(0.25, 0.28, dist);
              color += edge * vec3(0.2, 0.0, 0.0) * (1.0 - uHealing);

              gl_FragColor = vec4(color, 1.0);
            }
          `}
        />
      </mesh>

      <group position={[0, 0, 0]}>
        {[0.8, 1.2, 1.6].map((radius, i) => (
          <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[radius, radius + 0.02, 64]} />
            <meshStandardMaterial
              color="#22d3ee"
              emissive="#22d3ee"
              emissiveIntensity={2}
              transparent
              opacity={0.3}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
