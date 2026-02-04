import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Torus, Octahedron, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const HeroObject = () => {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    
    // Smooth rotation
    meshRef.current.rotation.y = t * 0.2;
    meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.1;

    // Mouse parallax effect
    const mouseX = state.mouse.x * 0.5;
    const mouseY = state.mouse.y * 0.5;
    meshRef.current.rotation.y += mouseX * 0.1;
    meshRef.current.rotation.x -= mouseY * 0.1;
  });

  return (
    <group ref={meshRef}>
      {/* Central Core */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <Octahedron args={[1.2, 0]} position={[0, 0, 0]}>
          <MeshDistortMaterial
            color="#06b6d4" 
            emissive="#3b82f6"
            emissiveIntensity={0.5}
            roughness={0}
            metalness={0.9}
            distort={0.4}
            speed={2}
            wireframe
          />
        </Octahedron>
      </Float>

      {/* Outer Ring 1 */}
      <Torus args={[2.2, 0.05, 16, 100]} rotation={[1.5, 0, 0]}>
         <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={2} toneMapped={false} />
      </Torus>

      {/* Outer Ring 2 (Cross) */}
      <Torus args={[2.8, 0.02, 16, 100]} rotation={[0, 0, 1]}>
         <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={1.5} toneMapped={false} />
      </Torus>

      {/* Background Particles inside the object group for coherence */}
       <points position={[0,0,0]}>
         <sphereGeometry args={[4, 32, 32]} />
         <pointsMaterial size={0.02} color="#ffffff" transparent opacity={0.3} sizeAttenuation={true} />
       </points>
    </group>
  );
};

export const HeroScene: React.FC = () => {
  return (
    <div className="absolute top-0 right-0 w-full h-full md:w-1/2 z-0 md:z-10 pointer-events-none md:pointer-events-auto opacity-50 md:opacity-100">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#06b6d4" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
        <HeroObject />
        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
      </Canvas>
    </div>
  );
};