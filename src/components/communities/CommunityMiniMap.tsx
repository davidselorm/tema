import { useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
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
        zoom: 15.3,
        pitch: 60,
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
      zoom: 15.3,
      pitch: 60,
      bearing: -14,
      duration: 1100,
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
      map.setPaintProperty('osm-buildings-3d', 'fill-extrusion-opacity', isSat ? 0.38 : 0.9);
    } catch {
      // ignore transient style load race
    }
  }, [styleMode]);

  if (failed) {
    return (
      <div className="flex h-80 w-full items-center justify-center border border-[#176080]/40 bg-[#080B10] text-xs text-[#A5ADB5]">
        Interactive 3D aerial view is unavailable on this browser · {name}
      </div>
    );
  }

  return (
    <div className="relative h-80 w-full overflow-hidden border border-[#176080]/45 bg-[#080B10] sm:h-[420px]">
      <div ref={containerRef} className="h-full w-full" />

      <div className="absolute right-4 top-4 z-10 flex items-center gap-4 border border-[#176080]/55 bg-[#080B10]/85 px-4 py-2 backdrop-blur-md">
        <button
          type="button"
          onClick={() =>
            setStyleMode((m) => (m === 'satellite' ? 'architectural' : 'satellite'))
          }
          className="font-mono-spatial text-[10px] uppercase tracking-[0.2em] text-[#C7A66A] transition-colors hover:text-[#F4F1E9]"
        >
          {styleMode === 'satellite' ? 'Deep Ocean Vector' : 'Satellite Aerial'}
        </button>
        <span className="h-3 w-px bg-[#F4F1E9]/20" />
        <button
          type="button"
          onClick={() => {
            const m = mapRef.current;
            if (m) m.easeTo({ bearing: m.getBearing() + 45, duration: 700 });
          }}
          className="font-mono-spatial text-[10px] uppercase tracking-[0.2em] text-[#A5ADB5] transition-colors hover:text-[#F4F1E9]"
        >
          Orbit +45°
        </button>
      </div>
    </div>
  );
}
