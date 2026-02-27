import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useMemo } from "react";
import { MeshTransmissionMaterial } from "@react-three/drei";

// Brand colors for spheres
const SPHERE_COLORS = {
  cyan: "#00d4ff",
  orange: "#ff6b35",
};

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
  useVideoConfig();

  // Deterministic pseudo-random function
  const deterministicRandom = (seed: number): number => {
    const x = Math.sin(seed * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  };

  // Animation parameters based on index
  const { rotationSpeed, floatAmplitude, floatSpeed } = useMemo(() => {
    const seed = index * 7.13;
    return {
      rotationSpeed: 0.2 + deterministicRandom(seed) * 0.3,
      floatAmplitude: 0.2 + deterministicRandom(seed + 1) * 0.2,
      floatSpeed: 0.4 + deterministicRandom(seed + 2) * 0.3,
    };
  }, [index]);

  // Animated position with floating motion
  const animatedPosition = useMemo(() => {
    const time = frame / 30;
    const floatY = Math.sin(time * floatSpeed) * floatAmplitude;
    const floatX = Math.cos(time * floatSpeed * 0.7) * floatAmplitude * 0.5;
    return [position[0] + floatX, position[1] + floatY, position[2]] as [
      number,
      number,
      number,
    ];
  }, [frame, position, floatAmplitude, floatSpeed]);

  // Rotation animation
  const animatedRotation = useMemo(() => {
    const time = frame / 30;
    const rot = time * rotationSpeed;
    return [rot * 0.5, rot, rot * 0.3] as [number, number, number];
  }, [frame, rotationSpeed]);

  return (
    <group position={animatedPosition}>
      {/* Main glowing sphere */}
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

      {/* Inner glow sphere */}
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
  const { width, height } = useVideoConfig();

  // Sphere configuration
  const spheres = useMemo(
    () => [
      {
        index: 0,
        color: SPHERE_COLORS.cyan,
        size: 2.2,
        position: [-3, 0, -8] as [number, number, number],
      },
      {
        index: 1,
        color: SPHERE_COLORS.orange,
        size: 1.8,
        position: [3, 0.5, -10] as [number, number, number],
      },
    ],
    [],
  );

  return (
    <ThreeCanvas
      linear
      width={width}
      height={height}
      style={{ background: "#0a1628" }}
    >
      {/* Fog for depth */}
      <fog attach="fog" args={["#0a1628", 8, 30]} />

      {/* Ambient lighting */}
      <ambientLight intensity={0.3} color={0xffffff} />

      {/* Main directional light */}
      <directionalLight
        position={[5, 10, 8]}
        intensity={0.8}
        color={0xffffff}
      />

      {/* Colored point lights for sphere glow enhancement */}
      <pointLight
        position={[-3, 0, -5]}
        intensity={1.2}
        color={SPHERE_COLORS.cyan}
        distance={15}
      />
      <pointLight
        position={[3, 0.5, -7]}
        intensity={1.0}
        color={SPHERE_COLORS.orange}
        distance={15}
      />

      {/* Subtle fill lights */}
      <pointLight position={[0, 5, 0]} intensity={0.4} color={0x88aacc} />
      <pointLight position={[-5, -3, -5]} intensity={0.3} color={0x446688} />

      {/* Render spheres */}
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
    </ThreeCanvas>
  );
};
