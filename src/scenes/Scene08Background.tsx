import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useCurrentFrame, random } from "remotion";
import { useOscillator } from "../hooks/useDeterministic";

interface ParticleFieldProps {
  count?: number;
}

function ParticleField({ count = 1500 }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const frame = useCurrentFrame();

  // PERF-EXEMPT
  const { positions, scales } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const theta = random(`ot-${i}`) * Math.PI * 2;
      const phi = Math.acos(2 * random(`op-${i}`) - 1);
      const radius = 4 + random(`or-${i}`) * 5;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      scales[i] = 0.015 + random(`os-${i}`) * 0.03;
    }

    return { positions, scales };
  }, [count]);

  if (pointsRef.current) {
    const time = frame / 30;
    pointsRef.current.rotation.y = time * 0.03;
    pointsRef.current.rotation.x = Math.sin(time * 0.08) * 0.08;
  }

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-scale" args={[scales, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#00d4ff"
        transparent
        opacity={0.7}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

interface TorusKnotOutroProps {
  position?: [number, number, number];
}

function TorusKnotOutro({ position = [0, 0, 0] }: TorusKnotOutroProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const frame = useCurrentFrame();

  const rotationY = useOscillator(0.15, 0.3);
  const rotationX = useOscillator(0.1, 0.2);

  if (meshRef.current) {
    // Slower, grander movement for outro
    meshRef.current.rotation.y = rotationY + frame * 0.005;
    meshRef.current.rotation.x = rotationX + frame * 0.003;
  }

  return (
    <mesh ref={meshRef} position={position}>
      <torusKnotGeometry args={[1.5, 0.35, 128, 32]} />
      <meshPhysicalMaterial
        color="#00d4ff"
        transmission={1}
        roughness={0.08}
        thickness={0.6}
        metalness={0.15}
        emissive="#003366"
        emissiveIntensity={0.3}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

export function Scene08Background() {
  return (
    <group>
      {/* Elegant particle field */}
      <ParticleField count={2000} />

      {/* Grander torus knot — branded outro */}
      <TorusKnotOutro position={[0, 0, -3]} />

      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00d4ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#0066ff" />
      <pointLight position={[0, 5, 5]} intensity={0.6} color="#ffffff" />
    </group>
  );
}
