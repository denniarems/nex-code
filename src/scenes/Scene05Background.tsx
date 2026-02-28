import { useCurrentFrame, interpolate } from "remotion";
import { useMemo } from "react";
import { PerspectiveCamera } from "@react-three/drei";

interface GridBarProps {
  position: [number, number, number];
  targetHeight: number;
  color: string;
  frame: number;
  delay?: number;
  width?: number;
}

const GridBar: React.FC<GridBarProps> = ({
  position,
  targetHeight,
  color,
  frame,
  delay = 0,
  width = 0.8,
}) => {
  const animatedHeight = interpolate(
    Math.max(0, frame - delay),
    [0, 60],
    [0, targetHeight],
    { extrapolateRight: "clamp" },
  );

  return (
    <mesh
      position={[position[0], position[1] + animatedHeight / 2, position[2]]}
    >
      <boxGeometry args={[width, animatedHeight, width]} />
      <meshPhysicalMaterial
        color={color}
        metalness={0.3}
        roughness={0.2}
        emissive={color}
        emissiveIntensity={0.12}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
};

interface GridFloorProps {
  frame: number;
}

const GridFloor: React.FC<GridFloorProps> = ({ frame }) => {
  const opacity = interpolate(frame, [0, 30], [0, 0.35], {
    extrapolateRight: "clamp",
  });

  return (
    <group position={[0, -2, 0]}>
      {Array.from({ length: 15 }).map((_, i) => {
        const x = (i - 7) * 1.2;
        return (
          <mesh key={`h-${i}`} position={[x, 0, 0]}>
            <planeGeometry args={[0.015, 18]} />
            <meshBasicMaterial
              color="#00d4ff"
              transparent
              opacity={opacity * 0.25}
            />
          </mesh>
        );
      })}
      {Array.from({ length: 15 }).map((_, i) => {
        const z = (i - 7) * 1.2;
        return (
          <mesh
            key={`v-${i}`}
            position={[0, 0, z]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[18, 0.015]} />
            <meshBasicMaterial
              color="#00d4ff"
              transparent
              opacity={opacity * 0.25}
            />
          </mesh>
        );
      })}
      <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[25, 25]} />
        <meshBasicMaterial color="#050a15" transparent opacity={0.8} />
      </mesh>
    </group>
  );
};

const deterministicRandom = (seed: number): number => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

export const Scene05Background: React.FC = () => {
  const frame = useCurrentFrame();

  // Comparison bars: 3 groups representing each competitor
  // PERF-EXEMPT
  const barGroups = useMemo(
    () => [
      // Our Service (left, taller — winning)
      { position: [-3, -2, -8] as [number, number, number], height: 4.5, color: "#00d4ff" },
      // OpenRouter (center, medium)
      { position: [0, -2, -8] as [number, number, number], height: 2.8, color: "#ff6b35" },
      // Cursor (right, shorter)
      { position: [3, -2, -8] as [number, number, number], height: 1.8, color: "#a855f7" },
    ],
    [],
  );

  // Decorative particles
  // PERF-EXEMPT
  const particles = useMemo(() => {
    const list = [];
    for (let i = 0; i < 40; i++) {
      const x = Math.sin(i * 0.5) * 8;
      const y = Math.cos(i * 0.7) * 5;
      const z = -5 - deterministicRandom(i) * 10;
      const size = 0.02 + deterministicRandom(i + 1) * 0.025;
      const opacity = 0.3 + deterministicRandom(i + 2) * 0.3;

      list.push(
        <mesh key={`particle-${i}`} position={[x, y, z]}>
          <sphereGeometry args={[size, 8, 8]} />
          <meshBasicMaterial color="#00d4ff" transparent opacity={opacity} />
        </mesh>,
      );
    }
    return list;
  }, []);

  return (
    <group>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
      <fog attach="fog" args={["#0a1628", 10, 30]} />

      <ambientLight intensity={0.5} color={0xffffff} />
      <directionalLight position={[5, 10, 5]} intensity={1.0} color={0xffffff} />
      <pointLight position={[0, 5, 2]} intensity={0.8} color={0x00d4ff} />
      <pointLight position={[-5, 0, -5]} intensity={0.4} color={0x0088ff} />

      {barGroups.map((bar, index) => (
        <GridBar
          key={index}
          position={bar.position}
          targetHeight={bar.height}
          color={bar.color}
          frame={frame}
          delay={index * 25}
        />
      ))}

      <GridFloor frame={frame} />
      {particles}
    </group>
  );
};
