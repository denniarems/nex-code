import { useCurrentFrame } from "remotion";
import { useState } from "react";
import { MeshTransmissionMaterial } from "@react-three/drei";

// Three phase colors: cyan → green → gold
const SPHERE_COLORS = ["#00d4ff", "#4ade80", "#f59e0b"];

interface GlowingSphereProps {
  index: number;
  frame: number;
  color: string;
  size: number;
  position: [number, number, number];
}

const GlowingSphere: React.FC<GlowingSphereProps> = ({
  index,
  frame,
  color,
  size,
  position,
}) => {
  const deterministicRandom = (seed: number): number => {
    const x = Math.sin(seed * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  };

  const [{ rotationSpeed, floatAmplitude, floatSpeed }] = useState(() => {
    const seed = index * 7.13;
    return {
      rotationSpeed: 0.2 + deterministicRandom(seed) * 0.3,
      floatAmplitude: 0.15 + deterministicRandom(seed + 1) * 0.15,
      floatSpeed: 0.4 + deterministicRandom(seed + 2) * 0.3,
    };
  });

  const time = frame / 30;
  const floatY = Math.sin(time * floatSpeed) * floatAmplitude;
  const floatX = Math.cos(time * floatSpeed * 0.7) * floatAmplitude * 0.5;
  const animatedPosition: [number, number, number] = [
    position[0] + floatX,
    position[1] + floatY,
    position[2],
  ];

  const rot = time * rotationSpeed;
  const animatedRotation: [number, number, number] = [rot * 0.5, rot, rot * 0.3];

  return (
    <group position={animatedPosition}>
      <mesh rotation={animatedRotation} scale={size}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshTransmissionMaterial
          backside
          samples={8}
          thickness={0.8}
          chromaticAberration={0.15}
          anisotropy={0.2}
          distortion={0.1}
          distortionScale={0.2}
          temporalDistortion={0.05}
          iridescence={0.6}
          iridescenceIOR={1}
          iridescenceThicknessRange={[0, 1200]}
          transmission={0.9}
          roughness={0.02}
          ior={1.4}
          color={color}
          attenuationDistance={0.3}
          attenuationColor={color}
        />
      </mesh>

      {/* Inner glow */}
      <mesh scale={size * 0.7}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.8}
          transparent
          opacity={0.6}
        />
      </mesh>
    </group>
  );
};

export const Scene07Background: React.FC = () => {
  const frame = useCurrentFrame();

  // Three spheres for three phases
  const [spheres] = useState(() => [
    {
      index: 0,
      color: SPHERE_COLORS[0],
      size: 1.8,
      position: [-4, 0, -8] as [number, number, number],
    },
    {
      index: 1,
      color: SPHERE_COLORS[1],
      size: 1.6,
      position: [0, 0.5, -10] as [number, number, number],
    },
    {
      index: 2,
      color: SPHERE_COLORS[2],
      size: 1.4,
      position: [4, -0.3, -9] as [number, number, number],
    },
  ]);

  return (
    <group>
      <fog attach="fog" args={["#0a1628", 8, 30]} />

      <ambientLight intensity={0.3} color={0xffffff} />
      <directionalLight position={[5, 10, 8]} intensity={0.8} color={0xffffff} />

      {/* Colored point lights for each sphere */}
      <pointLight position={[-4, 0, -5]} intensity={1.0} color={SPHERE_COLORS[0]} distance={15} />
      <pointLight position={[0, 0.5, -7]} intensity={0.8} color={SPHERE_COLORS[1]} distance={15} />
      <pointLight position={[4, -0.3, -6]} intensity={0.8} color={SPHERE_COLORS[2]} distance={15} />

      <pointLight position={[0, 5, 0]} intensity={0.4} color={0x88aacc} />
      <pointLight position={[-5, -3, -5]} intensity={0.3} color={0x446688} />

      {spheres.map((sphere) => (
        <GlowingSphere
          key={sphere.index}
          index={sphere.index}
          frame={frame}
          color={sphere.color}
          size={sphere.size}
          position={sphere.position}
        />
      ))}
    </group>
  );
};
