import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useMemo } from "react";
// Note: THREE is imported for type safety but we use primitives from @react-three/drei
import { MeshTransmissionMaterial } from "@react-three/drei";

const CRYSTAL_COUNT = 7;
const ORBIT_RADIUS = 3;
const ORBIT_SPEED = 0.4;

// Deterministic pseudo-random function
const deterministicRandom = (seed: number): number => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

interface CrystalProps {
  index: number;
  frame: number;
  isCenter?: boolean;
}

const Crystal: React.FC<CrystalProps> = ({
  index,
  frame,
  isCenter = false,
}) => {
  // Video config - used for scene dimensions
  useVideoConfig();

  const { position, rotationSpeed, scale, orbitOffset } = useMemo(() => {
    const seed = index * 3.14;

    // Center crystal is larger
    const baseScale = isCenter ? 1.8 : 0.6 + deterministicRandom(seed) * 0.6;

    // Orbital parameters
    const offset = deterministicRandom(seed + 1) * Math.PI * 2;
    const rotSpeed = 0.3 + deterministicRandom(seed + 2) * 0.4;

    return {
      position: [0, 0, -8] as [number, number, number],
      rotationSpeed: rotSpeed,
      scale: baseScale,
      orbitOffset: offset,
    };
  }, [index, isCenter]);

  // Orbiting motion calculation
  const animatedPosition = useMemo(() => {
    const time = frame / 30;

    if (isCenter) {
      // Center crystal has subtle floating motion
      const floatY = Math.sin(time * 0.5) * 0.3;
      const floatZ = Math.cos(time * 0.3) * 0.2;
      return [position[0], position[1] + floatY, position[2] + floatZ] as [
        number,
        number,
        number,
      ];
    }

    // Orbiting crystals
    const angle = time * ORBIT_SPEED + orbitOffset;
    const orbitX = Math.cos(angle) * ORBIT_RADIUS;
    const orbitY = Math.sin(angle * 0.7) * ORBIT_RADIUS * 0.4; // Slight vertical variation
    const orbitZ = Math.sin(angle) * ORBIT_RADIUS * 0.5 - 6;

    return [position[0] + orbitX, position[1] + orbitY, orbitZ] as [
      number,
      number,
      number,
    ];
  }, [frame, isCenter, position, orbitOffset]);

  // Rotation animation
  const animatedRotation = useMemo(() => {
    const time = frame / 30;
    const rot = time * rotationSpeed;
    return [rot * 0.5, rot, rot * 0.3] as [number, number, number];
  }, [frame, rotationSpeed]);

  // Glowing edge effect via emissive material
  return (
    <mesh position={animatedPosition} rotation={animatedRotation} scale={scale}>
      <icosahedronGeometry args={[1, 0]} />
      <MeshTransmissionMaterial
        backside
        samples={4}
        thickness={0.5}
        chromaticAberration={0.1}
        anisotropy={0.3}
        distortion={0.2}
        distortionScale={0.3}
        temporalDistortion={0.1}
        iridescence={0.8}
        iridescenceIOR={1}
        iridescenceThicknessRange={[0, 1400]}
        transmission={0.95}
        roughness={0.05}
        ior={1.5}
        color="#aaddff"
        attenuationDistance={0.5}
        attenuationColor="#4488cc"
      />
    </mesh>
  );
};

export const Scene04Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Generate crystal indices
  const crystalIndices = useMemo(() => {
    return Array.from({ length: CRYSTAL_COUNT }, (_, i) => i);
  }, []);

  return (
    <ThreeCanvas
      linear
      width={width}
      height={height}
      style={{ background: "#0a1628" }}
    >
      {/* Fog for depth */}
      <fog attach="fog" args={["#0a1628", 10, 35]} />

      {/* Lighting - brighter to emphasize crystal clarity */}
      <ambientLight intensity={0.4} color={0xffffff} />
      <directionalLight
        position={[5, 10, 8]}
        intensity={1.0}
        color={0xffffff}
      />
      <pointLight position={[0, 5, 0]} intensity={0.8} color={0x88ccff} />
      <pointLight position={[-5, -3, -5]} intensity={0.4} color={0x4488aa} />

      {/* Center hero crystal */}
      <Crystal index={0} frame={frame} isCenter={true} />

      {/* Orbiting crystals */}
      {crystalIndices.slice(1).map((index) => (
        <Crystal key={index + 1} index={index + 1} frame={frame} />
      ))}
    </ThreeCanvas>
  );
};
