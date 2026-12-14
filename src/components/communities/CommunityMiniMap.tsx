import { useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import { buildTemaMapStyle } from '../../lib/temaMapStyle';
import type { MapVisualStyle } from '../../state/experienceStore';

interface CommunityMiniMapProps {
  lat: number;
  lng: number;
  name: string;
}

export function CommunityMiniMap({ lat, lng, name }: CommunityMiniMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [styleMode, setStyleMode] = useState<MapVisualStyle>('satellite');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container: containerRef.current,
        style: buildTemaMapStyle({
          visualStyle: styleMode,
          pureCinema: false,
          show3DBuildings: true,
          showCorridors: true,
          showBoundaries: true,
          showMeridian: true,
          showLabels: true,
        }),
        center: [lng, lat],
        zoom: 15.2,
        pitch: 58,
        bearing: -14,
        maxPitch: 74,
        attributionControl: false,
      });
    } catch {
      setFailed(true);
      return;
    }

    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'bottom-right');
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.flyTo({
      center: [lng, lat],
      zoom: 15.2,
      pitch: 58,
      bearing: -14,
      duration: 1200,
      essential: true,
    });
  }, [lat, lng]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;
    const isSat = styleMode === 'satellite';
    try {
      map.setPaintProperty('esri-satellite-layer', 'raster-opacity', isSat ? 1 : 0);
      map.setLayoutProperty('arch-water', 'visibility', isSat ? 'none' : 'visible');
      map.setLayoutProperty('arch-parks', 'visibility', isSat ? 'none' : 'visible');
      map.setLayoutProperty('osm-roads-minor', 'visibility', isSat ? 'none' : 'visible');
      map.setLayoutProperty('osm-roads-major', 'visibility', isSat ? 'none' : 'visible');
      map.setPaintProperty('osm-buildings-3d', 'fill-extrusion-opacity', isSat ? 0.34 : 0.88);
    } catch {
      // ignore transient style load race
    }
  }, [styleMode]);

  if (failed) {
    return (
      <div className="w-full h-72 bg-[#141416] hairline-all flex items-center justify-center text-xs text-[#8E8B84]">
        Interactive 3D aerial view is unavailable on this device · {name}
      </div>
    );
  }

  return (
    <div className="relative w-full h-80 sm:h-96 overflow-hidden bg-[#0A0A0B] hairline-all">
      <div ref={containerRef} className="w-full h-full" />

      <div className="absolute top-4 right-4 z-10 flex items-center gap-4 px-4 py-2 bg-[#0A0A0B]/82 backdrop-blur-md hairline-all">
        <button
          type="button"
          onClick={() =>
            setStyleMode((m) => (m === 'satellite' ? 'architectural' : 'satellite'))
          }
          className="text-[10px] uppercase tracking-[0.2em] text-[#F4F0E8] hover:text-[#C8A26A] transition-colors cursor-pointer"
        >
          {styleMode === 'satellite' ? '3D Architectural' : 'Satellite Aerial'}
        </button>
        <span className="w-px h-3 bg-[#F4F0E8]/20" />
        <button
          type="button"
          onClick={() => {
            const m = mapRef.current;
            if (m) m.easeTo({ bearing: m.getBearing() + 45, duration: 700 });
          }}
          className="text-[10px] uppercase tracking-[0.2em] text-[#8E8B84] hover:text-[#F4F0E8] transition-colors cursor-pointer"
        >
          Rotate
        </button>
      </div>
    </div>
  );
}
