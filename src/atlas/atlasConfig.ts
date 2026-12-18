import { COMMUNITIES_REGISTRY } from '@/data/communities/communities.registry';
import { GEO_LOCATIONS_REGISTRY } from '@/data/geography/locations.registry';
import {
  TEMA_POIS_REGISTRY,
  type PoiCategory,
  type TemaPoi,
} from '@/data/geography/pois.registry';
import { TEMA_TOWNS_REGISTRY, type TemaTown } from '@/data/geography/towns.registry';
import type { CommunityProfile, GeoLocationRecord } from '@/types';

export type BasemapId = 'liberty' | 'paper' | 'obsidian';

export interface BasemapOption {
  id: BasemapId;
  label: string;
  styleUrl: string;
  theme: 'dark' | 'light';
}

export const BASEMAP_OPTIONS: readonly BasemapOption[] = [
  {
    id: 'liberty',
    label: 'Street',
    styleUrl: 'https://tiles.openfreemap.org/styles/liberty',
    theme: 'light',
  },
  {
    id: 'paper',
    label: 'Paper',
    styleUrl: 'https://tiles.openfreemap.org/styles/positron',
    theme: 'light',
  },
  {
    id: 'obsidian',
    label: 'Obsidian',
    styleUrl: 'https://tiles.openfreemap.org/styles/dark',
    theme: 'dark',
  },
];

export const INITIAL_CAMERA = {
  longitude: -0.008,
  latitude: 5.682,
  zoom: 10.9,
  pitch: 0,
  bearing: 0,
} as const;

export const LANDMARK_MEDIA_MAP: Record<string, string> = {
  'port-of-tema': 'tema-port-vessel-entry-5k-01',
  'sakumono-lagoon': 'tema-sakumo-ramsar-coast-road-01',
  'ghacem-industrial': 'tema-descent-industrial-ghacem-01',
  'tema-fishing-harbour': 'tema-fishing-port-usaid-wide-01',
};

export interface PoiCategoryMeta {
  id: PoiCategory;
  label: string;
  shortLabel: string;
  color: string;
}

export const POI_CATEGORIES: readonly PoiCategoryMeta[] = [
  { id: 'school', label: 'Schools & Colleges', shortLabel: 'Schools', color: '#EAB308' },
  { id: 'sports', label: 'Sports, Courts & Fields', shortLabel: 'Sports', color: '#84CC16' },
  { id: 'hospital', label: 'Hospitals & Clinics', shortLabel: 'Hospitals', color: '#38BDF8' },
  { id: 'hotel', label: 'Hotels & Stays', shortLabel: 'Hotels', color: '#FB7185' },
  { id: 'restaurant', label: 'Restaurants & Cafes', shortLabel: 'Dining', color: '#F97316' },
  { id: 'recreation', label: 'Parks, Beaches & Clubs', shortLabel: 'Parks', color: '#34D399' },
  { id: 'worship', label: 'Churches & Worship', shortLabel: 'Churches', color: '#A78BFA' },
  { id: 'civic', label: 'Markets & Civic', shortLabel: 'Civic', color: '#D4A359' },
];

export const POI_CATEGORY_MAP: Record<PoiCategory, PoiCategoryMeta> = Object.fromEntries(
  POI_CATEGORIES.map((c) => [c.id, c]),
) as Record<PoiCategory, PoiCategoryMeta>;

export type AtlasSelection =
  | { kind: 'community'; item: CommunityProfile }
  | { kind: 'town'; item: TemaTown }
  | { kind: 'landmark'; item: GeoLocationRecord }
  | { kind: 'poi'; item: TemaPoi }
  | null;

export interface AtlasLayers {
  towns: boolean;
  districts: boolean;
  landmarks: boolean;
  pois: boolean;
  meridian: boolean;
}

export interface CameraTelemetry {
  latitude: number;
  longitude: number;
  zoom: number;
  bearing: number;
  pitch: number;
}

export function formatMeridianOffset(latitude: number, longitude: number): string {
  const kmPerDegLng = 111.32 * Math.cos((latitude * Math.PI) / 180);
  const km = Math.abs(longitude) * kmPerDegLng;
  if (km < 0.05) return 'On 0° Meridian';
  const dir = longitude >= 0 ? 'E' : 'W';
  return `${km.toFixed(1)} km ${dir} of 0°`;
}

export function buildMeridianLineGeoJson(): GeoJSON.FeatureCollection<GeoJSON.LineString> {
  return {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { label: 'PRIME MERIDIAN 0°00′00″' },
        geometry: {
          type: 'LineString',
          coordinates: [
            [0, 5.42],
            [0, 5.92],
          ],
        },
      },
    ],
  };
}

export function buildTownsGeoJson(): GeoJSON.FeatureCollection<GeoJSON.Point> {
  return {
    type: 'FeatureCollection',
    features: TEMA_TOWNS_REGISTRY.map((town) => ({
      type: 'Feature' as const,
      properties: {
        id: town.id,
        name: town.name,
        municipality: town.municipality,
      },
      geometry: {
        type: 'Point' as const,
        coordinates: [town.coordinates.longitude, town.coordinates.latitude],
      },
    })),
  };
}

export function buildCommunitiesGeoJson(): GeoJSON.FeatureCollection<GeoJSON.Point> {
  return {
    type: 'FeatureCollection',
    features: COMMUNITIES_REGISTRY.flatMap((community) =>
      community.coordinates
        ? [
            {
              type: 'Feature' as const,
              id: community.number,
              properties: {
                number: community.number,
                name: community.name,
                status: community.coordinates.verificationStatus,
              },
              geometry: {
                type: 'Point' as const,
                coordinates: [community.coordinates.longitude, community.coordinates.latitude],
              },
            },
          ]
        : [],
    ),
  };
}

export function buildLandmarksGeoJson(): GeoJSON.FeatureCollection<GeoJSON.Point> {
  return {
    type: 'FeatureCollection',
    features: GEO_LOCATIONS_REGISTRY.flatMap((loc) =>
      loc.coordinates
        ? [
            {
              type: 'Feature' as const,
              properties: {
                id: loc.id,
                name: loc.name,
                status: loc.coordinates.verificationStatus,
              },
              geometry: {
                type: 'Point' as const,
                coordinates: [loc.coordinates.longitude, loc.coordinates.latitude],
              },
            },
          ]
        : [],
    ),
  };
}

export function buildPoisGeoJson(
  categoryFilter: PoiCategory | 'all',
): GeoJSON.FeatureCollection<GeoJSON.Point> {
  return {
    type: 'FeatureCollection',
    features: TEMA_POIS_REGISTRY.filter(
      (poi) => categoryFilter === 'all' || poi.category === categoryFilter,
    ).map((poi) => ({
      type: 'Feature' as const,
      properties: {
        id: poi.id,
        name: poi.name,
        category: poi.category,
        color: POI_CATEGORY_MAP[poi.category].color,
      },
      geometry: {
        type: 'Point' as const,
        coordinates: [poi.coordinates.longitude, poi.coordinates.latitude],
      },
    })),
  };
}

export function buildSelectionGeoJson(
  selection: AtlasSelection,
): GeoJSON.FeatureCollection<GeoJSON.Point> {
  const coords = selection?.item.coordinates;
  if (!coords) {
    return { type: 'FeatureCollection', features: [] };
  }
  return {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: {},
        geometry: {
          type: 'Point',
          coordinates: [coords.longitude, coords.latitude],
        },
      },
    ],
  };
}
