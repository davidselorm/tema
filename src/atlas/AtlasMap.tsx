import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { WebGLFallback } from '@/components/common/WebGLFallback';
import { useDeviceStore } from '@/state/useDeviceStore';
import type { PoiCategory } from '@/data/geography/pois.registry';
import {
  BASEMAP_OPTIONS,
  INITIAL_CAMERA,
  buildCommunitiesGeoJson,
  buildLandmarksGeoJson,
  buildMeasureGeoJson,
  buildMeridianLineGeoJson,
  buildPoisGeoJson,
  buildRadiusCircleGeoJson,
  buildRouteGeoJson,
  buildSelectionGeoJson,
  buildTownsGeoJson,
  formatMeridianOffset,
  type ActiveRoute,
  type AtlasLayers,
  type AtlasSelection,
  type BasemapId,
  type CameraTelemetry,
  type MeasurePoint,
} from './atlasConfig';

export interface AtlasMapHandle {
  flyTo: (longitude: number, latitude: number, zoom?: number, pitch?: number) => void;
  fitCoordinates: (coordinates: ReadonlyArray<[number, number]>) => void;
  resetOverview: () => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resetNorth: () => void;
  setPitch: (pitch: number) => void;
}

interface AtlasMapProps {
  basemap: BasemapId;
  layers: AtlasLayers;
  poiCategoryFilter: PoiCategory | 'all';
  selection: AtlasSelection;
  radiusKm: number | null;
  activeRoute: ActiveRoute | null;
  is3D: boolean;
  measureMode: boolean;
  measurePoints: readonly MeasurePoint[];
  onAddMeasurePoint: (pt: MeasurePoint) => void;
  onSelectTown: (townId: string) => void;
  onSelectCommunity: (communityNumber: number) => void;
  onSelectLandmark: (landmarkId: string) => void;
  onSelectPoi: (poiId: string) => void;
  onTelemetryChange: (telemetry: CameraTelemetry) => void;
}

const SRC_MERIDIAN = 'tema-meridian';
const SRC_TOWNS = 'tema-towns';
const SRC_COMMUNITIES = 'tema-communities';
const SRC_LANDMARKS = 'tema-landmarks';
const SRC_POIS = 'tema-pois';
const SRC_SELECTION = 'tema-selection';
const SRC_RADIUS = 'tema-radius';
const SRC_ROUTE = 'tema-route';
const SRC_MEASURE = 'tema-measure';
const LAYER_3D_BUILDINGS = 'tema-3d-buildings';

function buildTooltipNode(title: string, badge: string, meridianText: string): HTMLDivElement {
  const wrap = document.createElement('div');
  wrap.style.fontFamily = 'var(--font-body)';
  wrap.style.maxWidth = '210px';

  const badgeEl = document.createElement('div');
  badgeEl.textContent = badge;
  badgeEl.style.fontFamily = 'var(--font-mono)';
  badgeEl.style.fontSize = '9px';
  badgeEl.style.letterSpacing = '0.14em';
  badgeEl.style.textTransform = 'uppercase';
  badgeEl.style.color = '#D4A359';
  wrap.appendChild(badgeEl);

  const titleEl = document.createElement('div');
  titleEl.textContent = title;
  titleEl.style.fontSize = '12px';
  titleEl.style.fontWeight = '600';
  titleEl.style.marginTop = '2px';
  titleEl.style.lineHeight = '1.25';
  wrap.appendChild(titleEl);

  const metaEl = document.createElement('div');
  metaEl.textContent = meridianText;
  metaEl.style.fontFamily = 'var(--font-mono)';
  metaEl.style.fontSize = '9px';
  metaEl.style.opacity = '0.68';
  metaEl.style.marginTop = '3px';
  wrap.appendChild(metaEl);

  return wrap;
}

function mount3DBuildings(map: maplibregl.Map, isLightBasemap: boolean, visible: boolean) {
  if (map.getLayer(LAYER_3D_BUILDINGS)) {
    map.setLayoutProperty(LAYER_3D_BUILDINGS, 'visibility', visible ? 'visible' : 'none');
    return;
  }
  const style = map.getStyle();
  if (!style?.sources || !style.sources['openmaptiles']) return;

  const labelLayerId = style.layers?.find(
    (layer) =>
      layer.type === 'symbol' &&
      (layer.layout as Record<string, unknown> | undefined)?.['text-field'],
  )?.id;

  try {
    map.addLayer(
      {
        id: LAYER_3D_BUILDINGS,
        source: 'openmaptiles',
        'source-layer': 'building',
        type: 'fill-extrusion',
        minzoom: 13.5,
        layout: {
          visibility: visible ? 'visible' : 'none',
        },
        paint: {
          'fill-extrusion-color': isLightBasemap ? '#D8CFC2' : '#26231F',
          'fill-extrusion-height': [
            'interpolate',
            ['linear'],
            ['zoom'],
            13.5,
            0,
            14.2,
            ['coalesce', ['get', 'render_height'], 12],
          ],
          'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
          'fill-extrusion-opacity': isLightBasemap ? 0.68 : 0.72,
        },
      },
      labelLayerId,
    );
  } catch {
    // Gracefully skip if basemap style doesn't expose building layer
  }
}

function getRadiusData(selection: AtlasSelection, radiusKm: number | null) {
  const c = selection?.item.coordinates;
  if (!c || !radiusKm) return buildRadiusCircleGeoJson(0, 0, null);
  return buildRadiusCircleGeoJson(c.latitude, c.longitude, radiusKm);
}

function mountTemaLayers(
  map: maplibregl.Map,
  isLightBasemap: boolean,
  layers: AtlasLayers,
  poiCategoryFilter: PoiCategory | 'all',
  selection: AtlasSelection,
  radiusKm: number | null,
  activeRoute: ActiveRoute | null,
  measurePoints: readonly MeasurePoint[],
  is3D: boolean,
) {
  // 0. 3D Building Extrusions
  mount3DBuildings(map, isLightBasemap, is3D);

  // 1. Proximity Radius Ring (under pins)
  if (!map.getSource(SRC_RADIUS)) {
    map.addSource(SRC_RADIUS, {
      type: 'geojson',
      data: getRadiusData(selection, radiusKm),
    });
  }
  if (!map.getLayer('radius-fill')) {
    map.addLayer({
      id: 'radius-fill',
      type: 'fill',
      source: SRC_RADIUS,
      paint: {
        'fill-color': isLightBasemap ? '#C85A32' : '#D4A359',
        'fill-opacity': 0.1,
      },
    });
  }
  if (!map.getLayer('radius-outline')) {
    map.addLayer({
      id: 'radius-outline',
      type: 'line',
      source: SRC_RADIUS,
      paint: {
        'line-color': isLightBasemap ? '#C85A32' : '#D4A359',
        'line-width': 1.75,
        'line-dasharray': [4, 3],
        'line-opacity': 0.8,
      },
    });
  }

  // 2. Prime Meridian 0° Line
  if (!map.getSource(SRC_MERIDIAN)) {
    map.addSource(SRC_MERIDIAN, {
      type: 'geojson',
      data: buildMeridianLineGeoJson(),
    });
  }
  if (!map.getLayer('meridian-line')) {
    map.addLayer({
      id: 'meridian-line',
      type: 'line',
      source: SRC_MERIDIAN,
      layout: { visibility: layers.meridian ? 'visible' : 'none' },
      paint: {
        'line-color': isLightBasemap ? '#C85A32' : '#D4A359',
        'line-width': 1.5,
        'line-dasharray': [5, 5],
        'line-opacity': 0.72,
      },
    });
  }
  if (!map.getLayer('meridian-label')) {
    map.addLayer({
      id: 'meridian-label',
      type: 'symbol',
      source: SRC_MERIDIAN,
      layout: {
        visibility: layers.meridian ? 'visible' : 'none',
        'symbol-placement': 'line',
        'symbol-spacing': 320,
        'text-field': ['get', 'label'],
        'text-font': ['Noto Sans Bold'],
        'text-size': 10,
        'text-letter-spacing': 0.16,
      },
      paint: {
        'text-color': isLightBasemap ? '#C85A32' : '#D4A359',
        'text-halo-color': isLightBasemap ? '#F4EFE6' : '#0D0C0A',
        'text-halo-width': 2,
      },
    });
  }

  // 3. Live OSRM Road Route Layer
  if (!map.getSource(SRC_ROUTE)) {
    map.addSource(SRC_ROUTE, {
      type: 'geojson',
      data: buildRouteGeoJson(activeRoute),
    });
  }
  if (!map.getLayer('route-casing')) {
    map.addLayer({
      id: 'route-casing',
      type: 'line',
      source: SRC_ROUTE,
      filter: ['==', ['get', 'kind'], 'route-line'],
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: {
        'line-color': isLightBasemap ? '#FFFFFF' : '#0D0C0A',
        'line-width': 7.5,
        'line-opacity': 0.85,
      },
    });
  }
  if (!map.getLayer('route-line')) {
    map.addLayer({
      id: 'route-line',
      type: 'line',
      source: SRC_ROUTE,
      filter: ['==', ['get', 'kind'], 'route-line'],
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: {
        'line-color': '#2563EB',
        'line-width': 4.2,
      },
    });
  }
  if (!map.getLayer('route-endpoints')) {
    map.addLayer({
      id: 'route-endpoints',
      type: 'circle',
      source: SRC_ROUTE,
      filter: ['!=', ['get', 'kind'], 'route-line'],
      paint: {
        'circle-radius': 6.5,
        'circle-color': ['match', ['get', 'kind'], 'route-start', '#16A34A', '#2563EB'],
        'circle-stroke-width': 2.5,
        'circle-stroke-color': '#FFFFFF',
      },
    });
  }

  // 4. Active Selection Ring
  if (!map.getSource(SRC_SELECTION)) {
    map.addSource(SRC_SELECTION, {
      type: 'geojson',
      data: buildSelectionGeoJson(selection),
    });
  }
  if (!map.getLayer('selection-ring-outer')) {
    map.addLayer({
      id: 'selection-ring-outer',
      type: 'circle',
      source: SRC_SELECTION,
      paint: {
        'circle-radius': 24,
        'circle-color': isLightBasemap ? '#C85A32' : '#D4A359',
        'circle-opacity': 0.22,
        'circle-stroke-width': 1.5,
        'circle-stroke-color': isLightBasemap ? '#C85A32' : '#D4A359',
        'circle-stroke-opacity': 0.8,
      },
    });
  }

  // 5. Clustered Tema POIs (219 color-coded landmarks across 8 categories)
  if (!map.getSource(SRC_POIS)) {
    map.addSource(SRC_POIS, {
      type: 'geojson',
      data: buildPoisGeoJson(poiCategoryFilter),
      cluster: true,
      clusterMaxZoom: 13,
      clusterRadius: 42,
    });
  }
  const poiVis = layers.pois ? 'visible' : 'none';
  if (!map.getLayer('poi-clusters')) {
    map.addLayer({
      id: 'poi-clusters',
      type: 'circle',
      source: SRC_POIS,
      filter: ['has', 'point_count'],
      layout: { visibility: poiVis },
      paint: {
        'circle-color': [
          'step',
          ['get', 'point_count'],
          isLightBasemap ? '#1E293B' : '#D4A359',
          10,
          '#C85A32',
          25,
          '#9E3E1D',
        ],
        'circle-radius': ['step', ['get', 'point_count'], 14, 10, 18, 25, 22],
        'circle-opacity': 0.88,
        'circle-stroke-width': 2,
        'circle-stroke-color': isLightBasemap ? '#F4EFE6' : '#0D0C0A',
      },
    });
  }
  if (!map.getLayer('poi-cluster-count')) {
    map.addLayer({
      id: 'poi-cluster-count',
      type: 'symbol',
      source: SRC_POIS,
      filter: ['has', 'point_count'],
      layout: {
        visibility: poiVis,
        'text-field': '{point_count_abbreviated}',
        'text-font': ['Noto Sans Bold'],
        'text-size': 11,
      },
      paint: {
        'text-color': isLightBasemap ? '#F4EFE6' : '#0D0C0A',
      },
    });
  }
  if (!map.getLayer('poi-dot')) {
    map.addLayer({
      id: 'poi-dot',
      type: 'circle',
      source: SRC_POIS,
      filter: ['!', ['has', 'point_count']],
      layout: { visibility: poiVis },
      paint: {
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 10.5, 4.2, 13.5, 6.2, 16, 8],
        'circle-color': ['get', 'color'],
        'circle-opacity': 0.94,
        'circle-stroke-width': 1.35,
        'circle-stroke-color': isLightBasemap ? '#F4EFE6' : '#0D0C0A',
      },
    });
  }
  if (!map.getLayer('poi-label')) {
    map.addLayer({
      id: 'poi-label',
      type: 'symbol',
      source: SRC_POIS,
      filter: ['!', ['has', 'point_count']],
      minzoom: 13.2,
      layout: {
        visibility: poiVis,
        'text-field': ['get', 'name'],
        'text-font': ['Noto Sans Bold'],
        'text-size': 10.5,
        'text-offset': [0, 1.35],
        'text-max-width': 13,
      },
      paint: {
        'text-color': isLightBasemap ? '#141210' : '#F4EFE6',
        'text-halo-color': isLightBasemap ? '#F4EFE6' : '#0D0C0A',
        'text-halo-width': 1.6,
      },
    });
  }

  // 6. Greater Tema Towns & Enclaves (26 towns)
  if (!map.getSource(SRC_TOWNS)) {
    map.addSource(SRC_TOWNS, {
      type: 'geojson',
      data: buildTownsGeoJson(),
    });
  }
  const townsVis = layers.towns ? 'visible' : 'none';
  if (!map.getLayer('town-halo')) {
    map.addLayer({
      id: 'town-halo',
      type: 'circle',
      source: SRC_TOWNS,
      layout: { visibility: townsVis },
      paint: {
        'circle-radius': 15,
        'circle-color': isLightBasemap ? '#0F766E' : '#2DD4BF',
        'circle-opacity': isLightBasemap ? 0.16 : 0.18,
      },
    });
  }
  if (!map.getLayer('town-dot')) {
    map.addLayer({
      id: 'town-dot',
      type: 'circle',
      source: SRC_TOWNS,
      layout: { visibility: townsVis },
      paint: {
        'circle-radius': 6,
        'circle-color': isLightBasemap ? '#0F766E' : '#2DD4BF',
        'circle-stroke-width': 1.75,
        'circle-stroke-color': isLightBasemap ? '#F4EFE6' : '#0D0C0A',
      },
    });
  }
  if (!map.getLayer('town-label')) {
    map.addLayer({
      id: 'town-label',
      type: 'symbol',
      source: SRC_TOWNS,
      layout: {
        visibility: townsVis,
        'text-field': ['get', 'name'],
        'text-font': ['Noto Sans Bold'],
        'text-size': 11,
        'text-offset': [0, 1.45],
        'text-max-width': 12,
      },
      paint: {
        'text-color': isLightBasemap ? '#0F766E' : '#5EEAD4',
        'text-halo-color': isLightBasemap ? '#F4EFE6' : '#0D0C0A',
        'text-halo-width': 1.9,
      },
    });
  }

  // 7. Communities Layer (26 planned districts)
  if (!map.getSource(SRC_COMMUNITIES)) {
    map.addSource(SRC_COMMUNITIES, {
      type: 'geojson',
      data: buildCommunitiesGeoJson(),
    });
  }
  const distVis = layers.districts ? 'visible' : 'none';
  if (!map.getLayer('community-halo')) {
    map.addLayer({
      id: 'community-halo',
      type: 'circle',
      source: SRC_COMMUNITIES,
      layout: { visibility: distVis },
      paint: {
        'circle-radius': 13,
        'circle-color': isLightBasemap ? '#141210' : '#F4EFE6',
        'circle-opacity': isLightBasemap ? 0.1 : 0.13,
      },
    });
  }
  if (!map.getLayer('community-dot')) {
    map.addLayer({
      id: 'community-dot',
      type: 'circle',
      source: SRC_COMMUNITIES,
      layout: { visibility: distVis },
      paint: {
        'circle-radius': 5.5,
        'circle-color': isLightBasemap ? '#141210' : '#F4EFE6',
        'circle-stroke-width': 1.75,
        'circle-stroke-color': isLightBasemap ? '#F4EFE6' : '#0D0C0A',
      },
    });
  }
  if (!map.getLayer('community-label')) {
    map.addLayer({
      id: 'community-label',
      type: 'symbol',
      source: SRC_COMMUNITIES,
      layout: {
        visibility: distVis,
        'text-field': ['concat', 'C', ['to-string', ['get', 'number']]],
        'text-font': ['Noto Sans Bold'],
        'text-size': 11,
        'text-offset': [0, -1.45],
        'text-allow-overlap': true,
      },
      paint: {
        'text-color': isLightBasemap ? '#141210' : '#F4EFE6',
        'text-halo-color': isLightBasemap ? '#F4EFE6' : '#0D0C0A',
        'text-halo-width': 1.8,
      },
    });
  }

  // 8. Flagship Landmarks Layer
  if (!map.getSource(SRC_LANDMARKS)) {
    map.addSource(SRC_LANDMARKS, {
      type: 'geojson',
      data: buildLandmarksGeoJson(),
    });
  }
  const landVis = layers.landmarks ? 'visible' : 'none';
  if (!map.getLayer('landmark-halo')) {
    map.addLayer({
      id: 'landmark-halo',
      type: 'circle',
      source: SRC_LANDMARKS,
      layout: { visibility: landVis },
      paint: {
        'circle-radius': 19,
        'circle-color': isLightBasemap ? '#C85A32' : '#D4A359',
        'circle-opacity': 0.24,
      },
    });
  }
  if (!map.getLayer('landmark-dot')) {
    map.addLayer({
      id: 'landmark-dot',
      type: 'circle',
      source: SRC_LANDMARKS,
      layout: { visibility: landVis },
      paint: {
        'circle-radius': 7.5,
        'circle-color': isLightBasemap ? '#C85A32' : '#D4A359',
        'circle-stroke-width': 2,
        'circle-stroke-color': isLightBasemap ? '#F4EFE6' : '#0D0C0A',
      },
    });
  }
  if (!map.getLayer('landmark-label')) {
    map.addLayer({
      id: 'landmark-label',
      type: 'symbol',
      source: SRC_LANDMARKS,
      layout: {
        visibility: landVis,
        'text-field': ['get', 'name'],
        'text-font': ['Noto Sans Bold'],
        'text-size': 11,
        'text-offset': [0, 1.55],
        'text-max-width': 14,
      },
      paint: {
        'text-color': isLightBasemap ? '#9E3E1D' : '#F0D7A7',
        'text-halo-color': isLightBasemap ? '#F4EFE6' : '#0D0C0A',
        'text-halo-width': 1.8,
      },
    });
  }

  // 9. Interactive Distance Measurement Layer
  if (!map.getSource(SRC_MEASURE)) {
    map.addSource(SRC_MEASURE, {
      type: 'geojson',
      data: buildMeasureGeoJson(measurePoints),
    });
  }
  if (!map.getLayer('measure-line')) {
    map.addLayer({
      id: 'measure-line',
      type: 'line',
      source: SRC_MEASURE,
      filter: ['==', ['get', 'kind'], 'line'],
      paint: {
        'line-color': '#E11D48',
        'line-width': 2.5,
        'line-dasharray': [3, 2],
      },
    });
  }
  if (!map.getLayer('measure-points')) {
    map.addLayer({
      id: 'measure-points',
      type: 'circle',
      source: SRC_MEASURE,
      filter: ['==', ['get', 'kind'], 'point'],
      paint: {
        'circle-radius': 5.5,
        'circle-color': '#F4EFE6',
        'circle-stroke-width': 2.5,
        'circle-stroke-color': '#E11D48',
      },
    });
  }
}

export const AtlasMap = forwardRef<AtlasMapHandle, AtlasMapProps>(function AtlasMap(
  {
    basemap,
    layers,
    poiCategoryFilter,
    selection,
    radiusKm,
    activeRoute,
    is3D,
    measureMode,
    measurePoints,
    onAddMeasurePoint,
    onSelectTown,
    onSelectCommunity,
    onSelectLandmark,
    onSelectPoi,
    onTelemetryChange,
  },
  ref,
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const popupRef = useRef<maplibregl.Popup | null>(null);
  const capabilities = useDeviceStore((state) => state.capabilities);
  const [initFailed, setInitFailed] = useState(false);

  const layersRef = useRef(layers);
  const poiCategoryRef = useRef(poiCategoryFilter);
  const selectionRef = useRef(selection);
  const radiusRef = useRef(radiusKm);
  const routeRef = useRef(activeRoute);
  const basemapRef = useRef(basemap);
  const is3DRef = useRef(is3D);
  const measureModeRef = useRef(measureMode);
  const measurePointsRef = useRef(measurePoints);
  const addMeasurePointRef = useRef(onAddMeasurePoint);
  const selectTownRef = useRef(onSelectTown);
  const selectCommunityRef = useRef(onSelectCommunity);
  const selectLandmarkRef = useRef(onSelectLandmark);
  const selectPoiRef = useRef(onSelectPoi);
  const telemetryRef = useRef(onTelemetryChange);

  layersRef.current = layers;
  poiCategoryRef.current = poiCategoryFilter;
  selectionRef.current = selection;
  radiusRef.current = radiusKm;
  routeRef.current = activeRoute;
  is3DRef.current = is3D;
  measureModeRef.current = measureMode;
  measurePointsRef.current = measurePoints;
  addMeasurePointRef.current = onAddMeasurePoint;
  selectTownRef.current = onSelectTown;
  selectCommunityRef.current = onSelectCommunity;
  selectLandmarkRef.current = onSelectLandmark;
  selectPoiRef.current = onSelectPoi;
  telemetryRef.current = onTelemetryChange;

  useImperativeHandle(ref, () => ({
    flyTo(longitude, latitude, zoom = 14.5, pitch = 48) {
      mapRef.current?.flyTo({
        center: [longitude, latitude],
        zoom,
        pitch,
        speed: 0.95,
        curve: 1.35,
      });
    },
    fitCoordinates(coordinates) {
      const map = mapRef.current;
      if (!map || coordinates.length < 2) return;
      const bounds = new maplibregl.LngLatBounds(coordinates[0], coordinates[0]);
      for (const coord of coordinates) bounds.extend(coord);
      map.fitBounds(bounds, { padding: { top: 90, bottom: 90, left: 410, right: 410 }, duration: 900 });
    },
    resetOverview() {
      mapRef.current?.flyTo({
        center: [INITIAL_CAMERA.longitude, INITIAL_CAMERA.latitude],
        zoom: INITIAL_CAMERA.zoom,
        pitch: INITIAL_CAMERA.pitch,
        bearing: INITIAL_CAMERA.bearing,
        speed: 1.0,
      });
    },
    zoomIn() {
      mapRef.current?.zoomIn({ duration: 280 });
    },
    zoomOut() {
      mapRef.current?.zoomOut({ duration: 280 });
    },
    resetNorth() {
      mapRef.current?.easeTo({ bearing: 0, duration: 400 });
    },
    setPitch(pitch) {
      mapRef.current?.easeTo({ pitch, duration: 500 });
    },
  }));

  // Initialize MapLibre once
  useEffect(() => {
    if (!capabilities.hasWebGL || !containerRef.current) return;

    const initialStyle =
      BASEMAP_OPTIONS.find((opt) => opt.id === basemapRef.current) ?? BASEMAP_OPTIONS[0];

    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container: containerRef.current,
        style: initialStyle.styleUrl,
        center: [INITIAL_CAMERA.longitude, INITIAL_CAMERA.latitude],
        zoom: INITIAL_CAMERA.zoom,
        pitch: INITIAL_CAMERA.pitch,
        bearing: INITIAL_CAMERA.bearing,
        maxPitch: 65,
        attributionControl: false,
      });
    } catch {
      setInitFailed(true);
      return;
    }

    mapRef.current = map;
    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-left');
    map.addControl(new maplibregl.ScaleControl({ maxWidth: 110, unit: 'metric' }), 'bottom-left');

    const hoverPopup = new maplibregl.Popup({
      closeButton: false,
      closeOnClick: false,
      offset: 14,
      className: 'atlas-hover-popup',
    });
    popupRef.current = hoverPopup;

    const attachLayers = () => {
      const currentBasemap =
        BASEMAP_OPTIONS.find((opt) => opt.id === basemapRef.current) ?? BASEMAP_OPTIONS[0];
      mountTemaLayers(
        map,
        currentBasemap.theme === 'light',
        layersRef.current,
        poiCategoryRef.current,
        selectionRef.current,
        radiusRef.current,
        routeRef.current,
        measurePointsRef.current,
        is3DRef.current,
      );
    };

    map.on('style.load', attachLayers);

    // Click to add distance waypoint when measure mode is active
    map.on('click', (event) => {
      if (!measureModeRef.current) return;
      addMeasurePointRef.current({
        latitude: event.lngLat.lat,
        longitude: event.lngLat.lng,
      });
    });

    // Click on POI cluster -> zoom smoothly into cluster
    map.on('click', 'poi-clusters', async (event) => {
      if (measureModeRef.current) return;
      const feat = event.features?.[0];
      const clusterId = Number(feat?.properties?.cluster_id);
      const source = map.getSource(SRC_POIS) as maplibregl.GeoJSONSource | undefined;
      if (!feat || feat.geometry.type !== 'Point' || !source || Number.isNaN(clusterId)) return;
      try {
        const zoom = await source.getClusterExpansionZoom(clusterId);
        map.easeTo({
          center: feat.geometry.coordinates as [number, number],
          zoom: Math.min(zoom + 0.5, 16),
          duration: 500,
        });
      } catch {
        // Ignore if cluster already expanded
      }
    });

    map.on('click', 'landmark-dot', (event) => {
      if (measureModeRef.current) return;
      const id = String(event.features?.[0]?.properties?.id ?? '');
      if (id) selectLandmarkRef.current(id);
    });
    map.on('click', 'town-dot', (event) => {
      if (measureModeRef.current) return;
      const id = String(event.features?.[0]?.properties?.id ?? '');
      if (id) selectTownRef.current(id);
    });
    map.on('click', 'community-dot', (event) => {
      if (measureModeRef.current) return;
      const num = Number(event.features?.[0]?.properties?.number);
      if (num) selectCommunityRef.current(num);
    });
    map.on('click', 'poi-dot', (event) => {
      if (measureModeRef.current) return;
      const id = String(event.features?.[0]?.properties?.id ?? '');
      if (id) selectPoiRef.current(id);
    });

    map.on('mouseenter', 'poi-clusters', () => {
      if (!measureModeRef.current) map.getCanvas().style.cursor = 'pointer';
    });
    map.on('mouseleave', 'poi-clusters', () => {
      map.getCanvas().style.cursor = measureModeRef.current ? 'crosshair' : '';
    });

    const bindHover = (
      layerId: string,
      extract: (props: Record<string, unknown>) => { title: string; badge: string },
    ) => {
      map.on('mouseenter', layerId, (event) => {
        if (measureModeRef.current) return;
        map.getCanvas().style.cursor = 'pointer';
        const feat = event.features?.[0];
        if (!feat || feat.geometry.type !== 'Point') return;
        const [lng, lat] = feat.geometry.coordinates;
        const { title, badge } = extract((feat.properties ?? {}) as Record<string, unknown>);
        const node = buildTooltipNode(title, badge, formatMeridianOffset(lat, lng));
        hoverPopup.setLngLat([lng, lat]).setDOMContent(node).addTo(map);
      });
      map.on('mouseleave', layerId, () => {
        map.getCanvas().style.cursor = measureModeRef.current ? 'crosshair' : '';
        hoverPopup.remove();
      });
    };

    bindHover('landmark-dot', (p) => ({
      title: String(p.name ?? ''),
      badge: 'Flagship Landmark',
    }));
    bindHover('town-dot', (p) => ({
      title: String(p.name ?? ''),
      badge: `Town · ${String(p.municipality ?? 'Greater Tema')}`,
    }));
    bindHover('community-dot', (p) => ({
      title: String(p.name ?? ''),
      badge: `Planned District ${String(p.number ?? '')}`,
    }));
    bindHover('poi-dot', (p) => ({
      title: String(p.name ?? ''),
      badge: `${String(p.categoryLabel ?? 'Place')} · ${String(p.area ?? 'Tema')}`,
    }));

    const emitCamera = () => {
      const c = map.getCenter();
      telemetryRef.current({
        latitude: c.lat,
        longitude: c.lng,
        zoom: map.getZoom(),
        bearing: map.getBearing(),
        pitch: map.getPitch(),
      });
    };

    map.on('move', emitCamera);
    map.on('mousemove', (e) => {
      telemetryRef.current({
        latitude: e.lngLat.lat,
        longitude: e.lngLat.lng,
        zoom: map.getZoom(),
        bearing: map.getBearing(),
        pitch: map.getPitch(),
      });
    });

    return () => {
      hoverPopup.remove();
      map.remove();
      mapRef.current = null;
    };
  }, [capabilities.hasWebGL]);

  // Switch basemap dynamically without unmounting map
  useEffect(() => {
    if (basemapRef.current === basemap) return;
    basemapRef.current = basemap;
    const map = mapRef.current;
    const opt = BASEMAP_OPTIONS.find((item) => item.id === basemap);
    if (map && opt) {
      map.setStyle(opt.styleUrl);
    }
  }, [basemap]);

  // Sync cursor & popup when entering/exiting measure mode
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.getCanvas().style.cursor = measureMode ? 'crosshair' : '';
    if (measureMode) popupRef.current?.remove();
  }, [measureMode]);

  // Sync 3D building extrusions
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;
    const currentBasemap =
      BASEMAP_OPTIONS.find((opt) => opt.id === basemapRef.current) ?? BASEMAP_OPTIONS[0];
    mount3DBuildings(map, currentBasemap.theme === 'light', is3D);
  }, [is3D]);

  // Sync layer visibility toggles
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;

    const setVis = (ids: string[], visible: boolean) => {
      const val = visible ? 'visible' : 'none';
      for (const id of ids) {
        if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', val);
      }
    };

    setVis(['town-halo', 'town-dot', 'town-label'], layers.towns);
    setVis(['community-halo', 'community-dot', 'community-label'], layers.districts);
    setVis(['landmark-halo', 'landmark-dot', 'landmark-label'], layers.landmarks);
    setVis(['poi-clusters', 'poi-cluster-count', 'poi-dot', 'poi-label'], layers.pois);
    setVis(['meridian-line', 'meridian-label'], layers.meridian);
  }, [layers]);

  // Sync POI category filter dynamically
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;
    const source = map.getSource(SRC_POIS) as maplibregl.GeoJSONSource | undefined;
    source?.setData(buildPoisGeoJson(poiCategoryFilter));
  }, [poiCategoryFilter]);

  // Sync selection ring & proximity radius circle
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;
    const selSrc = map.getSource(SRC_SELECTION) as maplibregl.GeoJSONSource | undefined;
    selSrc?.setData(buildSelectionGeoJson(selection));
    const radSrc = map.getSource(SRC_RADIUS) as maplibregl.GeoJSONSource | undefined;
    radSrc?.setData(getRadiusData(selection, radiusKm));
  }, [selection, radiusKm]);

  // Sync OSRM route geometry
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;
    const routeSrc = map.getSource(SRC_ROUTE) as maplibregl.GeoJSONSource | undefined;
    routeSrc?.setData(buildRouteGeoJson(activeRoute));
  }, [activeRoute]);

  // Sync distance measurement vector geometry
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;
    const source = map.getSource(SRC_MEASURE) as maplibregl.GeoJSONSource | undefined;
    source?.setData(buildMeasureGeoJson(measurePoints));
  }, [measurePoints]);

  if (!capabilities.hasWebGL || initFailed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#0D0C0A] p-6">
        <WebGLFallback />
      </div>
    );
  }

  return <div ref={containerRef} className="h-full w-full" aria-label="Interactive Tema Atlas" />;
});
