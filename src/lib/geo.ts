// Geographic projection engine anchored precisely to Tema, Ghana & the Greenwich Meridian (0°00'E)

export const TEMA_ORIGIN = {
  lat: 5.65,
  lng: 0.0,
} as const;

// 1° lat ≈ 110.574 km, 1° lng at 5.65°N ≈ 110.77 km
const KM_PER_DEG_LAT = 110.574;
const KM_PER_DEG_LNG = 110.77;
const WORLD_UNITS_PER_KM = 4.5;

/**
 * Convert real [latitude, longitude] in Tema into right-handed Three.js world coordinates [x, z].
 * - x = 0 lies directly on the Greenwich Prime Meridian (0°00'00"E)
 * - +x = East, -x = West
 * - -z = North, +z = South (Gulf of Guinea)
 */
export function latLngToWorld(lat: number, lng: number): [number, number] {
  const x = (lng - TEMA_ORIGIN.lng) * KM_PER_DEG_LNG * WORLD_UNITS_PER_KM;
  const z = -(lat - TEMA_ORIGIN.lat) * KM_PER_DEG_LAT * WORLD_UNITS_PER_KM;
  return [x, z];
}

/**
 * Convert Three.js world coordinates [x, z] back to real [lat, lng] for live HUD telemetry.
 */
export function worldToLatLng(x: number, z: number): { lat: number; lng: number } {
  const lng = TEMA_ORIGIN.lng + x / (KM_PER_DEG_LNG * WORLD_UNITS_PER_KM);
  const lat = TEMA_ORIGIN.lat - z / (KM_PER_DEG_LAT * WORLD_UNITS_PER_KM);
  return { lat, lng };
}

/**
 * Format decimal degrees to architectural DMS telemetry string, e.g. `05°38'24"N · 00°00'03"E`
 */
export function formatCoordinateDMS(lat: number, lng: number): string {
  const fmt = (val: number, pos: string, neg: string) => {
    const dir = val >= 0 ? pos : neg;
    const abs = Math.abs(val);
    const deg = Math.floor(abs);
    const minFloat = (abs - deg) * 60;
    const min = Math.floor(minFloat);
    const sec = Math.floor((minFloat - min) * 60);
    return `${String(deg).padStart(2, '0')}°${String(min).padStart(2, '0')}'${String(sec).padStart(2, '0')}"${dir}`;
  };
  return `${fmt(lat, 'N', 'S')} · ${fmt(lng, 'E', 'W')}`;
}

// Interactive SVG Cartographic Map bounds (covering Sakumono Lagoon to Kpone coast & Motorway to Gulf of Guinea)
export const MAP_BOUNDS = {
  minLat: 5.606,
  maxLat: 5.702,
  minLng: -0.058,
  maxLng: 0.048,
  width: 1000,
  height: 760,
} as const;

export function latLngToMapXY(lat: number, lng: number): [number, number] {
  const nx = (lng - MAP_BOUNDS.minLng) / (MAP_BOUNDS.maxLng - MAP_BOUNDS.minLng);
  const ny = 1 - (lat - MAP_BOUNDS.minLat) / (MAP_BOUNDS.maxLat - MAP_BOUNDS.minLat);
  return [nx * MAP_BOUNDS.width, ny * MAP_BOUNDS.height];
}

export function mapXYToLatLng(mx: number, my: number): { lat: number; lng: number } {
  const lng = MAP_BOUNDS.minLng + (mx / MAP_BOUNDS.width) * (MAP_BOUNDS.maxLng - MAP_BOUNDS.minLng);
  const lat = MAP_BOUNDS.minLat + (1 - my / MAP_BOUNDS.height) * (MAP_BOUNDS.maxLat - MAP_BOUNDS.minLat);
  return { lat, lng };
}
