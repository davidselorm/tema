/**
 * Central route path definitions shared by React Router and future navigation modules.
 */

export const ROUTE_PATHS = {
  home: '/',
  designSystem: '/design-system',
  explore: '/explore',
  communities: '/communities',
  communityDetail: '/communities/:communitySlug',
  landmarks: '/landmarks',
  gallery: '/gallery',
  about: '/about',
} as const;

export function buildCommunityRoute(communityNumber: number): string {
  return `/communities/community-${communityNumber}`;
}
