import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { useOscillator } from "../hooks/useDeterministic";

interface ParticleNebulaProps {
  count?: number;
}

function ParticleNebula({ count = 2000 }: ParticleNebulaProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const frame = useCurrentFrame();

  const { positions, scales } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Distribute particles in a spherical nebula shape
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 3 + Math.random() * 4;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      scales[i] = 0.02 + Math.random() * 0.04;
    }

    return { positions, scales };
  }, [count]);

  useFrame(() => {
    if (pointsRef.current) {
      // Gentle cinematic floating motion driven by frame
      const time = frame / 30;
      pointsRef.current.rotation.y = time * 0.05;
      pointsRef.current.rotation.x = Math.sin(time * 0.1) * 0.1;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-scale" args={[scales, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00d4ff"
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

interface TorusKnotHeroProps {
  position?: [number, number, number];
}

function TorusKnotHero({ position = [0, 0, 0] }: TorusKnotHeroProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const frame = useCurrentFrame();

  // Use oscillator for deterministic rotation
  const rotationY = useOscillator(0.3, 0.5);
  const rotationX = useOscillator(0.2, 0.3);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y = rotationY + frame * 0.01;
      meshRef.current.rotation.x = rotationX + frame * 0.005;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <torusKnotGeometry args={[1, 0.29, 128, 32]} />
      <meshPhysicalMaterial
        color="#00ffff"
        transmission={1}
        roughness={0.1}
        thickness={0.5}
        metalness={0.1}
        emissive="#0044aa"
        emissiveIntensity={0.2}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
}

export function Scene01Background() {
  return (
    <group>
      {/* Particle Nebula */}
      <ParticleNebula count={2500} />

      {/* Hero Torus Knot */}
      <TorusKnotHero position={[0, 0, -2]} />

      {/* Ambient lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00ffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#0066ff" />
    </group>
  );
}
