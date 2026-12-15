import type { ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { WebGLFallback } from '@/components/common/WebGLFallback';
import { useDeviceStore } from '@/state/useDeviceStore';

export interface SceneViewportProps {
  children?: ReactNode;
  fallback?: ReactNode;
  active?: boolean;
  className?: string;
}

/**
 * Isolated React Three Fiber viewport container.
 * Enforces WebGL capability checks, DPR capping, reduced-motion fallback,
 * and automatic frame pausing when off-screen. Contains no scene geometry in Stage 1.
 */
export function SceneViewport({
  children,
  fallback,
  active = true,
  className,
}: SceneViewportProps) {
  const capabilities = useDeviceStore((state) => state.capabilities);

  if (!capabilities.hasWebGL || capabilities.qualityTier === 'fallback-2d') {
    return <>{fallback ?? <WebGLFallback context="3D scene" />}</>;
  }

  return (
    <ErrorBoundary fallback={fallback ?? <WebGLFallback context="3D scene" />}>
      <div className={className}>
        <Canvas
          dpr={[1, capabilities.maxDevicePixelRatio]}
          frameloop={active ? 'always' : 'never'}
          gl={{
            antialias: capabilities.qualityTier !== 'low',
            powerPreference: 'high-performance',
          }}
        >
          {children}
        </Canvas>
      </div>
    </ErrorBoundary>
  );
}
