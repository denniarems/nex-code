import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useCurrentFrame, random } from "remotion";
import { PerspectiveCamera } from "@react-three/drei";

function AskParticles({ count = 1500 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const frame = useCurrentFrame();

  // PERF-EXEMPT
  const { positions, scales } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const theta = random(`c13t-${i}`) * Math.PI * 2;
      const phi = Math.acos(2 * random(`c13p-${i}`) - 1);
      const radius = 4 + random(`c13r-${i}`) * 5;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      scales[i] = 0.015 + random(`c13s-${i}`) * 0.03;
    }
    return { positions, scales };
  }, [count]);

  if (pointsRef.current) {
    const time = frame / 30;
    pointsRef.current.rotation.y = time * 0.03;
    pointsRef.current.rotation.x = Math.sin(time * 0.06) * 0.04;
  }

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-scale" args={[scales, 1]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#6366F1" transparent opacity={0.7} sizeAttenuation blending={THREE.AdditiveBlending} />
    </points>
  );
}

export function Scene13Background() {
  return (
    <group>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={45} />
      <AskParticles count={1800} />
      <ambientLight intensity={0.35} />
      <pointLight position={[8, 8, 8]} intensity={0.9} color="#6366F1" />
      <pointLight position={[-8, -5, -8]} intensity={0.4} color="#06B6D4" />
    </group>
  );
}

