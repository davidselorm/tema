import { useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import { Globe, RotateCw, Satellite } from 'lucide-react';
import { buildTemaMapStyle } from '../../lib/temaMapStyle';
import type { MapVisualStyle } from '../../state/experienceStore';

interface CommunityMiniMapProps {
  lat: number;
  lng: number;
  name: string;
}

/**
 * Interactive high-resolution 3D Satellite & OSM Buildings aerial viewer embedded inside
 * each Community Dossier so all 26 communities offer real interactive aerial inspection.
 */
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
          show3DBuildings: true,
          showCorridors: true,
          showBoundaries: true,
          showMeridian: true,
          showLabels: true,
        }),
        center: [lng, lat],
        zoom: 15.2,
        pitch: 58,
        bearing: -15,
        maxPitch: 75,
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

  // Fly smoothly whenever the visitor steps to another community (1 -> 26)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.flyTo({
      center: [lng, lat],
      zoom: 15.2,
      pitch: 58,
      bearing: -15,
      duration: 1200,
      essential: true,
    });
  }, [lat, lng]);

  // Live toggle between Satellite 3D & Architectural 3D Vector
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;
    const isSat = styleMode === 'satellite';
    try {
      map.setPaintProperty('esri-satellite-layer', 'raster-opacity', isSat ? 0.94 : 0);
      map.setLayoutProperty('arch-water', 'visibility', isSat ? 'none' : 'visible');
      map.setLayoutProperty('arch-parks', 'visibility', isSat ? 'none' : 'visible');
      map.setPaintProperty('osm-buildings-3d', 'fill-extrusion-opacity', isSat ? 0.46 : 0.86);
    } catch {
      // ignore style transition race
    }
  }, [styleMode]);

  const rotateView = () => {
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({ bearing: map.getBearing() + 45, duration: 700 });
  };

  if (failed) {
    return (
      <div className="w-full h-72 bg-[#101C27] border border-[#F5F4EF]/12 flex items-center justify-center text-xs font-mono-telemetry text-[#929DA6]">
        3D AERIAL VIEW UNAVAILABLE ON THIS DEVICE · {name.toUpperCase()}
      </div>
    );
  }

  return (
    <div className="relative w-full h-72 sm:h-80 border border-[#F5F4EF]/15 overflow-hidden bg-[#080D12]">
      <div ref={containerRef} className="w-full h-full" />

      <div className="absolute top-3 left-3 z-10 px-2.5 py-1 bg-[#080D12]/85 backdrop-blur-md border border-[#F5F4EF]/15 font-mono-telemetry text-[9px] tracking-[0.18em] text-[#54D6E8] uppercase">
        LIVE 3D AERIAL SATELLITE · {name}
      </div>

      <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() =>
            setStyleMode((m) => (m === 'satellite' ? 'architectural' : 'satellite'))
          }
          className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#080D12]/85 border border-[#F5F4EF]/18 font-mono-telemetry text-[9px] tracking-[0.15em] text-[#F5F4EF] hover:border-[#54D6E8] cursor-pointer"
        >
          {styleMode === 'satellite' ? (
            <>
              <Globe className="w-3 h-3 text-[#54D6E8]" />
              <span>3D VECTOR</span>
            </>
          ) : (
            <>
              <Satellite className="w-3 h-3 text-[#54D6E8]" />
              <span>SATELLITE</span>
            </>
          )}
        </button>
        <button
          type="button"
          onClick={rotateView}
          aria-label="Rotate 3D aerial view"
          className="p-1.5 bg-[#080D12]/85 border border-[#F5F4EF]/18 text-[#F5F4EF] hover:border-[#54D6E8] hover:text-[#54D6E8] cursor-pointer"
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
