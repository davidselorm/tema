import type { GraphicsQualityTier, ViewportTier } from '@/types';

export const VIEWPORT_BREAKPOINTS = {
  mobileMax: 767,
  tabletMax: 1023,
} as const;

export const DPR_CAP_BY_QUALITY: Record<GraphicsQualityTier, number> = {
  'fallback-2d': 1,
  low: 1,
  medium: 1.5,
  high: 2,
};

export function resolveViewportTier(width: number): ViewportTier {
  if (width <= VIEWPORT_BREAKPOINTS.mobileMax) return 'mobile';
  if (width <= VIEWPORT_BREAKPOINTS.tabletMax) return 'tablet';
  return 'desktop';
}
