/**
 * Shared 3D scene, camera choreography, and device graphics contracts.
 */

export type AnimationIntensityLevel = 'level-1' | 'level-2' | 'level-3';

export type ViewportTier = 'mobile' | 'tablet' | 'desktop';

export type GraphicsQualityTier = 'fallback-2d' | 'low' | 'medium' | 'high';

export interface Vector3Tuple {
  x: number;
  y: number;
  z: number;
}

export interface CameraPose {
  position: Vector3Tuple;
  target: Vector3Tuple;
  fov?: number;
}

export interface MapCameraPose {
  longitude: number;
  latitude: number;
  zoom: number;
  pitch: number;
  bearing: number;
}

export interface DeviceCapabilities {
  hasWebGL: boolean;
  hasWebGL2: boolean;
  prefersReducedMotion: boolean;
  viewportTier: ViewportTier;
  qualityTier: GraphicsQualityTier;
  maxDevicePixelRatio: number;
}
