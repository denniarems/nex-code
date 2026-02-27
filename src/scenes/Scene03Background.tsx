import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useMemo } from "react";
import * as THREE from "three";

const SHARD_COUNT = 80;
const FIELD_SIZE = 15;

// Deterministic pseudo-random function for consistent shard placement
const deterministicRandom = (seed: number): number => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

// Create shard geometry and material for a single shard
const Shard: React.FC<{ index: number; frame: number }> = ({
  index,
  frame,
}) => {
  // Video config - used for scene dimensions
  useVideoConfig();

  const { position, rotation, scale, geometry } = useMemo(() => {
    const seed = index * 7.31;

    // Random position in 3D field
    const px = (deterministicRandom(seed) - 0.5) * FIELD_SIZE * 2;
    const py = (deterministicRandom(seed + 1) - 0.5) * FIELD_SIZE;
    const pz = (deterministicRandom(seed + 2) - 0.5) * FIELD_SIZE * 2 - 5;

    // Random rotation
    const rx = deterministicRandom(seed + 3) * Math.PI * 2;
    const ry = deterministicRandom(seed + 4) * Math.PI * 2;
    const rz = deterministicRandom(seed + 5) * Math.PI * 2;

    // Random scale - varying sizes for fragmented look
    const baseScale = 0.15 + deterministicRandom(seed + 6) * 0.35;

    // Choose between tetrahedron and box for variety
    const isTetrahedron = deterministicRandom(seed + 7) > 0.5;
    const geo = isTetrahedron
      ? new THREE.TetrahedronGeometry(baseScale)
      : new THREE.BoxGeometry(
          baseScale * 0.8,
          baseScale * 0.8,
          baseScale * 0.6,
        );

    return {
      position: [px, py, pz] as [number, number, number],
      rotation: [rx, ry, rz] as [number, number, number],
      scale: baseScale,
      geometry: geo,
    };
  }, [index]);

  // Slow cinematic drift animation
  const driftOffset = useMemo(() => {
    return index * 0.1;
  }, [index]);

  const animatedPosition = useMemo(() => {
    const time = frame / 30;
    const driftX = Math.sin(time * 0.3 + driftOffset) * 0.5;
    const driftY = Math.cos(time * 0.2 + driftOffset) * 0.3;
    const driftZ = Math.sin(time * 0.15 + driftOffset) * 0.4;
    return [
      position[0] + driftX,
      position[1] + driftY,
      position[2] + driftZ,
    ] as [number, number, number];
  }, [frame, position, driftOffset]);

  // Subtle rotation animation
  const animatedRotation = useMemo(() => {
    const time = frame / 30;
    return [
      rotation[0] + time * 0.05 * ((index % 3) + 1),
      rotation[1] + time * 0.03 * ((index % 5) + 1),
      rotation[2] + time * 0.02 * ((index % 4) + 1),
    ] as [number, number, number];
  }, [frame, rotation, index]);

  // Matte material - slightly less reflective to emphasize tension
  // Using a blue-gray tone consistent with brand
  return (
    <mesh position={animatedPosition} rotation={animatedRotation} scale={scale}>
      <primitive object={geometry} attach="geometry" />
      <meshStandardMaterial
        color="#4a6fa5"
        roughness={0.7}
        metalness={0.1}
        flatShading={true}
      />
    </mesh>
  );
};

export const Scene03Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Generate shard indices
  const shardIndices = useMemo(() => {
    return Array.from({ length: SHARD_COUNT }, (_, i) => i);
  }, []);

  return (
    <ThreeCanvas
      linear
      width={width}
      height={height}
      style={{ background: "#0a1628" }}
    >
      {/* Fog for atmosphere - blue/cyan brand-consistent color */}
      <fog attach="fog" args={["#0a1628", 5, 25]} />

      {/* Lighting */}
      <ambientLight intensity={0.3} color={0x88aacc} />
      <directionalLight position={[5, 8, 5]} intensity={0.6} color={0xaaddff} />
      <pointLight position={[-5, 3, 0]} intensity={0.3} color={0x66aadd} />

      {/* Fragmented shards field */}
      {shardIndices.map((index) => (
        <Shard key={index} index={index} frame={frame} />
      ))}
    </ThreeCanvas>
  );
};
