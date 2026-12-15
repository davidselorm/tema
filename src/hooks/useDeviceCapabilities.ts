import { useEffect } from 'react';
import { useDeviceStore } from '@/state/useDeviceStore';
import { detectDeviceCapabilities } from '@/three/webglCapabilities';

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
