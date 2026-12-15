import { useEffect, useRef } from 'react';
import { createScrollEngine, type ScrollEngineController } from '@/animation/scrollEngine';
import { useExperienceStore } from '@/state/useExperienceStore';
import { useReducedMotion } from './useReducedMotion';

/**
 * Mounts and cleanly tears down the synchronized Lenis + GSAP ScrollTrigger engine.
 */
export function useSmoothScroll(): ScrollEngineController | null {
  const reducedMotion = useReducedMotion();
  const setScrollProgress = useExperienceStore((state) => state.setScrollProgress);
  const controllerRef = useRef<ScrollEngineController | null>(null);

  useEffect(() => {
    const engine = createScrollEngine({
      reducedMotion,
      onProgress: (progress) => {
        setScrollProgress(progress);
      },
    });
    controllerRef.current = engine;

    return () => {
      engine.destroy();
      controllerRef.current = null;
    };
  }, [reducedMotion, setScrollProgress]);

  return controllerRef.current;
}
