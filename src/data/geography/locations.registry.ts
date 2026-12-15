import type { GeographicClassification, GeoLocationRecord } from '@/types';

/**
 * Stage 1 empty typed geographic registry.
 * Enforces explicit separation between:
 *  1. planned_community_26
 *  2. wider_tema_development
 *  3. neighbouring_municipality
 * No coordinates, boundaries, or place records are fabricated in Stage 1.
 */
export const GEO_LOCATIONS_REGISTRY: readonly GeoLocationRecord[] = [];

export function getLocationsByClassification(
  classification: GeographicClassification,
): readonly GeoLocationRecord[] {
  return GEO_LOCATIONS_REGISTRY.filter(
    (location) => location.classification === classification,
  );
}
