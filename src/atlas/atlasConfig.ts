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

export interface CameraPreset {
  id: string;
  label: string;
  longitude: number;
  latitude: number;
  zoom: number;
  pitch: number;
}

export const CAMERA_PRESETS: readonly CameraPreset[] = [
  { id: 'overview', label: 'Full Tema', longitude: -0.008, latitude: 5.682, zoom: 10.9, pitch: 0 },
  { id: 'harbour', label: 'Harbour & 0°', longitude: 0.004, latitude: 5.638, zoom: 13.8, pitch: 46 },
  { id: 'newtown', label: 'Newtown', longitude: 0.026, latitude: 5.654, zoom: 14.0, pitch: 42 },
  { id: 'michel-camp', label: 'Michel Camp', longitude: -0.024, latitude: 5.724, zoom: 13.5, pitch: 40 },
  { id: 'sakumono', label: 'Sakumono', longitude: -0.056, latitude: 5.625, zoom: 13.5, pitch: 42 },
];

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

export interface MeasurePoint {
  latitude: number;
  longitude: number;
}

export interface RouteEndpoint {
  name: string;
  latitude: number;
  longitude: number;
}

export type RouteMode = 'driving' | 'foot';

export interface ActiveRoute {
  origin: RouteEndpoint;
  destination: RouteEndpoint;
  mode: RouteMode;
  coordinates: Array<[number, number]>;
  distanceKm: number;
  durationMin: number;
  isFallback: boolean;
}

export interface NearbyLocation {
  key: string;
  kind: 'town' | 'community' | 'landmark' | 'poi';
  id: string;
  communityNumber?: number;
  name: string;
  subtitle: string;
  color: string;
  distanceKm: number;
}

export function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(2)} km`;
}

export function formatDuration(minutes: number): string {
  if (minutes < 1) return '< 1 min';
  const rounded = Math.round(minutes);
  if (rounded < 60) return `${rounded} min`;
  const hrs = Math.floor(rounded / 60);
  const rem = rounded % 60;
  return rem > 0 ? `${hrs}h ${rem}m` : `${hrs}h`;
}

export function computeMeasurePathKm(points: readonly MeasurePoint[]): number {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += haversineKm(
      points[i - 1].latitude,
      points[i - 1].longitude,
      points[i].latitude,
      points[i].longitude,
    );
  }
  return total;
}

export function countPlacesWithinRadius(latitude: number, longitude: number, radiusKm: number): number {
  let count = 0;
  for (const poi of TEMA_POIS_REGISTRY) {
    if (haversineKm(latitude, longitude, poi.coordinates.latitude, poi.coordinates.longitude) <= radiusKm) {
      count++;
    }
  }
  return count;
}

export function buildRadiusCircleGeoJson(
  latitude: number,
  longitude: number,
  radiusKm: number | null,
): GeoJSON.FeatureCollection<GeoJSON.Polygon> {
  if (!radiusKm || radiusKm <= 0) {
    return { type: 'FeatureCollection', features: [] };
  }
  const steps = 64;
  const coords: Array<[number, number]> = [];
  const latRad = (latitude * Math.PI) / 180;
  const degLat = radiusKm / 111.32;
  const degLon = radiusKm / (111.32 * Math.cos(latRad));

  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    coords.push([longitude + degLon * Math.cos(theta), latitude + degLat * Math.sin(theta)]);
  }

  return {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { radiusKm },
        geometry: {
          type: 'Polygon',
          coordinates: [coords],
        },
      },
    ],
  };
}

export function buildRouteGeoJson(
  route: ActiveRoute | null,
): GeoJSON.FeatureCollection<GeoJSON.LineString | GeoJSON.Point> {
  if (!route) return { type: 'FeatureCollection', features: [] };
  return {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { kind: 'route-line' },
        geometry: {
          type: 'LineString',
          coordinates: route.coordinates,
        },
      },
      {
        type: 'Feature',
        properties: { kind: 'route-start', label: route.origin.name },
        geometry: {
          type: 'Point',
          coordinates: [route.origin.longitude, route.origin.latitude],
        },
      },
      {
        type: 'Feature',
        properties: { kind: 'route-end', label: route.destination.name },
        geometry: {
          type: 'Point',
          coordinates: [route.destination.longitude, route.destination.latitude],
        },
      },
    ],
  };
}

export async function fetchOsrmRoute(
  origin: RouteEndpoint,
  destination: RouteEndpoint,
  mode: RouteMode,
): Promise<ActiveRoute> {
  const profile = mode === 'foot' ? 'foot' : 'driving';
  const url = `https://router.project-osrm.org/route/v1/${profile}/${origin.longitude},${origin.latitude};${destination.longitude},${destination.latitude}?overview=full&geometries=geojson`;
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 7500);
    const res = await fetch(url, { signal: controller.signal });
    window.clearTimeout(timer);
    if (!res.ok) throw new Error('OSRM error');
    const data = (await res.json()) as {
      routes?: Array<{
        distance: number;
        duration: number;
        geometry: { coordinates: Array<[number, number]> };
      }>;
    };
    const first = data.routes?.[0];
    if (!first || !first.geometry?.coordinates?.length) throw new Error('No route');
    return {
      origin,
      destination,
      mode,
      coordinates: first.geometry.coordinates,
      distanceKm: first.distance / 1000,
      durationMin: first.duration / 60,
      isFallback: false,
    };
  } catch {
    const straightKm = haversineKm(
      origin.latitude,
      origin.longitude,
      destination.latitude,
      destination.longitude,
    );
    const speedKmh = mode === 'foot' ? 4.8 : 32;
    return {
      origin,
      destination,
      mode,
      coordinates: [
        [origin.longitude, origin.latitude],
        [destination.longitude, destination.latitude],
      ],
      distanceKm: straightKm,
      durationMin: (straightKm / speedKmh) * 60,
      isFallback: true,
    };
  }
}

export function selectionToPlaceParam(selection: AtlasSelection): string | null {
  if (!selection) return null;
  if (selection.kind === 'community') return `c-${selection.item.number}`;
  if (selection.kind === 'town') return `town-${selection.item.id}`;
  if (selection.kind === 'landmark') return `key-${selection.item.id}`;
  return selection.item.id;
}

export function resolvePlaceParam(param: string): AtlasSelection {
  if (!param) return null;
  if (param.startsWith('c-')) {
    const num = Number(param.slice(2));
    const item = COMMUNITIES_REGISTRY.find((c) => c.number === num);
    return item ? { kind: 'community', item } : null;
  }
  if (param.startsWith('town-')) {
    const id = param.slice(5);
    const item = TEMA_TOWNS_REGISTRY.find((t) => t.id === id);
    return item ? { kind: 'town', item } : null;
  }
  if (param.startsWith('key-')) {
    const id = param.slice(4);
    const item = GEO_LOCATIONS_REGISTRY.find((l) => l.id === id);
    return item ? { kind: 'landmark', item } : null;
  }
  const poi = TEMA_POIS_REGISTRY.find((p) => p.id === param);
  return poi ? { kind: 'poi', item: poi } : null;
}

export function findNearbyLocations(
  latitude: number,
  longitude: number,
  excludeKey: string,
  limit = 5,
): NearbyLocation[] {
  const candidates: NearbyLocation[] = [];

  for (const loc of GEO_LOCATIONS_REGISTRY) {
    if (!loc.coordinates) continue;
    const key = `landmark:${loc.id}`;
    if (key === excludeKey) continue;
    candidates.push({
      key,
      kind: 'landmark',
      id: loc.id,
      name: loc.name,
      subtitle: 'Flagship Landmark',
      color: '#C85A32',
      distanceKm: haversineKm(latitude, longitude, loc.coordinates.latitude, loc.coordinates.longitude),
    });
  }

  for (const town of TEMA_TOWNS_REGISTRY) {
    const key = `town:${town.id}`;
    if (key === excludeKey) continue;
    candidates.push({
      key,
      kind: 'town',
      id: town.id,
      name: town.name,
      subtitle: town.municipality,
      color: '#0F766E',
      distanceKm: haversineKm(latitude, longitude, town.coordinates.latitude, town.coordinates.longitude),
    });
  }

  for (const c of COMMUNITIES_REGISTRY) {
    if (!c.coordinates) continue;
    const key = `community:${c.number}`;
    if (key === excludeKey) continue;
    candidates.push({
      key,
      kind: 'community',
      id: String(c.number),
      communityNumber: c.number,
      name: c.name,
      subtitle: `District ${String(c.number).padStart(2, '0')}`,
      color: '#6E675C',
      distanceKm: haversineKm(latitude, longitude, c.coordinates.latitude, c.coordinates.longitude),
    });
  }

  for (const poi of TEMA_POIS_REGISTRY) {
    const key = `poi:${poi.id}`;
    if (key === excludeKey) continue;
    const meta = POI_CATEGORY_MAP[poi.category];
    candidates.push({
      key,
      kind: 'poi',
      id: poi.id,
      name: poi.name,
      subtitle: meta.shortLabel,
      color: meta.color,
      distanceKm: haversineKm(latitude, longitude, poi.coordinates.latitude, poi.coordinates.longitude),
    });
  }

  candidates.sort((a, b) => a.distanceKm - b.distanceKm);
  return candidates.slice(0, limit);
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

export function buildMeasureGeoJson(
  points: readonly MeasurePoint[],
): GeoJSON.FeatureCollection<GeoJSON.LineString | GeoJSON.Point> {
  const features: Array<GeoJSON.Feature<GeoJSON.LineString | GeoJSON.Point>> = [];

  if (points.length >= 2) {
    features.push({
      type: 'Feature',
      properties: { kind: 'line' },
      geometry: {
        type: 'LineString',
        coordinates: points.map((p) => [p.longitude, p.latitude]),
      },
    });
  }

  points.forEach((p, idx) => {
    features.push({
      type: 'Feature',
      properties: { kind: 'point', index: idx + 1 },
      geometry: {
        type: 'Point',
        coordinates: [p.longitude, p.latitude],
      },
    });
  });

  return { type: 'FeatureCollection', features };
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
        categoryLabel: POI_CATEGORY_MAP[poi.category].shortLabel,
        area: poi.area,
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
