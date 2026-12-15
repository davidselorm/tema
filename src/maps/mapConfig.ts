import type { StyleSpecification } from 'maplibre-gl';
import type { MapCameraPose } from '@/types';

export interface MapViewportConfig {
  style: string | StyleSpecification;
  initialPose: MapCameraPose;
  interactive?: boolean;
  maxPitch?: number;
}

export const DEFAULT_MAP_MAX_PITCH = 70;

/**
 * OpenFreeMap dark vector style (free, keyless; data © OpenStreetMap contributors, OpenMapTiles).
 * Chosen to match the midnight-navy visual direction.
 */
export const TEMA_MAP_STYLE_URL = 'https://tiles.openfreemap.org/styles/dark';

/**
 * Initial framing over Greater Tema. The camera is derived from the span of the
 * OpenStreetMap community label points (≈5.62–5.72°N, 0.08°W–0.02°E).
 * Must remain a stable module-level constant: MapViewport re-creates the map when this identity changes.
 */
export const TEMA_MAP_CONFIG: MapViewportConfig = {
  style: TEMA_MAP_STYLE_URL,
  initialPose: {
    longitude: -0.03,
    latitude: 5.665,
    zoom: 11.3,
    pitch: 0,
    bearing: 0,
  },
  maxPitch: 60,
};
