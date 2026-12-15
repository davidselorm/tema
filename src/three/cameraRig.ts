import type { CameraPose } from '@/types';

function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

/**
 * Pure 3D camera pose interpolation utility.
 * Decouples scroll-driven camera trajectories from React component state.
 */
export function interpolateCameraPose(from: CameraPose, to: CameraPose, progress: number): CameraPose {
  const clamped = Math.max(0, Math.min(1, progress));
  const eased = clamped * clamped * (3 - 2 * clamped);

  return {
    position: {
      x: lerp(from.position.x, to.position.x, eased),
      y: lerp(from.position.y, to.position.y, eased),
      z: lerp(from.position.z, to.position.z, eased),
    },
    target: {
      x: lerp(from.target.x, to.target.x, eased),
      y: lerp(from.target.y, to.target.y, eased),
      z: lerp(from.target.z, to.target.z, eased),
    },
    fov:
      from.fov !== undefined && to.fov !== undefined
        ? lerp(from.fov, to.fov, eased)
        : to.fov ?? from.fov,
  };
}
