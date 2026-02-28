import { useCurrentFrame } from "remotion";
import { useMemo } from "react";
import * as THREE from "three";

const SHARD_COUNT = 60;
const FIELD_SIZE = 12;

const deterministicRandom = (seed: number): number => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

const Shard: React.FC<{ index: number; frame: number }> = ({
  index,
  frame,
}) => {
  // PERF-EXEMPT
  const { position, rotation, scale, geometry } = useMemo(() => {
    const seed = index * 7.31;

    const px = (deterministicRandom(seed) - 0.5) * FIELD_SIZE * 2;
    const py = (deterministicRandom(seed + 1) - 0.5) * FIELD_SIZE;
    const pz = (deterministicRandom(seed + 2) - 0.5) * FIELD_SIZE * 2 - 5;

    const rx = deterministicRandom(seed + 3) * Math.PI * 2;
    const ry = deterministicRandom(seed + 4) * Math.PI * 2;
    const rz = deterministicRandom(seed + 5) * Math.PI * 2;

    const baseScale = 0.15 + deterministicRandom(seed + 6) * 0.35;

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

  const driftOffset = index * 0.1;
  const time = frame / 30;
  const driftX = Math.sin(time * 0.3 + driftOffset) * 0.5;
  const driftY = Math.cos(time * 0.2 + driftOffset) * 0.3;
  const driftZ = Math.sin(time * 0.15 + driftOffset) * 0.4;
  const animatedPosition: [number, number, number] = [
    position[0] + driftX,
    position[1] + driftY,
    position[2] + driftZ,
  ];

  const animatedRotation: [number, number, number] = [
    rotation[0] + time * 0.05 * ((index % 3) + 1),
    rotation[1] + time * 0.03 * ((index % 5) + 1),
    rotation[2] + time * 0.02 * ((index % 4) + 1),
  ];

  // Red/orange tones for frustration
  const colorSeed = deterministicRandom(index * 3.7);
  const color = colorSeed > 0.5 ? "#cc4444" : "#aa5533";

  return (
    <mesh position={animatedPosition} rotation={animatedRotation} scale={scale}>
      <primitive object={geometry} attach="geometry" />
      <meshStandardMaterial
        color={color}
        roughness={0.7}
        metalness={0.1}
        flatShading={true}
      />
    </mesh>
  );
};

export const Scene02Background: React.FC = () => {
  const frame = useCurrentFrame();

  const shardIndices = Array.from({ length: SHARD_COUNT }, (_, i) => i);

  return (
    <group>
      {/* Dark warm fog for tension */}
      <fog attach="fog" args={["#1a0e0e", 5, 25]} />

      {/* Lighting — warm reds */}
      <ambientLight intensity={0.3} color={0xcc8888} />
      <directionalLight position={[5, 8, 5]} intensity={0.6} color={0xffaaaa} />
      <pointLight position={[-5, 3, 0]} intensity={0.3} color={0xff6644} />

      {/* Chaotic fragmented shards */}
      {shardIndices.map((index) => (
        <Shard key={index} index={index} frame={frame} />
      ))}
    </group>
  );
};
