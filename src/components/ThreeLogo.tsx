'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Float } from '@react-three/drei';
import * as THREE from 'three';

const LogoShape = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2, 1]} />
        <meshPhysicalMaterial
          color="#0052cc"
          emissive="#003380"
          emissiveIntensity={0.2}
          wireframe={true}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>
      <Sphere args={[1.5, 32, 32]}>
        <MeshDistortMaterial
          color="#eef2f7"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0}
        />
      </Sphere>
    </Float>
  );
};

export default function ThreeLogo() {
  return (
    <div style={{ height: '400px', width: '400px', margin: '0 auto' }}>
      <Canvas camera={{ position: [0, 0, 6] }}>
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 10]} intensity={2} />
        <LogoShape />
      </Canvas>
    </div>
  );
}
