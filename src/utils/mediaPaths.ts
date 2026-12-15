import type { PhotographyCategory } from '@/types';

export const PHOTOGRAPHY_CATEGORIES: readonly PhotographyCategory[] = [
  'aerial-drone',
  'harbour-port',
  'roads-infrastructure',
  'residential-communities',
  'industrial-areas',
  'markets-businesses',
  'people-everyday-life',
  'coastal-waterfront',
  'night-photography',
] as const;

export function buildPhotographyAssetUrl(
  category: PhotographyCategory,
  filename: string,
): string {
  return `/media/photography/${category}/${filename}`;
}

export function buildAudioAssetUrl(filename: string): string {
  return `/media/audio/${filename}`;
}
