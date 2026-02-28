import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';

export interface TransitionOverlayProps {
  startFrame: number;
  endFrame: number;
  type?: 'fade-in' | 'fade-out';
  color?: string;
  children?: React.ReactNode;
}

export const TransitionOverlay: React.FC<TransitionOverlayProps> = ({
  startFrame,
  endFrame,
  type = 'fade-in',
  color = 'transparent',
  children,
}) => {
  const frame = useCurrentFrame();

  // fade-in: overlay goes from opaque → transparent (scene appears)
  // fade-out: overlay goes from transparent → opaque (scene disappears)
  const isFadeIn = type === 'fade-in';
  
  const opacity = interpolate(
    frame,
    [startFrame, endFrame],
    isFadeIn ? [1, 0] : [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Don't render at all when fully transparent
  if (opacity < 0.01) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1920,
        height: 1080,
        backgroundColor: color,
        opacity,
        pointerEvents: 'none',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 20,
      }}
    >
      {children}
    </div>
  );
};
