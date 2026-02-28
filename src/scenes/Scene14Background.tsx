import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useCurrentFrame, random } from "remotion";
import { PerspectiveCamera } from "@react-three/drei";
import { useOscillator } from "../hooks/useDeterministic";

function OutroParticles({ count = 1500 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const frame = useCurrentFrame();

  // PERF-EXEMPT
  const { positions, scales } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const theta = random(`c14t-${i}`) * Math.PI * 2;
      const phi = Math.acos(2 * random(`c14p-${i}`) - 1);
      const radius = 4 + random(`c14r-${i}`) * 5;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      scales[i] = 0.012 + random(`c14s-${i}`) * 0.025;
    }
    return { positions, scales };
  }, [count]);

  if (pointsRef.current) {
    const time = frame / 30;
    pointsRef.current.rotation.y = time * 0.02;
    pointsRef.current.rotation.x = Math.sin(time * 0.04) * 0.03;
  }

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-scale" args={[scales, 1]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#00d4ff" transparent opacity={0.5} sizeAttenuation blending={THREE.AdditiveBlending} />
    </points>
  );
}

function OutroTorusKnot() {
  const meshRef = useRef<THREE.Mesh>(null);
  const frame = useCurrentFrame();
  const rotY = useOscillator(0.12, 0.2);
  const rotX = useOscillator(0.08, 0.15);

  if (meshRef.current) {
    meshRef.current.rotation.y = rotY + frame * 0.004;
    meshRef.current.rotation.x = rotX + frame * 0.002;
  }

  return (
    <mesh ref={meshRef} position={[0, 0, -3]}>
      <torusKnotGeometry args={[1.5, 0.35, 128, 32]} />
      <meshPhysicalMaterial
        color="#00d4ff" transmission={1} roughness={0.08} thickness={0.6}
        metalness={0.15} emissive="#003366" emissiveIntensity={0.2}
        transparent opacity={0.7}
      />
    </mesh>
  );
}

export function Scene14Background() {
  return (
    <group>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={45} />
      <OutroParticles count={2000} />
      <OutroTorusKnot />
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#00d4ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.4} color="#0066ff" />
      <pointLight position={[0, 5, 5]} intensity={0.5} color="#ffffff" />
    </group>
  );
}

