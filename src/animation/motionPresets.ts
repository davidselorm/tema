import type { AnimationIntensityLevel } from '@/types';

/**
 * Motion calibration tokens aligned with approved direction:
 * Cinematic Level 2 baseline, with selective Level 3 signature moments.
 * All future GSAP timelines should reference these presets and honour reduced-motion.
 */
export const MOTION_PRESETS: Record<
  AnimationIntensityLevel,
  {
    durationSeconds: number;
    ease: string;
    scrubSmoothing: number;
  }
> = {
  'level-1': {
    durationSeconds: 0.45,
    ease: 'power2.out',
    scrubSmoothing: 0.35,
  },
  'level-2': {
    durationSeconds: 0.85,
    ease: 'power3.out',
    scrubSmoothing: 0.65,
  },
  'level-3': {
    durationSeconds: 1.25,
    ease: 'expo.inOut',
    scrubSmoothing: 0.85,
  },
};

export function resolveMotionDuration(
  level: AnimationIntensityLevel,
  reducedMotion: boolean,
): number {
  return reducedMotion ? 0 : MOTION_PRESETS[level].durationSeconds;
}
