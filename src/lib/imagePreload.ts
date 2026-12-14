import { COMMUNITIES_26, type CommunityRecord } from '../data/communities26';

const preloadedSet = new Set<string>();

/**
 * Quietly preloads upcoming high-resolution cinema frames during idle time
 * without competing with initial First Contentful Paint.
 */
export function preloadImageUrls(urls: string[]): void {
  if (typeof window === 'undefined') return;
  const run = () => {
    for (const url of urls) {
      if (!url || preloadedSet.has(url)) continue;
      preloadedSet.add(url);
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
    }
  };

  const ric = (window as Window & { requestIdleCallback?: (cb: () => void) => number })
    .requestIdleCallback;
  if (typeof ric === 'function') {
    ric(run);
  } else {
    globalThis.setTimeout(run, 180);
  }
}

let cachedWebGL: boolean | null = null;

export function detectWebGLSupport(): boolean {
  if (cachedWebGL !== null) return cachedWebGL;
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    cachedWebGL = Boolean(gl);
    return cachedWebGL;
  } catch {
    cachedWebGL = false;
    return false;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isCompactMobileViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768;
}

export interface NeighbourCommunity {
  community: CommunityRecord;
  distanceKm: number;
  bearingLabel: string;
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function compassFromBearing(deg: number): string {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const idx = Math.round((((deg % 360) + 360) % 360) / 45) % 8;
  return dirs[idx];
}

/**
 * Computes geographically verified nearest neighbouring Tema communities
 * using Haversine distance & true spherical compass bearing.
 */
export function getNeighbouringCommunities(
  origin: CommunityRecord,
  limit = 4,
): NeighbourCommunity[] {
  const R = 6371;
  const lat1 = toRad(origin.lat);
  const lng1 = toRad(origin.lng);

  return COMMUNITIES_26.filter((c) => c.id !== origin.id)
    .map((candidate) => {
      const lat2 = toRad(candidate.lat);
      const lng2 = toRad(candidate.lng);
      const dLat = lat2 - lat1;
      const dLng = lng2 - lng1;

      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
      const dist = 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

      const y = Math.sin(dLng) * Math.cos(lat2);
      const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
      const brng = (Math.atan2(y, x) * 180) / Math.PI;

      return {
        community: candidate,
        distanceKm: Math.round(dist * 10) / 10,
        bearingLabel: compassFromBearing(brng),
      };
    })
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, limit);
}
