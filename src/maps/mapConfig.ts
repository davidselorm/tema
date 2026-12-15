import type { StyleSpecification } from 'maplibre-gl';
import type { MapCameraPose } from '@/types';

export interface MapViewportConfig {
  style: string | StyleSpecification;
  initialPose: MapCameraPose;
  interactive?: boolean;
  maxPitch?: number;
}

/**
 * Stage 1 map contract — concrete Tema basemap tiles, verified coordinates,
 * and GeoJSON layers will be supplied in the verified Geography stage.
 */
export const DEFAULT_MAP_MAX_PITCH = 70;
