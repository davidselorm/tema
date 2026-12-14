import type { StyleSpecification } from 'maplibre-gl';
import type { MapVisualStyle } from '../state/experienceStore';
import {
  COMMUNITIES_26_GEOJSON,
  MAJOR_CORRIDORS_GEOJSON,
  MUNICIPAL_BOUNDARIES_GEOJSON,
  PRIME_MERIDIAN_GEOJSON,
  SETTLEMENTS_GEOJSON,
} from './temaGeoJson';

export interface TemaStyleOptions {
  visualStyle: MapVisualStyle;
  show3DBuildings?: boolean;
  showCorridors?: boolean;
  showBoundaries?: boolean;
  showMeridian?: boolean;
  showLabels?: boolean;
}

/**
 * Builds an authentic, zero-API-key MapLibre GL 3D style combining:
 * - Esri World Imagery high-resolution real aerial satellite tiles of Tema, Ghana
 * - OpenFreeMap OpenStreetMap vector tiles for real 3D extruded building footprints & real roads
 * - Precision Tema GeoJSON overlays (0°00′E Meridian, Motorway/Rail corridors, 26 Communities & Settlements)
 */
export function buildTemaMapStyle(opts: TemaStyleOptions): StyleSpecification {
  const {
    visualStyle,
    show3DBuildings = true,
    showCorridors = true,
    showBoundaries = true,
    showMeridian = true,
    showLabels = true,
  } = opts;

  const isSatellite = visualStyle === 'satellite';

  const layers: StyleSpecification['layers'] = [
    {
      id: 'bg-midnight',
      type: 'background',
      paint: {
        'background-color': '#080D12',
      },
    },
    // Real high-resolution aerial satellite photography (Esri World Imagery)
    {
      id: 'esri-satellite-layer',
      type: 'raster',
      source: 'esri-satellite',
      paint: {
        'raster-opacity': isSatellite ? 0.94 : 0.0,
        'raster-saturation': -0.14,
        'raster-contrast': 0.14,
        'raster-brightness-max': 0.86,
        'raster-brightness-min': 0.04,
      },
    },
    // Architectural mode: real OSM water & landcover polygons
    {
      id: 'arch-water',
      type: 'fill',
      source: 'openmaptiles',
      'source-layer': 'water',
      layout: { visibility: isSatellite ? 'none' : 'visible' },
      paint: {
        'fill-color': '#0c2335',
      },
    },
    {
      id: 'arch-parks',
      type: 'fill',
      source: 'openmaptiles',
      'source-layer': 'park',
      layout: { visibility: isSatellite ? 'none' : 'visible' },
      paint: {
        'fill-color': '#0d2624',
        'fill-opacity': 0.7,
      },
    },
    // Real OpenStreetMap road hierarchy lines (subtle crisp overlay on satellite, glowing on architectural)
    {
      id: 'osm-roads-minor',
      type: 'line',
      source: 'openmaptiles',
      'source-layer': 'transportation',
      minzoom: 12.2,
      filter: ['in', ['get', 'class'], ['literal', ['minor', 'service', 'tertiary']]],
      paint: {
        'line-color': isSatellite ? '#54D6E8' : '#254a63',
        'line-width': ['interpolate', ['linear'], ['zoom'], 12, 0.5, 16, 1.4],
        'line-opacity': isSatellite ? 0.16 : 0.55,
      },
    },
    {
      id: 'osm-roads-major',
      type: 'line',
      source: 'openmaptiles',
      'source-layer': 'transportation',
      minzoom: 10.5,
      filter: ['in', ['get', 'class'], ['literal', ['motorway', 'trunk', 'primary', 'secondary']]],
      paint: {
        'line-color': isSatellite ? '#54D6E8' : '#3a7a9c',
        'line-width': ['interpolate', ['linear'], ['zoom'], 10.5, 1.0, 15, 2.8],
        'line-opacity': isSatellite ? 0.34 : 0.78,
      },
    },
    // REAL 3D EXTRUDED OPENSTREETMAP BUILDINGS OF TEMA (zero cartoon primitives!)
    {
      id: 'osm-buildings-3d',
      type: 'fill-extrusion',
      source: 'openmaptiles',
      'source-layer': 'building',
      minzoom: 13.0,
      layout: {
        visibility: show3DBuildings ? 'visible' : 'none',
      },
      paint: {
        'fill-extrusion-color': [
          'interpolate',
          ['linear'],
          ['coalesce', ['get', 'render_height'], 8],
          0,
          isSatellite ? '#102433' : '#132738',
          15,
          isSatellite ? '#1b4761' : '#1e506e',
          40,
          '#54D6E8',
        ],
        'fill-extrusion-height': [
          'interpolate',
          ['linear'],
          ['zoom'],
          13.0,
          0,
          13.8,
          ['coalesce', ['get', 'render_height'], 8],
        ],
        'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
        'fill-extrusion-opacity': isSatellite ? 0.46 : 0.86,
        'fill-extrusion-vertical-gradient': true,
      },
    },
    // Municipal Administrative Distinction Lines (TMA vs Tema West vs Kpone-Katamanso vs Ashaiman)
    {
      id: 'tema-municipal-boundaries',
      type: 'line',
      source: 'tema-boundaries',
      layout: {
        visibility: showBoundaries ? 'visible' : 'none',
      },
      paint: {
        'line-color': '#F5F4EF',
        'line-width': 1.4,
        'line-dasharray': [4, 4],
        'line-opacity': 0.48,
      },
    },
    // Major Tema Infrastructure Corridors (N1 Motorway, 96.7 km Tema-Mpakadan Rail, Harbour Road, Beach Road)
    {
      id: 'tema-corridors-glow',
      type: 'line',
      source: 'tema-corridors',
      layout: {
        visibility: showCorridors ? 'visible' : 'none',
        'line-cap': 'round',
        'line-join': 'round',
      },
      paint: {
        'line-color': [
          'match',
          ['get', 'kind'],
          'motorway',
          '#E5A94C',
          'rail',
          '#5AE6B5',
          'coastal',
          '#7CC6FE',
          '#54D6E8',
        ],
        'line-width': ['interpolate', ['linear'], ['zoom'], 10.5, 4, 15, 9],
        'line-blur': 4,
        'line-opacity': 0.35,
      },
    },
    {
      id: 'tema-corridors-core',
      type: 'line',
      source: 'tema-corridors',
      layout: {
        visibility: showCorridors ? 'visible' : 'none',
        'line-cap': 'round',
        'line-join': 'round',
      },
      paint: {
        'line-color': [
          'match',
          ['get', 'kind'],
          'motorway',
          '#E5A94C',
          'rail',
          '#5AE6B5',
          'coastal',
          '#7CC6FE',
          '#54D6E8',
        ],
        'line-width': ['interpolate', ['linear'], ['zoom'], 10.5, 1.6, 15, 3.0],
        'line-opacity': 0.88,
      },
    },
    // Greenwich Prime Meridian (0°00′00″E) Laser Line
    {
      id: 'prime-meridian-glow',
      type: 'line',
      source: 'prime-meridian',
      layout: {
        visibility: showMeridian ? 'visible' : 'none',
      },
      paint: {
        'line-color': '#54D6E8',
        'line-width': 8,
        'line-blur': 6,
        'line-opacity': 0.38,
      },
    },
    {
      id: 'prime-meridian-line',
      type: 'line',
      source: 'prime-meridian',
      layout: {
        visibility: showMeridian ? 'visible' : 'none',
      },
      paint: {
        'line-color': '#54D6E8',
        'line-width': 1.8,
        'line-dasharray': [6, 4],
        'line-opacity': 0.92,
      },
    },
    // 26 Planned Communities Vector Markers
    {
      id: 'communities-halo',
      type: 'circle',
      source: 'tema-communities',
      paint: {
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 11, 7, 15, 12],
        'circle-color': ['get', 'color'],
        'circle-opacity': 0.18,
        'circle-stroke-width': 1,
        'circle-stroke-color': ['get', 'color'],
        'circle-stroke-opacity': 0.55,
      },
    },
    {
      id: 'communities-dot',
      type: 'circle',
      source: 'tema-communities',
      paint: {
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 11, 3.4, 15, 5.2],
        'circle-color': ['get', 'color'],
        'circle-stroke-width': 1.5,
        'circle-stroke-color': '#080D12',
      },
    },
    {
      id: 'communities-label',
      type: 'symbol',
      source: 'tema-communities',
      layout: {
        visibility: showLabels ? 'visible' : 'none',
        'text-field': ['get', 'shortName'],
        'text-font': ['Noto Sans Bold'],
        'text-size': ['interpolate', ['linear'], ['zoom'], 11, 9.5, 14.5, 12],
        'text-offset': [0, -1.35],
        'text-anchor': 'bottom',
        'text-allow-overlap': false,
      },
      paint: {
        'text-color': '#F5F4EF',
        'text-halo-color': '#080D12',
        'text-halo-width': 1.8,
      },
    },
    // Associated Settlements & Landmarks Markers
    {
      id: 'settlements-dot',
      type: 'circle',
      source: 'tema-settlements',
      paint: {
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 11, 4.5, 15, 6.5],
        'circle-color': '#E5A94C',
        'circle-stroke-width': 2,
        'circle-stroke-color': '#080D12',
      },
    },
    {
      id: 'settlements-label',
      type: 'symbol',
      source: 'tema-settlements',
      layout: {
        visibility: showLabels ? 'visible' : 'none',
        'text-field': ['upcase', ['get', 'shortName']],
        'text-font': ['Noto Sans Bold'],
        'text-size': ['interpolate', ['linear'], ['zoom'], 11, 9.5, 14.5, 11.5],
        'text-offset': [0, 1.3],
        'text-anchor': 'top',
      },
      paint: {
        'text-color': '#E5A94C',
        'text-halo-color': '#080D12',
        'text-halo-width': 1.8,
      },
    },
  ];

  return {
    version: 8,
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    sources: {
      'esri-satellite': {
        type: 'raster',
        tiles: [
          'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        ],
        tileSize: 256,
        maxzoom: 18,
        attribution: 'Imagery © Esri, Maxar, Earthstar Geographics',
      },
      openmaptiles: {
        type: 'vector',
        url: 'https://tiles.openfreemap.org/planet',
      },
      'prime-meridian': {
        type: 'geojson',
        data: PRIME_MERIDIAN_GEOJSON,
      },
      'tema-corridors': {
        type: 'geojson',
        data: MAJOR_CORRIDORS_GEOJSON,
      },
      'tema-boundaries': {
        type: 'geojson',
        data: MUNICIPAL_BOUNDARIES_GEOJSON,
      },
      'tema-communities': {
        type: 'geojson',
        data: COMMUNITIES_26_GEOJSON,
      },
      'tema-settlements': {
        type: 'geojson',
        data: SETTLEMENTS_GEOJSON,
      },
    },
    layers,
  };
}
