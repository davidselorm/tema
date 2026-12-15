import * as THREE from 'three';
import { DPR_CAP_BY_QUALITY, resolveViewportTier } from '@/config/performance.config';
import type { DeviceCapabilities, GraphicsQualityTier } from '@/types';

export function detectDeviceCapabilities(): DeviceCapabilities {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return {
      hasWebGL: false,
      hasWebGL2: false,
      prefersReducedMotion: false,
      viewportTier: 'desktop',
      qualityTier: 'fallback-2d',
      maxDevicePixelRatio: 1,
    };
  }

  let hasWebGL2 = false;
  let hasWebGL = false;

  try {
    const canvas = document.createElement('canvas');
    hasWebGL2 = Boolean(canvas.getContext('webgl2'));
    hasWebGL = hasWebGL2 || Boolean(canvas.getContext('webgl'));
  } catch {
    hasWebGL2 = false;
    hasWebGL = false;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const viewportTier = resolveViewportTier(window.innerWidth);

  let qualityTier: GraphicsQualityTier = 'fallback-2d';
  if (hasWebGL && !prefersReducedMotion) {
    if (viewportTier === 'mobile') {
      qualityTier = 'low';
    } else if (viewportTier === 'tablet' || !hasWebGL2) {
      qualityTier = 'medium';
    } else {
      qualityTier = 'high';
    }
  }

  return {
    hasWebGL,
    hasWebGL2,
    prefersReducedMotion,
    viewportTier,
    qualityTier,
    maxDevicePixelRatio: Math.min(window.devicePixelRatio || 1, DPR_CAP_BY_QUALITY[qualityTier]),
  };
}

/**
 * Recursively disposes Three.js geometries, materials, and textures on scene unmount
 * to prevent GPU memory leaks across route transitions.
 */
export function disposeThreeObjectTree(root: THREE.Object3D): void {
  root.traverse((node) => {
    if (node instanceof THREE.Mesh || node instanceof THREE.Line || node instanceof THREE.Points) {
      node.geometry?.dispose();
      const materials = Array.isArray(node.material) ? node.material : [node.material];
      for (const material of materials) {
        if (!material) continue;
        for (const value of Object.values(material)) {
          if (value instanceof THREE.Texture) {
            value.dispose();
          }
        }
        material.dispose();
      }
    }
  });
}
