import React from 'react';
import { useVideoConfig } from 'remotion';
import { ThreeCanvas } from '@remotion/three';

export const MainComposition: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <div style={{ width, height, position: 'relative', backgroundColor: 'black' }}>
      {/* Bottom layer: 3D Environment */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <ThreeCanvas width={width} height={height}>
          <ambientLight intensity={0.7} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          {/* Stub 3D Scene */}
          <mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="royalblue" />
          </mesh>
        </ThreeCanvas>
      </div>

      {/* Top layer: 2D DOM Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 10,
          pointerEvents: 'none',
        }}
      >
        {/* DOM content will go here */}
      </div>
    </div>
  );
};
