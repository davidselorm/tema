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
  /** Pure cinema mode hides dense pin clutter during uninterrupted aerial film flights */
  pureCinema?: boolean;
  show3DBuildings?: boolean;
  showCorridors?: boolean;
  showBoundaries?: boolean;
  showMeridian?: boolean;
  showLabels?: boolean;
}

/**
 * v6 Midnight Black · Deep Ocean · Atlantic Blue · Champagne Gold MapLibre GL Style:
 * - Real Esri / Maxar World Imagery aerial photography graded with deep maritime poise
 * - Deep Ocean (#102A3A) & Atlantic Blue (#176080) architectural vector mode
 * - Real OpenStreetMap 3D building extrusions transitioning from Deep Ocean slate to Champagne Gold (#C7A66A)
 * - Crisp Warm Ivory (#F4F1E9) & Champagne Gold (#C7A66A) geographic corridors & Prime Meridian 00°00′E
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
      id: 'bg-midnight',
      type: 'background',
      paint: {
        'background-color': '#080B10',
      },
    },
    // Real high-resolution aerial satellite photography of Tema, Ghana
    {
      id: 'esri-satellite-layer',
      type: 'raster',
      source: 'esri-satellite',
      paint: {
        'raster-opacity': isSatellite ? 1.0 : 0.0,
        'raster-saturation': -0.04,
        'raster-contrast': 0.14,
        'raster-brightness-max': 0.94,
        'raster-brightness-min': 0.02,
      },
    },
    // Deep Ocean architectural vector ocean & lagoon polygons
    {
      id: 'arch-water',
      type: 'fill',
      source: 'openmaptiles',
      'source-layer': 'water',
      layout: { visibility: isSatellite ? 'none' : 'visible' },
      paint: {
        'fill-color': '#102A3A',
      },
    },
    {
      id: 'arch-parks',
      type: 'fill',
      source: 'openmaptiles',
      'source-layer': 'park',
      layout: { visibility: isSatellite ? 'none' : 'visible' },
      paint: {
        'fill-color': '#0D1E27',
        'fill-opacity': 0.9,
      },
    },
    // Architectural road hierarchy (Deep Ocean + Atlantic Blue vector mode)
    {
      id: 'osm-roads-minor',
      type: 'line',
      source: 'openmaptiles',
      'source-layer': 'transportation',
      minzoom: 12.2,
      layout: { visibility: isSatellite ? 'none' : 'visible' },
      filter: ['in', ['get', 'class'], ['literal', ['minor', 'service', 'tertiary']]],
      paint: {
        'line-color': '#1C394A',
        'line-width': ['interpolate', ['linear'], ['zoom'], 12, 0.5, 16, 1.4],
        'line-opacity': 0.78,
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
        'line-color': '#176080',
        'line-width': ['interpolate', ['linear'], ['zoom'], 10.5, 1.1, 15, 2.8],
        'line-opacity': 0.9,
      },
    },
    // Real OpenStreetMap 3D building extrusions (Deep Ocean slate -> Atlantic Blue -> Champagne Gold)
    {
      id: 'osm-buildings-3d',
      type: 'fill-extrusion',
      source: 'openmaptiles',
      'source-layer': 'building',
      minzoom: 13.3,
      layout: {
        visibility: show3DBuildings ? 'visible' : 'none',
      },
      paint: {
        'fill-extrusion-color': [
          'interpolate',
          ['linear'],
          ['coalesce', ['get', 'render_height'], 8],
          0,
          isSatellite ? '#102A3A' : '#132635',
          14,
          isSatellite ? '#176080' : '#1E4C66',
          38,
          '#C7A66A',
        ],
        'fill-extrusion-height': [
          'interpolate',
          ['linear'],
          ['zoom'],
          13.3,
          0,
          14.2,
          ['coalesce', ['get', 'render_height'], 8],
        ],
        'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
        'fill-extrusion-opacity': isSatellite ? 0.38 : 0.9,
        'fill-extrusion-vertical-gradient': true,
      },
    },
    // Municipal Administrative Distinction Hairlines (TMA / TWMA / KKMA)
    {
      id: 'tema-municipal-boundaries',
      type: 'line',
      source: 'tema-boundaries',
      layout: {
        visibility: showBoundaries ? 'visible' : 'none',
      },
      paint: {
        'line-color': '#F4F1E9',
        'line-width': 1.15,
        'line-dasharray': [5, 4],
        'line-opacity': 0.55,
      },
    },
    // Major Tema Infrastructure Corridors (Champagne Gold Motorway, Warm Ivory Rail, Atlantic Blue Arteries)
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
          '#C7A66A',
          'rail',
          '#F4F1E9',
          '#176080',
        ],
        'line-width': ['interpolate', ['linear'], ['zoom'], 10.5, 1.4, 15, 2.8],
        'line-opacity': 0.82,
      },
    },
    // Greenwich Prime Meridian (0°00′00″E) Champagne Gold architectural hairline
    {
      id: 'prime-meridian-line',
      type: 'line',
      source: 'prime-meridian',
      layout: {
        visibility: showMeridian ? 'visible' : 'none',
      },
      paint: {
        'line-color': '#C7A66A',
        'line-width': 1.4,
        'line-dasharray': [6, 5],
        'line-opacity': pureCinema ? 0.52 : 0.88,
      },
    },
    // Minimalist Warm Ivory pins for all 26 Planned Communities
    {
      id: 'communities-dot',
      type: 'circle',
      source: 'tema-communities',
      layout: {
        visibility: showLabels ? 'visible' : 'none',
      },
      paint: {
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 11, 3.6, 15, 5.5],
        'circle-color': '#F4F1E9',
        'circle-stroke-width': 1.8,
        'circle-stroke-color': '#102A3A',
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
        'text-color': '#F4F1E9',
        'text-halo-color': '#080B10',
        'text-halo-width': 2.0,
      },
    },
    // Champagne Gold beacons for Associated Settlements & Strategic Landmarks
    {
      id: 'settlements-dot',
      type: 'circle',
      source: 'tema-settlements',
      layout: {
        visibility: showLabels ? 'visible' : 'none',
      },
      paint: {
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 11, 4.5, 15, 6.5],
        'circle-color': '#C7A66A',
        'circle-stroke-width': 1.8,
        'circle-stroke-color': '#080B10',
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
        'text-size': ['interpolate', ['linear'], ['zoom'], 11, 9.5, 14.5, 11],
        'text-offset': [0, 1.3],
        'text-anchor': 'top',
      },
      paint: {
        'text-color': '#C7A66A',
        'text-halo-color': '#080B10',
        'text-halo-width': 2.0,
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
