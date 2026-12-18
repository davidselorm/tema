import { useEffect } from 'react';
import { useDeviceStore } from '@/state/useDeviceStore';
import type { DeviceCapabilities } from '@/types';

function detectDeviceCapabilities(): DeviceCapabilities {
  const width = window.innerWidth;
  const viewportTier: DeviceCapabilities['viewportTier'] =
    width < 640 ? 'mobile' : width < 1024 ? 'tablet' : 'desktop';

  let hasWebGL = false;
  let hasWebGL2 = false;
  try {
    const canvas = document.createElement('canvas');
    hasWebGL2 = Boolean(canvas.getContext('webgl2'));
    hasWebGL = hasWebGL2 || Boolean(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
  } catch {
    hasWebGL = false;
    hasWebGL2 = false;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const qualityTier: DeviceCapabilities['qualityTier'] = !hasWebGL
    ? 'fallback-2d'
    : viewportTier === 'mobile'
      ? 'medium'
      : 'high';

  return {
    hasWebGL,
    hasWebGL2,
    prefersReducedMotion,
    viewportTier,
    qualityTier,
    maxDevicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
  };
}

/**
 * Hydrates and keeps device capability flags (WebGL, reduced-motion, viewport tier)
 * synchronized inside the global Zustand device store.
 */
export function useDeviceCapabilities(): void {
  const setCapabilities = useDeviceStore((state) => state.setCapabilities);

  useEffect(() => {
    const update = () => setCapabilities(detectDeviceCapabilities());
    update();

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    window.addEventListener('resize', update, { passive: true });
    reducedQuery.addEventListener('change', update);

    return () => {
      window.removeEventListener('resize', update);
      reducedQuery.removeEventListener('change', update);
    };
  }, [setCapabilities]);
}
