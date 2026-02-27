import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text3D, Center } from "@react-three/drei";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { useOscillator } from "../hooks/useDeterministic";

/**
 * Scene 02 Background - 3D Text with depth
 * Features the tagline with 3D text geometry for emphasis
 */

export function Scene02Background() {
  const groupRef = useRef<THREE.Group>(null);
  const frame = useCurrentFrame();

  // Gentle floating motion
  const floatY = useOscillator(0.4, 0.15);
  const rotationZ = useOscillator(0.15, 0.05);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.position.y = floatY;
      groupRef.current.rotation.z = rotationZ + Math.sin(frame * 0.02) * 0.02;
    }
  });

  // Load font from CDN - using Inter typeface JSON for 3D text
  const fontUrl =
    "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/fonts/helvetiker_regular.typeface.json";

  return (
    <group ref={groupRef}>
      <Center position={[0, 0, 0]}>
        <Text3D
          font={fontUrl}
          size={1.5}
          height={0.4}
          curveSegments={12}
          bevelEnabled
          bevelThickness={0.03}
          bevelSize={0.02}
          bevelOffset={0}
          bevelSegments={5}
        >
          NexusAI
          <meshPhysicalMaterial
            color="#00d4ff"
            metalness={0.3}
            roughness={0.2}
            emissive="#003366"
            emissiveIntensity={0.15}
            transparent
            opacity={0.95}
          />
        </Text3D>
      </Center>

      {/* Secondary text line */}
      <Center position={[0, -1.5, 0]}>
        <Text3D
          font={fontUrl}
          size={0.6}
          height={0.15}
          curveSegments={12}
          bevelEnabled
          bevelThickness={0.02}
          bevelSize={0.01}
          bevelOffset={0}
          bevelSegments={3}
        >
          The Future of AI
          <meshPhysicalMaterial
            color="#00aaff"
            metalness={0.2}
            roughness={0.3}
            emissive="#002244"
            emissiveIntensity={0.1}
            transparent
            opacity={0.85}
          />
        </Text3D>
      </Center>

      {/* Ambient lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
      <pointLight position={[-5, 3, 2]} intensity={0.8} color="#00ffff" />
      <pointLight position={[3, -3, 4]} intensity={0.5} color="#0066ff" />
    </group>
  );
}
