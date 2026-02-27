import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useOscillator, useSpringScale } from '../src/hooks/useDeterministic';
import * as remotion from 'remotion';

vi.mock('remotion', () => ({
  useCurrentFrame: vi.fn(),
  useVideoConfig: vi.fn(),
  spring: vi.fn()
}));

describe('useDeterministic', () => {
  beforeEach(() => {
    vi.mocked(remotion.useVideoConfig).mockReturnValue({
      fps: 30,
      durationInFrames: 300,
      width: 1920,
      height: 1080,
      id: 'test',
      defaultProps: {},
      props: {}
    } as any);
  });

  describe('useOscillator', () => {
    it('returns 0 at frame 0', () => {
      vi.mocked(remotion.useCurrentFrame).mockReturnValue(0);
      expect(useOscillator(1, 1)).toBe(0);
    });

    it('returns expected value at frame 15 (half second at 30fps) for speed 1', () => {
      vi.mocked(remotion.useCurrentFrame).mockReturnValue(15);
      // time = 15/30 = 0.5
      // sin(0.5 * 1 * pi * 2) = sin(pi) = 0
      expect(useOscillator(1, 1)).toBeCloseTo(0, 5);
    });

    it('returns expected value at frame 7.5 (quarter second at 30fps) for speed 1', () => {
      vi.mocked(remotion.useCurrentFrame).mockReturnValue(7.5);
      // time = 0.25
      // sin(0.25 * 1 * pi * 2) = sin(pi/2) = 1
      expect(useOscillator(1, 1)).toBeCloseTo(1, 5);
    });
  });

  describe('useSpringScale', () => {
    it('calls spring with correct parameters', () => {
      vi.mocked(remotion.useCurrentFrame).mockReturnValue(10);
      vi.mocked(remotion.spring).mockReturnValue(0.5);

      const result = useSpringScale(5);
      
      expect(remotion.spring).toHaveBeenCalledWith(expect.objectContaining({
        frame: 5, // 10 - 5
        fps: 30
      }));
      expect(result).toBe(0.5);
    });

    it('clamps frame to 0 if delay is greater than current frame', () => {
      vi.mocked(remotion.useCurrentFrame).mockReturnValue(5);
      vi.mocked(remotion.spring).mockReturnValue(0);

      const result = useSpringScale(10);
      
      expect(remotion.spring).toHaveBeenCalledWith(expect.objectContaining({
        frame: 0, // max(0, 5 - 10)
        fps: 30
      }));
    });
  });
});
