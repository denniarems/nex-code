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

  const isFadeIn = type === 'fade-in';
  
  const opacity = interpolate(
    frame,
    [startFrame, endFrame],
    isFadeIn ? [0, 1] : [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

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
        zIndex: 9999,
      }}
    >
      {children}
    </div>
  );
};
