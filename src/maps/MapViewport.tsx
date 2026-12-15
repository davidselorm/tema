import { useEffect, useRef, useState, type ReactNode } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { WebGLFallback } from '@/components/common/WebGLFallback';
import { useDeviceStore } from '@/state/useDeviceStore';
import { DEFAULT_MAP_MAX_PITCH, type MapViewportConfig } from './mapConfig';

export interface MapViewportProps {
  config: MapViewportConfig;
  onMapReady?: (map: maplibregl.Map) => void;
  fallback?: ReactNode;
  className?: string;
}

/**
 * Isolated MapLibre GL JS container shell with WebGL fallback and guaranteed cleanup.
 * Contains no hardcoded coordinates or fabricated boundaries.
 */
export function MapViewport({
  config,
  onMapReady,
  fallback,
  className,
}: MapViewportProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const capabilities = useDeviceStore((state) => state.capabilities);
  const [initFailed, setInitFailed] = useState(false);

  useEffect(() => {
    if (!capabilities.hasWebGL || !containerRef.current) return;

    let mapInstance: maplibregl.Map;
    try {
      mapInstance = new maplibregl.Map({
        container: containerRef.current,
        style: config.style,
        center: [config.initialPose.longitude, config.initialPose.latitude],
        zoom: config.initialPose.zoom,
        pitch: config.initialPose.pitch,
        bearing: config.initialPose.bearing,
        maxPitch: config.maxPitch ?? DEFAULT_MAP_MAX_PITCH,
        interactive: config.interactive ?? true,
        attributionControl: false,
      });
    } catch {
      setInitFailed(true);
      return;
    }

    mapInstance.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-left');
    onMapReady?.(mapInstance);

    return () => {
      mapInstance.remove();
    };
  }, [capabilities.hasWebGL, config, onMapReady]);

  if (!capabilities.hasWebGL || initFailed) {
    return <>{fallback ?? <WebGLFallback context="interactive map" />}</>;
  }

  return <div ref={containerRef} className={className} />;
}
