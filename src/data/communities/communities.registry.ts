import type { CommunityProfile, PlannedCommunityNumber } from '@/types';

/**
 * Stage 1 empty typed registry for Tema's 26 original planned communities.
 * Verified community profiles, coordinates, landmarks, and photography will be
 * authored exclusively during the dedicated research & verification stage.
 */
export const PLANNED_COMMUNITY_NUMBERS: readonly PlannedCommunityNumber[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26,
] as const;

export const COMMUNITIES_REGISTRY: readonly CommunityProfile[] = [];

export function getCommunityByNumber(
  communityNumber: PlannedCommunityNumber,
): CommunityProfile | undefined {
  return COMMUNITIES_REGISTRY.find((community) => community.number === communityNumber);
}

export function getCommunityBySlug(slug: string): CommunityProfile | undefined {
  return COMMUNITIES_REGISTRY.find((community) => community.slug === slug);
}
