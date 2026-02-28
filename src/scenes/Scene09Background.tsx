import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useCurrentFrame, random } from "remotion";
import { PerspectiveCamera } from "@react-three/drei";

function CompetitiveParticles({ count = 1200 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const frame = useCurrentFrame();

  // PERF-EXEMPT
  const { positions, scales } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const theta = random(`c9t-${i}`) * Math.PI * 2;
      const phi = Math.acos(2 * random(`c9p-${i}`) - 1);
      const radius = 4 + random(`c9r-${i}`) * 6;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      scales[i] = 0.015 + random(`c9s-${i}`) * 0.03;
    }
    return { positions, scales };
  }, [count]);

  if (pointsRef.current) {
    const time = frame / 30;
    pointsRef.current.rotation.y = time * 0.04;
    pointsRef.current.rotation.x = Math.sin(time * 0.08) * 0.06;
  }

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-scale" args={[scales, 1]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#8B5CF6" transparent opacity={0.7} sizeAttenuation blending={THREE.AdditiveBlending} />
    </points>
  );
}

export function Scene09Background() {
  return (
    <group>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={45} />
      <CompetitiveParticles count={1500} />
      <ambientLight intensity={0.3} />
      <pointLight position={[8, 8, 8]} intensity={0.8} color="#8B5CF6" />
      <pointLight position={[-8, -8, -8]} intensity={0.4} color="#6366F1" />
    </group>
  );
}

