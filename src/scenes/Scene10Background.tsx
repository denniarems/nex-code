import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useCurrentFrame, random } from "remotion";
import { PerspectiveCamera } from "@react-three/drei";

function RevenueParticles({ count = 1000 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const frame = useCurrentFrame();

  // PERF-EXEMPT
  const { positions, scales } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const theta = random(`c10t-${i}`) * Math.PI * 2;
      const phi = Math.acos(2 * random(`c10p-${i}`) - 1);
      const radius = 3 + random(`c10r-${i}`) * 5;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      scales[i] = 0.015 + random(`c10s-${i}`) * 0.03;
    }
    return { positions, scales };
  }, [count]);

  if (pointsRef.current) {
    const time = frame / 30;
    pointsRef.current.rotation.y = time * 0.03;
    pointsRef.current.rotation.x = Math.sin(time * 0.06) * 0.05;
  }

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-scale" args={[scales, 1]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#10B981" transparent opacity={0.7} sizeAttenuation blending={THREE.AdditiveBlending} />
    </points>
  );
}

export function Scene10Background() {
  return (
    <group>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={45} />
      <RevenueParticles count={1200} />
      <ambientLight intensity={0.3} />
      <pointLight position={[8, 8, 8]} intensity={0.8} color="#10B981" />
      <pointLight position={[-8, -5, -8]} intensity={0.4} color="#F59E0B" />
    </group>
  );
}

