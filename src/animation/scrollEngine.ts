import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DESIGN_TOKENS } from '@/styles/tokens';

gsap.registerPlugin(ScrollTrigger);

export interface ScrollEngineOptions {
  reducedMotion?: boolean;
  onProgress?: (progress: number, velocity: number) => void;
}

export interface ScrollEngineController {
  lenis: Lenis | null;
  start: () => void;
  stop: () => void;
  scrollToTop: () => void;
  refresh: () => void;
  destroy: () => void;
}

/**
 * Integrates Lenis smooth scrolling cleanly with GSAP's ticker and ScrollTrigger.
 * Automatically disables smooth-wheel inertia when prefers-reduced-motion is active.
 */
export function createScrollEngine(options: ScrollEngineOptions = {}): ScrollEngineController {
  const { reducedMotion = false, onProgress } = options;

  if (typeof window === 'undefined' || reducedMotion) {
    return {
      lenis: null,
      start: () => undefined,
      stop: () => undefined,
      scrollToTop: () => window.scrollTo({ top: 0, behavior: 'auto' }),
      refresh: () => ScrollTrigger.refresh(),
      destroy: () => undefined,
    };
  }

  const lenis = new Lenis({
    duration: DESIGN_TOKENS.motion.lenisDuration,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.25,
  });

  const handleLenisScroll = ({
    progress,
    velocity,
  }: {
    progress: number;
    velocity: number;
  }) => {
    ScrollTrigger.update();
    onProgress?.(progress, velocity);
  };

  lenis.on('scroll', handleLenisScroll);

  const tickerCallback = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  return {
    lenis,
    start: () => lenis.start(),
    stop: () => lenis.stop(),
    scrollToTop: () => lenis.scrollTo(0, { immediate: true }),
    refresh: () => ScrollTrigger.refresh(),
    destroy: () => {
      gsap.ticker.remove(tickerCallback);
      lenis.off('scroll', handleLenisScroll);
      lenis.destroy();
    },
  };
}
