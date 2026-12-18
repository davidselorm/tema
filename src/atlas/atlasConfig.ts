import { COMMUNITIES_REGISTRY } from '@/data/communities/communities.registry';
import { GEO_LOCATIONS_REGISTRY } from '@/data/geography/locations.registry';
import type { CommunityProfile, GeoLocationRecord } from '@/types';

export type BasemapId = 'obsidian' | 'paper' | 'liberty';

export interface BasemapOption {
  id: BasemapId;
  label: string;
  styleUrl: string;
  theme: 'dark' | 'light';
}

export const BASEMAP_OPTIONS: readonly BasemapOption[] = [
  {
    id: 'obsidian',
    label: 'Obsidian',
    styleUrl: 'https://tiles.openfreemap.org/styles/dark',
    theme: 'dark',
  },
  {
    id: 'paper',
    label: 'Paper',
    styleUrl: 'https://tiles.openfreemap.org/styles/positron',
    theme: 'light',
  },
  {
    id: 'liberty',
    label: 'Street',
    styleUrl: 'https://tiles.openfreemap.org/styles/liberty',
    theme: 'light',
  },
];

export const INITIAL_CAMERA = {
  longitude: -0.012,
  latitude: 5.675,
  zoom: 11.2,
  pitch: 0,
  bearing: 0,
} as const;

export const LANDMARK_MEDIA_MAP: Record<string, string> = {
  'port-of-tema': 'tema-port-vessel-entry-5k-01',
  'sakumono-lagoon': 'tema-sakumo-ramsar-coast-road-01',
  'ghacem-industrial': 'tema-descent-industrial-ghacem-01',
  'tema-fishing-harbour': 'tema-fishing-port-usaid-wide-01',
};

export type AtlasSelection =
  | { kind: 'community'; item: CommunityProfile }
  | { kind: 'landmark'; item: GeoLocationRecord }
  | null;

export interface AtlasLayers {
  districts: boolean;
  landmarks: boolean;
  meridian: boolean;
}

export interface CameraTelemetry {
  latitude: number;
  longitude: number;
  zoom: number;
  bearing: number;
  pitch: number;
}

/**
 * Calculates horizontal east-west distance from the Prime Meridian (0° longitude)
 * at the given latitude in kilometres.
 */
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
            [0, 5.88],
          ],
        },
      },
    ],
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
