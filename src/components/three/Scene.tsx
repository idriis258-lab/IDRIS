'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { Environment, Preload } from '@react-three/drei';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';

export default function Scene({ children }: { children: React.ReactNode }) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, stencil: false, depth: true }}
      className="w-full h-full"
    >
      <color attach="background" args={['#020617']} />
      <fog attach="fog" args={['#020617', 5, 20]} />

      <Suspense fallback={null}>
        <ambientLight intensity={0.2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} color="#22d3ee" intensity={0.5} />

        {children}

        <Environment preset="night" />

        <EffectComposer disableNormalPass>
          <Bloom
            luminanceThreshold={1}
            mipmapBlur
            intensity={1.5}
            radius={0.4}
          />
          <Noise opacity={0.02} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
      </Suspense>
      <Preload all />
    </Canvas>
  );
}
