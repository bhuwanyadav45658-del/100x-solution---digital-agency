import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Sphere, Torus, Float } from '@react-three/drei';
import * as THREE from 'three';

interface IconProps {
  type: 'web' | 'pwa' | 'ecom';
}

const WebIcon = () => {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if(ref.current) ref.current.rotation.y = state.clock.getElapsedTime() * 0.5;
  });

  return (
    <group ref={ref}>
       {/* Browser Window Base */}
      <Box args={[2.5, 1.8, 0.1]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
      </Box>
      {/* Screen Glow */}
      <Box args={[2.3, 1.4, 0.12]} position={[0, -0.1, 0]}>
         <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={0.5} />
      </Box>
      {/* Code Brackets Decor */}
      <Float speed={4} rotationIntensity={0.5} floatIntensity={0.5}>
        <Torus args={[1.5, 0.05, 16, 32]} rotation={[0, 0, 0.5]}>
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
        </Torus>
      </Float>
    </group>
  );
};

const PWAIcon = () => {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if(ref.current) ref.current.rotation.y = state.clock.getElapsedTime() * 0.4;
  });

  return (
    <group ref={ref}>
      {/* Mobile */}
      <Box args={[0.8, 1.6, 0.1]} position={[0.8, 0, 0.2]} rotation={[0, -0.2, 0]}>
        <meshStandardMaterial color="#1e293b" />
      </Box>
      <Box args={[0.7, 1.4, 0.11]} position={[0.8, 0, 0.2]} rotation={[0, -0.2, 0]}>
        <meshStandardMaterial color="#a855f7" emissive="#9333ea" emissiveIntensity={0.6} />
      </Box>

      {/* Desktop/Tablet Behind */}
      <Box args={[2, 1.4, 0.1]} position={[-0.5, 0, -0.2]}>
         <meshStandardMaterial color="#334155" />
      </Box>
      <Box args={[1.8, 1.2, 0.11]} position={[-0.5, 0, -0.2]}>
         <meshStandardMaterial color="#64748b" wireframe />
      </Box>
    </group>
  );
};

const EcomIcon = () => {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if(ref.current) {
        ref.current.rotation.y = state.clock.getElapsedTime() * 0.3;
        ref.current.rotation.x = Math.sin(state.clock.getElapsedTime()) * 0.1;
    }
  });

  return (
    <group ref={ref}>
        {/* Abstract Cart/Cube Grid */}
        <Box args={[0.8, 0.8, 0.8]} position={[0, -0.5, 0]}>
            <meshStandardMaterial color="#ec4899" emissive="#db2777" emissiveIntensity={0.8} />
        </Box>
        <Box args={[0.8, 0.8, 0.8]} position={[-0.6, 0.2, 0.6]} scale={0.6}>
            <meshStandardMaterial color="#f472b6" transparent opacity={0.8} />
        </Box>
        <Box args={[0.8, 0.8, 0.8]} position={[0.6, 0.4, -0.4]} scale={0.7}>
            <meshStandardMaterial color="#f472b6" transparent opacity={0.6} />
        </Box>
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
             <Torus args={[1.8, 0.03, 16, 50]} rotation={[1.5, 0, 0]}>
                <meshStandardMaterial color="#ffffff" />
             </Torus>
        </Float>
    </group>
  );
};

export const ServiceIcon: React.FC<IconProps> = ({ type }) => {
  return (
    <div className="h-32 w-full">
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
            {type === 'web' && <WebIcon />}
            {type === 'pwa' && <PWAIcon />}
            {type === 'ecom' && <EcomIcon />}
        </Float>
      </Canvas>
    </div>
  );
};