import { useCurrentFrame } from "remotion";
import { useMemo } from "react";
import { PerspectiveCamera, MeshTransmissionMaterial } from "@react-three/drei";

const CRYSTAL_COUNT = 5;
const ORBIT_RADIUS = 2.5;
const ORBIT_SPEED = 0.35;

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
  // PERF-EXEMPT
  const { position, rotationSpeed, scale, orbitOffset } = useMemo(() => {
    const seed = index * 3.14;
    const baseScale = isCenter ? 1.6 : 0.5 + deterministicRandom(seed) * 0.5;
    const offset = deterministicRandom(seed + 1) * Math.PI * 2;
    const rotSpeed = 0.2 + deterministicRandom(seed + 2) * 0.3;

    return {
      position: [0, 0, -8] as [number, number, number],
      rotationSpeed: rotSpeed,
      scale: baseScale,
      orbitOffset: offset,
    };
  }, [index, isCenter]);

  const time = frame / 30;

  let animatedPosition: [number, number, number];
  if (isCenter) {
    const floatY = Math.sin(time * 0.4) * 0.2;
    const floatZ = Math.cos(time * 0.25) * 0.15;
    animatedPosition = [position[0], position[1] + floatY, position[2] + floatZ];
  } else {
    const angle = time * ORBIT_SPEED + orbitOffset;
    const orbitX = Math.cos(angle) * ORBIT_RADIUS;
    const orbitY = Math.sin(angle * 0.7) * ORBIT_RADIUS * 0.3;
    const orbitZ = Math.sin(angle) * ORBIT_RADIUS * 0.4 - 6;
    animatedPosition = [position[0] + orbitX, position[1] + orbitY, orbitZ];
  }

  const rot = time * rotationSpeed;
  const animatedRotation: [number, number, number] = [rot * 0.5, rot, rot * 0.3];

  return (
    <mesh position={animatedPosition} rotation={animatedRotation} scale={scale}>
      <icosahedronGeometry args={[1, 0]} />
      <MeshTransmissionMaterial
        backside
        samples={4}
        thickness={0.5}
        chromaticAberration={0.12}
        anisotropy={0.3}
        distortion={0.2}
        distortionScale={0.3}
        temporalDistortion={0.1}
        iridescence={0.7}
        iridescenceIOR={1}
        iridescenceThicknessRange={[0, 1200]}
        transmission={0.95}
        roughness={0.05}
        ior={1.5}
        color="#ffcc88"
        attenuationDistance={0.5}
        attenuationColor="#cc8844"
      />
    </mesh>
  );
};

export const Scene04Background: React.FC = () => {
  const frame = useCurrentFrame();
  const crystalIndices = Array.from({ length: CRYSTAL_COUNT }, (_, i) => i);

  return (
    <group>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={45} />
      <fog attach="fog" args={["#1a1408", 10, 35]} />

      {/* Warm gold/amber lighting for validation mood */}
      <ambientLight intensity={0.4} color={0xffeedd} />
      <directionalLight position={[5, 10, 8]} intensity={1.0} color={0xffffff} />
      <pointLight position={[0, 5, 0]} intensity={0.8} color={0xffaa44} />
      <pointLight position={[-5, -3, -5]} intensity={0.4} color={0xaa6622} />

      {/* Center crystal */}
      <Crystal index={0} frame={frame} isCenter={true} />

      {/* Orbiting crystals */}
      {crystalIndices.slice(1).map((index) => (
        <Crystal key={index + 1} index={index + 1} frame={frame} />
      ))}
    </group>
  );
};
