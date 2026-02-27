import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { useMemo } from "react";
import { Html } from "@react-three/drei";

interface BarProps {
  position: [number, number, number];
  targetHeight: number;
  color: string;
  frame: number;
  delay?: number;
}

const Bar: React.FC<BarProps> = ({
  position,
  targetHeight,
  color,
  frame,
  delay = 0,
}) => {
  // Animate height from 0 to target
  const animatedHeight = interpolate(
    Math.max(0, frame - delay),
    [0, 60],
    [0, targetHeight],
    {
      extrapolateRight: "clamp",
    },
  );

  return (
    <mesh
      position={[position[0], position[1] + animatedHeight / 2, position[2]]}
    >
      <boxGeometry args={[1.2, animatedHeight, 1.2]} />
      <meshPhysicalMaterial
        color={color}
        metalness={0.3}
        roughness={0.2}
        emissive={color}
        emissiveIntensity={0.15}
        transparent
        opacity={0.92}
      />
    </mesh>
  );
};

interface GridFloorProps {
  frame: number;
}

const GridFloor: React.FC<GridFloorProps> = ({ frame }) => {
  // Subtle fade in
  const opacity = interpolate(frame, [0, 30], [0, 0.4], {
    extrapolateRight: "clamp",
  });

  return (
    <group position={[0, -2, 0]}>
      {/* Horizontal grid lines */}
      {Array.from({ length: 21 }).map((_, i) => {
        const x = (i - 10) * 1;
        return (
          <mesh key={`h-${i}`} position={[x, 0, 0]}>
            <planeGeometry args={[0.02, 20]} />
            <meshBasicMaterial
              color="#00d4ff"
              transparent
              opacity={opacity * 0.3}
            />
          </mesh>
        );
      })}
      {/* Vertical grid lines */}
      {Array.from({ length: 21 }).map((_, i) => {
        const z = (i - 10) * 1;
        return (
          <mesh
            key={`v-${i}`}
            position={[0, 0, z]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[20, 0.02]} />
            <meshBasicMaterial
              color="#00d4ff"
              transparent
              opacity={opacity * 0.3}
            />
          </mesh>
        );
      })}
      {/* Floor plane for depth */}
      <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshBasicMaterial color="#050a15" transparent opacity={0.8} />
      </mesh>
    </group>
  );
};

export const Scene05Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Bar configuration
  const bars = useMemo(
    () => [
      {
        label: "TAM",
        value: "$2.4T",
        height: 5,
        color: "#00d4ff",
        position: [-3, -2, -8] as [number, number, number],
      },
      {
        label: "SAM",
        value: "$480B",
        height: 3.2,
        color: "#00ffff",
        position: [0, -2, -8] as [number, number, number],
      },
      {
        label: "SOM",
        value: "$48B",
        height: 1.5,
        color: "#0088ff",
        position: [3, -2, -8] as [number, number, number],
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
      camera={{ position: [0, 0, 8], fov: 50 }}
    >
      {/* Fog for depth */}
      <fog attach="fog" args={["#0a1628", 10, 30]} />

      {/* Lighting */}
      <ambientLight intensity={0.5} color={0xffffff} />
      <directionalLight
        position={[5, 10, 5]}
        intensity={1.0}
        color={0xffffff}
      />
      <pointLight position={[0, 5, 2]} intensity={0.8} color={0x00d4ff} />
      <pointLight position={[-5, 0, -5]} intensity={0.4} color={0x0088ff} />

      {/* Animated bars */}
      {bars.map((bar, index) => (
        <Bar
          key={bar.label}
          position={bar.position}
          targetHeight={bar.height}
          color={bar.color}
          frame={frame}
          delay={index * 25}
        />
      ))}

      {/* Floating labels above bars */}
      {bars.map((bar, index) => {
        const labelDelay = 80 + index * 25;
        const showLabel = frame > labelDelay;
        const opacity = interpolate(
          Math.max(0, frame - labelDelay),
          [0, 20],
          [0, 1],
          { extrapolateRight: "clamp" },
        );

        if (!showLabel && opacity < 0.1) return null;

        return (
          <group
            key={`label-${bar.label}`}
            position={[
              bar.position[0],
              bar.position[1] + bar.height + 0.8,
              bar.position[2],
            ]}
          >
            <Html center style={{ pointerEvents: "none" }}>
              <div
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 24,
                  fontWeight: 600,
                  color: bar.color,
                  textShadow: `0 0 15px ${bar.color}`,
                  whiteSpace: "nowrap",
                  opacity,
                }}
              >
                {bar.value}
              </div>
            </Html>
          </group>
        );
      })}

      {/* Grid floor */}
      <GridFloor frame={frame} />

      {/* Decorative particles */}
      {useMemo(() => {
        // Deterministic pseudo-random function
        const deterministicRandom = (seed: number): number => {
          const x = Math.sin(seed * 12.9898) * 43758.5453;
          return x - Math.floor(x);
        };

        const particles = [];
        for (let i = 0; i < 50; i++) {
          const x = Math.sin(i * 0.5) * 10;
          const y = Math.cos(i * 0.7) * 6;
          const z = -5 - deterministicRandom(i) * 10;
          const size = 0.02 + deterministicRandom(i + 1) * 0.03;
          const opacity = 0.3 + deterministicRandom(i + 2) * 0.4;

          particles.push(
            <mesh key={`particle-${i}`} position={[x, y, z]}>
              <sphereGeometry args={[size, 8, 8]} />
              <meshBasicMaterial
                color="#00d4ff"
                transparent
                opacity={opacity}
              />
            </mesh>,
          );
        }
        return particles;
      }, [])}
    </ThreeCanvas>
  );
};
