'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';

function LensAssembly({ animate }: { animate: boolean }) {
  const lensRef = useRef<THREE.Group | null>(null);
  const ringRef = useRef<THREE.Mesh | null>(null);

  useFrame((state) => {
    if (!lensRef.current) return;

    if (!animate) return;

    const targetX = state.pointer.y * 0.12;
    const targetY = state.clock.elapsedTime * 0.1 + state.pointer.x * 0.16;
    lensRef.current.rotation.x += (targetX - lensRef.current.rotation.x) * 0.035;
    lensRef.current.rotation.y += (targetY - lensRef.current.rotation.y) * 0.035;

    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.08;
    }
  });

  return (
    <Float
      speed={animate ? 1.05 : 0}
      rotationIntensity={animate ? 0.08 : 0}
      floatIntensity={animate ? 0.22 : 0}
      floatingRange={[-0.08, 0.08]}
    >
      <group ref={lensRef}>
        <mesh position={[0, 0, -0.08]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.78, 1.78, 0.48, 64]} />
          <meshStandardMaterial color="#131820" metalness={0.92} roughness={0.28} />
        </mesh>

        <mesh position={[0, 0, 0.22]}>
          <torusGeometry args={[1.78, 0.105, 20, 96]} />
          <meshStandardMaterial color="#aeb8c7" metalness={0.92} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.3]}>
          <torusGeometry args={[1.55, 0.035, 14, 96]} />
          <meshStandardMaterial color="#3b4656" metalness={0.9} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0, 0.35]}>
          <torusGeometry args={[1.43, 0.024, 12, 96]} />
          <meshStandardMaterial color="#8a96a8" metalness={0.9} roughness={0.24} />
        </mesh>

        <mesh position={[0, 0, 0.37]} scale={[1.28, 1.28, 0.32]}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshPhysicalMaterial
            color="#122744"
            metalness={0.58}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>

        <mesh ref={ringRef} position={[0, 0, 0.69]}>
          <ringGeometry args={[0.68, 0.76, 8, 1]} />
          <meshStandardMaterial color="#7893b7" metalness={0.85} roughness={0.24} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0, 0.71]} rotation={[0, 0, Math.PI / 8]}>
          <circleGeometry args={[0.67, 8]} />
          <meshStandardMaterial color="#07111f" metalness={0.72} roughness={0.17} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0, 0.75]} scale={[0.48, 0.48, 0.12]}>
          <sphereGeometry args={[1, 48, 48]} />
          <meshPhysicalMaterial
            color="#1f4d83"
            metalness={0.52}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.03}
          />
        </mesh>
        <mesh position={[-0.43, 0.5, 0.83]}>
          <sphereGeometry args={[0.09, 20, 20]} />
          <meshBasicMaterial color="#d9e8ff" />
        </mesh>
        <mesh position={[1.05, -0.92, 0.3]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial color="#9cbcff" />
        </mesh>
      </group>
    </Float>
  );
}

export default function CameraLens() {
  const { isDark } = useTheme();
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const animate = !prefersReducedMotion;

  return (
    <div className="three-lens" role="img" aria-label={t.hero.lensLabel}>
      <Canvas
        camera={{ position: [0, 0, 6.6], fov: 42 }}
        dpr={[1, 1.5]}
        frameloop={animate ? 'always' : 'demand'}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={isDark ? 0.72 : 0.9} />
        <directionalLight position={[-3, 4, 5]} intensity={3.1} color="#e6f0ff" />
        <directionalLight position={[4, -2, 3]} intensity={1.45} color={isDark ? '#649bff' : '#4b83d5'} />
        <pointLight position={[0, 0, 4]} intensity={isDark ? 1.2 : 0.8} color="#b8d5ff" />
        <LensAssembly animate={animate} />
      </Canvas>
    </div>
  );
}
