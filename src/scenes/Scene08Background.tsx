import { useCurrentFrame } from "remotion";
import { useState } from "react";


// Technology node data with layered structure
const TECH_NODES = [
  // Layer 1: Input (top)
  {
    id: "api-gateway",
    label: "API Gateway",
    tech: "Kong",
    layer: 0,
    position: [0, 3, 0] as [number, number, number],
  },
  {
    id: "ingestion",
    label: "Data Ingestion",
    tech: "Kafka",
    layer: 0,
    position: [-3, 3, 0] as [number, number, number],
  },
  // Layer 2: Processing (middle-top)
  {
    id: "ml-engine",
    label: "ML Engine",
    tech: "PyTorch",
    layer: 1,
    position: [-2, 1, 0] as [number, number, number],
  },
  {
    id: "analytics",
    label: "Analytics",
    tech: "Spark",
    layer: 1,
    position: [2, 1, 0] as [number, number, number],
  },
  // Layer 3: Storage (middle-bottom)
  {
    id: "vector-db",
    label: "Vector DB",
    tech: "Pinecone",
    layer: 2,
    position: [-1.5, -1.5, 0] as [number, number, number],
  },
  {
    id: "data-lake",
    label: "Data Lake",
    tech: "S3",
    layer: 2,
    position: [1.5, -1.5, 0] as [number, number, number],
  },
  // Layer 4: Output (bottom)
  {
    id: "api-service",
    label: "API Service",
    tech: "GraphQL",
    layer: 3,
    position: [0, -3.5, 0] as [number, number, number],
  },
];

// Connection paths between nodes
const CONNECTION_PAIRS: [string, string][] = [
  ["api-gateway", "ml-engine"],
  ["api-gateway", "analytics"],
  ["ingestion", "ml-engine"],
  ["ingestion", "analytics"],
  ["ml-engine", "vector-db"],
  ["ml-engine", "data-lake"],
  ["analytics", "vector-db"],
  ["analytics", "data-lake"],
  ["vector-db", "api-service"],
  ["data-lake", "api-service"],
];

interface NodeProps {
  id: string;
  label: string;
  tech: string;
  layer: number;
  basePosition: [number, number, number];
  frame: number;
  startDelay: number;
}

const TechNode: React.FC<NodeProps> = ({
  id,
  label,
  tech,
  layer,
  basePosition,
  frame,
  startDelay,
}) => {
  // Sequential reveal animation - each layer reveals progressively
  let revealProgress = 0;
  const frameDelay = startDelay + layer * 30; // 1 second delay per layer
  if (frame >= frameDelay) {
    revealProgress = Math.min(1, (frame - frameDelay) / 30); // 1 second reveal
  }

  // Subtle floating animation
  const time = frame / 30;
  const floatY = Math.sin(time * 0.5 + layer) * 0.15;
  const floatX = Math.cos(time * 0.3 + layer) * 0.1;
  const animatedPosition: [number, number, number] = [
    basePosition[0] + floatX,
    basePosition[1] + floatY,
    basePosition[2],
  ];

  // Layer-specific colors
  const layerColors = ["#7ee787", "#58a6ff", "#d2a8ff", "#ffa657"];
  const nodeColor = layerColors[layer] || "#58a6ff";

  return (
    <group position={animatedPosition}>
      {/* Node box */}
      <mesh scale={revealProgress > 0 ? 1 : 0}>
        <boxGeometry args={[1.4, 0.7, 0.4]} />
        <meshStandardMaterial
          color="#1a1f2e"
          emissive={nodeColor}
          emissiveIntensity={0.3 * revealProgress}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Glow effect */}
      <mesh scale={revealProgress > 0 ? 1.1 : 0}>
        <boxGeometry args={[1.5, 0.8, 0.5]} />
        <meshBasicMaterial
          color={nodeColor}
          transparent
          opacity={0.15 * revealProgress}
        />
      </mesh>


    </group>
  );
};

interface ConnectionProps {
  from: [number, number, number];
  to: [number, number, number];
  frame: number;
  startDelay: number;
}

const Connection: React.FC<ConnectionProps> = ({
  from,
  to,
  frame,
  startDelay,
}) => {
  // Calculate animated particle position along the connection
  let particleProgress = 0;
  const delayFrames = startDelay + 60; // Start after nodes are revealed
  if (frame >= delayFrames) {
    const animFrame = (frame - delayFrames) % 60; // 2 second cycle
    particleProgress = animFrame / 60;
  }

  // Interpolate particle position
  const particlePosition: [number, number, number] = [
    from[0] + (to[0] - from[0]) * particleProgress,
    from[1] + (to[1] - from[1]) * particleProgress,
    from[2] + (to[2] - from[2]) * particleProgress,
  ];

  // Static line opacity (fades in after nodes)
  let lineOpacity = 0;
  const fadeStart = startDelay + 90;
  if (frame >= fadeStart) {
    lineOpacity = Math.min(0.4, (frame - fadeStart) / 30);
  }

  // Particle visibility
  const particleOpacity =
    particleProgress > 0 && particleProgress < 1 ? 0.9 : 0;

  // Calculate line transformation (position, rotation, length)
  const [{ position: linePosition, rotation: lineRotation, length: lineLength }] = useState(() => {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const dz = to[2] - from[2];
    const length = Math.sqrt(dx * dx + dy * dy + dz * dz);
    const midX = (from[0] + to[0]) / 2;
    const midY = (from[1] + to[1]) / 2;
    const midZ = (from[2] + to[2]) / 2;
    const rotationY = Math.atan2(dx, dz);
    const rotationZ = Math.atan2(dy, Math.sqrt(dx * dx + dz * dz));
    return {
      position: [midX, midY, midZ] as [number, number, number],
      rotation: [0, rotationY, -rotationZ] as [number, number, number],
      length,
    };
  });

  return (
    <group>
      {/* Static connection line using cylinder */}
      <mesh position={linePosition} rotation={lineRotation}>
        <cylinderGeometry args={[0.02, 0.02, lineLength, 8]} />
        <meshBasicMaterial
          color="#58a6ff"
          transparent
          opacity={lineOpacity * 0.5}
        />
      </mesh>

      {/* Animated particle */}
      <mesh position={particlePosition}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshBasicMaterial
          color="#58a6ff"
          transparent
          opacity={particleOpacity}
        />
      </mesh>

      {/* Glow around particle */}
      <mesh position={particlePosition}>
        <sphereGeometry args={[0.15, 8, 8]} />
        <meshBasicMaterial
          color="#58a6ff"
          transparent
          opacity={particleOpacity * 0.3}
        />
      </mesh>
    </group>
  );
};

export const Scene08Background: React.FC = () => {
  const frame = useCurrentFrame();

  // Create node lookup for connections
  const [nodeLookup] = useState(() => {
    const lookup: Record<string, [number, number, number]> = {};
    TECH_NODES.forEach((node) => {
      lookup[node.id] = node.position;
    });
    return lookup;
  });

  return (
    <group>
      {/* Fog for depth */}
      <fog attach="fog" args={["#0d1117", 8, 25]} />

      {/* Lighting */}
      <ambientLight intensity={0.5} color={0xffffff} />
      <directionalLight
        position={[5, 10, 8]}
        intensity={0.8}
        color={0xffffff}
      />
      <pointLight position={[0, 5, 5]} intensity={0.6} color={0x58a6ff} />
      <pointLight position={[-5, -3, -3]} intensity={0.4} color={0x7ee787} />

      {/* Technology nodes */}
      {TECH_NODES.map((node) => (
        <TechNode
          key={node.id}
          id={node.id}
          label={node.label}
          tech={node.tech}
          layer={node.layer}
          basePosition={node.position}
          frame={frame}
          startDelay={15}
        />
      ))}

      {/* Connections between nodes */}
      {CONNECTION_PAIRS.map(([fromId, toId]) => {
        const from = nodeLookup[fromId];
        const to = nodeLookup[toId];
        if (!from || !to) return null;
        return (
          <Connection
            key={`${fromId}-${toId}`}
            from={from}
            to={to}
            frame={frame}
            startDelay={15}
          />
        );
      })}
    </group>
  );
};
