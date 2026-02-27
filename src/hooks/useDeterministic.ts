import { useCurrentFrame, useVideoConfig, spring } from 'remotion';

export const useOscillator = (speed: number = 1, amplitude: number = 1): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // Calculate based on time (frame / fps)
  const time = frame / fps;
  return Math.sin(time * speed * Math.PI * 2) * amplitude;
};

export const useSpringScale = (delay: number = 0, config?: Parameters<typeof spring>[0]['config']): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: {
      damping: 12,
      stiffness: 150,
      mass: 0.5,
      ...config
    }
  });
};
