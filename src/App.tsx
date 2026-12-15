import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { AppRouter } from '@/router/AppRouter';

/**
 * Root application bootstrap.
 * Initializes device/WebGL capability detection, Lenis + GSAP ScrollTrigger engine,
 * and route-split navigation without rendering any visual UI in Stage 1.
 */
export function App() {
  useDeviceCapabilities();
  useSmoothScroll();

  return <AppRouter />;
}

export default App;
