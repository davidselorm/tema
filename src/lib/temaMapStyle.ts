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
  /** Pure cinema mode hides noisy markers/lines for uninterrupted aerial film flights */
  pureCinema?: boolean;
  show3DBuildings?: boolean;
  showCorridors?: boolean;
  showBoundaries?: boolean;
  showMeridian?: boolean;
  showLabels?: boolean;
}

/**
 * Refined Quiet-Luxury Cinema MapLibre GL Style:
 * - Real Esri World Imagery aerial photography graded softly with warm obsidian contrast
 * - Subtle architectural limestone/graphite 3D OSM building extrusions (zero neon cyan!)
 * - Warm gold (#C8A26A) & warm ivory (#F4F0E8) minimal cartographic hairlines when enabled
 */
export function buildTemaMapStyle(opts: TemaStyleOptions): StyleSpecification {
  const {
    visualStyle,
    pureCinema = false,
    show3DBuildings = true,
    showCorridors = !pureCinema,
    showBoundaries = false,
    showMeridian = true,
    showLabels = !pureCinema,
  } = opts;

  const isSatellite = visualStyle === 'satellite';

  const layers: StyleSpecification['layers'] = [
    {
      id: 'bg-obsidian',
      type: 'background',
      paint: {
        'background-color': '#07080A',
      },
    },
    // Real high-resolution aerial satellite photography of Tema, Ghana
    {
      id: 'esri-satellite-layer',
      type: 'raster',
      source: 'esri-satellite',
      paint: {
        'raster-opacity': isSatellite ? 1.0 : 0.0,
        'raster-saturation': -0.06,
        'raster-contrast': 0.14,
        'raster-brightness-max': 0.94,
        'raster-brightness-min': 0.02,
      },
    },
    // Architectural monochrome dark earth + ocean water polygons
    {
      id: 'arch-water',
      type: 'fill',
      source: 'openmaptiles',
      'source-layer': 'water',
      layout: { visibility: isSatellite ? 'none' : 'visible' },
      paint: {
        'fill-color': '#0F1317',
      },
    },
    {
      id: 'arch-parks',
      type: 'fill',
      source: 'openmaptiles',
      'source-layer': 'park',
      layout: { visibility: isSatellite ? 'none' : 'visible' },
      paint: {
        'fill-color': '#141715',
        'fill-opacity': 0.85,
      },
    },
    // Architectural road hierarchy (only visible in architectural vector mode — satellite stays untouched & pure!)
    {
      id: 'osm-roads-minor',
      type: 'line',
      source: 'openmaptiles',
      'source-layer': 'transportation',
      minzoom: 12.2,
      layout: { visibility: isSatellite ? 'none' : 'visible' },
      filter: ['in', ['get', 'class'], ['literal', ['minor', 'service', 'tertiary']]],
      paint: {
        'line-color': '#2B2A28',
        'line-width': ['interpolate', ['linear'], ['zoom'], 12, 0.5, 16, 1.3],
        'line-opacity': 0.75,
      },
    },
    {
      id: 'osm-roads-major',
      type: 'line',
      source: 'openmaptiles',
      'source-layer': 'transportation',
      minzoom: 10.5,
      layout: { visibility: isSatellite ? 'none' : 'visible' },
      filter: ['in', ['get', 'class'], ['literal', ['motorway', 'trunk', 'primary', 'secondary']]],
      paint: {
        'line-color': '#6E665A',
        'line-width': ['interpolate', ['linear'], ['zoom'], 10.5, 0.9, 15, 2.4],
        'line-opacity': 0.85,
      },
    },
    // Subtle real OpenStreetMap 3D building extrusions in warm architectural stone/graphite
    {
      id: 'osm-buildings-3d',
      type: 'fill-extrusion',
      source: 'openmaptiles',
      'source-layer': 'building',
      minzoom: 13.4,
      layout: {
        visibility: show3DBuildings ? 'visible' : 'none',
      },
      paint: {
        'fill-extrusion-color': [
          'interpolate',
          ['linear'],
          ['coalesce', ['get', 'render_height'], 8],
          0,
          isSatellite ? '#1C1B19' : '#1E1D1B',
          15,
          isSatellite ? '#302D28' : '#35312B',
          40,
          '#C8A26A',
        ],
        'fill-extrusion-height': [
          'interpolate',
          ['linear'],
          ['zoom'],
          13.4,
          0,
          14.2,
          ['coalesce', ['get', 'render_height'], 8],
        ],
        'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
        'fill-extrusion-opacity': isSatellite ? 0.34 : 0.88,
        'fill-extrusion-vertical-gradient': true,
      },
    },
    // Municipal Administrative Distinction Hairlines
    {
      id: 'tema-municipal-boundaries',
      type: 'line',
      source: 'tema-boundaries',
      layout: {
        visibility: showBoundaries ? 'visible' : 'none',
      },
      paint: {
        'line-color': '#F4F0E8',
        'line-width': 1,
        'line-dasharray': [5, 5],
        'line-opacity': 0.42,
      },
    },
    // Major Tema Infrastructure Corridors (restrained ivory & warm gold hairlines)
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
          '#C8A26A',
          'rail',
          '#F4F0E8',
          '#B5ACA0',
        ],
        'line-width': ['interpolate', ['linear'], ['zoom'], 10.5, 1.2, 15, 2.2],
        'line-opacity': 0.72,
      },
    },
    // Whisper-thin Greenwich Prime Meridian (0°00′00″E) architectural hairline
    {
      id: 'prime-meridian-line',
      type: 'line',
      source: 'prime-meridian',
      layout: {
        visibility: showMeridian ? 'visible' : 'none',
      },
      paint: {
        'line-color': '#C8A26A',
        'line-width': 1.1,
        'line-dasharray': [6, 6],
        'line-opacity': pureCinema ? 0.42 : 0.78,
      },
    },
    // Subtle minimalist pins for all 26 Planned Communities
    {
      id: 'communities-dot',
      type: 'circle',
      source: 'tema-communities',
      layout: {
        visibility: showLabels ? 'visible' : 'none',
      },
      paint: {
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 11, 3.2, 15, 5],
        'circle-color': '#F4F0E8',
        'circle-stroke-width': 1.5,
        'circle-stroke-color': '#0A0A0B',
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
        'text-size': ['interpolate', ['linear'], ['zoom'], 11, 9.5, 14.5, 11.5],
        'text-offset': [0, -1.25],
        'text-anchor': 'bottom',
        'text-allow-overlap': false,
      },
      paint: {
        'text-color': '#F4F0E8',
        'text-halo-color': '#0A0A0B',
        'text-halo-width': 1.8,
      },
    },
    // Subtle Warm Gold markers for Associated Settlements & Landmarks
    {
      id: 'settlements-dot',
      type: 'circle',
      source: 'tema-settlements',
      layout: {
        visibility: showLabels ? 'visible' : 'none',
      },
      paint: {
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 11, 4.2, 15, 6],
        'circle-color': '#C8A26A',
        'circle-stroke-width': 1.6,
        'circle-stroke-color': '#0A0A0B',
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
        'text-size': ['interpolate', ['linear'], ['zoom'], 11, 9, 14.5, 11],
        'text-offset': [0, 1.25],
        'text-anchor': 'top',
      },
      paint: {
        'text-color': '#C8A26A',
        'text-halo-color': '#0A0A0B',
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
