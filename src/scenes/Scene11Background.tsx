import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useCurrentFrame, random } from "remotion";
import { PerspectiveCamera } from "@react-three/drei";

function LegalParticles({ count = 1000 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const frame = useCurrentFrame();

  // PERF-EXEMPT
  const { positions, scales } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const theta = random(`c11t-${i}`) * Math.PI * 2;
      const phi = Math.acos(2 * random(`c11p-${i}`) - 1);
      const radius = 4 + random(`c11r-${i}`) * 5;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      scales[i] = 0.012 + random(`c11s-${i}`) * 0.025;
    }
    return { positions, scales };
  }, [count]);

  if (pointsRef.current) {
    const time = frame / 30;
    pointsRef.current.rotation.y = time * 0.025;
    pointsRef.current.rotation.x = Math.sin(time * 0.05) * 0.04;
  }

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-scale" args={[scales, 1]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#F59E0B" transparent opacity={0.6} sizeAttenuation blending={THREE.AdditiveBlending} />
    </points>
  );
}

export function Scene11Background() {
  return (
    <group>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={45} />
      <LegalParticles count={1200} />
      <ambientLight intensity={0.3} />
      <pointLight position={[8, 8, 8]} intensity={0.7} color="#F59E0B" />
      <pointLight position={[-8, -5, -8]} intensity={0.4} color="#10B981" />
    </group>
  );
}

