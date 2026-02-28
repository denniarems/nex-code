import React, { useMemo } from "react";
import { useCurrentFrame, random } from "remotion";

export const Scene06Background: React.FC = () => {
  const frame = useCurrentFrame();

  const particleCount = 200;
  // PERF-EXEMPT
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (random(`x-${i}`) - 0.5) * 15;
      pos[i * 3 + 1] = (random(`y-${i}`) - 0.5) * 10;
      pos[i * 3 + 2] = (random(`z-${i}`) - 0.5) * 10 - 5;
    }
    return pos;
  }, []);

  const rotationY = frame * 0.02;
  const rotationX = Math.sin(frame * 0.1) * 0.05;

  return (
    <>
      {/* Ambient light */}
      <ambientLight intensity={0.3} />

      {/* Subtle directional light */}
      <directionalLight position={[5, 5, 5]} intensity={0.5} color="#ffffff" />

      {/* Floating particles with rotation */}
      <group rotation={[rotationX, rotationY, 0]}>
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[positions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.05}
            color="#64c8ff"
            transparent
            opacity={0.6}
            sizeAttenuation
          />
        </points>
      </group>

      {/* Subtle gradient fog effect */}
      <fog attach="fog" args={["#0a0a0f", 5, 25]} />
    </>
  );
};
