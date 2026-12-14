import { useEffect, useMemo, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  CHAPTERS_10,
  FINALE_CAMERA_POSE,
  HERO_CAMERA_POSE,
} from '../../data/chapters10';
import {
  experienceState,
  type MapCameraPose,
  type MapVisualStyle,
} from '../../state/experienceStore';
import { buildTemaMapStyle } from '../../lib/temaMapStyle';
import { MEDIA_ARCHIVE } from '../../data/mediaArchive';

interface TemaSatelliteStageProps {
  activeChapterIndex: number;
  visualStyle: MapVisualStyle;
  lowPowerMode: boolean;
  onWebGLStatus?: (supported: boolean) => void;
}

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpAngle(a: number, b: number, t: number): number {
  let diff = ((b - a + 540) % 360) - 180;
  if (diff < -180) diff += 360;
  return a + diff * t;
}

/**
 * Full-screen photorealistic aerial fallback rendered cleanly when WebGL is disabled
 * or Low-Power Mode is active. Uses verified high-resolution Tema aerial & coastal photography.
 */
function PhotographicFallbackStage({ activeChapterIndex }: { activeChapterIndex: number }) {
  const bgPhotos = [
    MEDIA_ARCHIVE.portHorizon.src,
    MEDIA_ARCHIVE.portHorizon.src,
    MEDIA_ARCHIVE.harbourPanorama.src,
    MEDIA_ARCHIVE.containerTerminal.src,
    MEDIA_ARCHIVE.petroleumPower.src,
    MEDIA_ARCHIVE.sakumonoOcean.src,
    MEDIA_ARCHIVE.marketTradersWide.src,
    MEDIA_ARCHIVE.sakumonoOcean.src,
    MEDIA_ARCHIVE.fishingPort.src,
    MEDIA_ARCHIVE.schoolDance.src,
    MEDIA_ARCHIVE.motorwayNight.src,
    MEDIA_ARCHIVE.portHorizon.src,
  ];
  const src = bgPhotos[activeChapterIndex] ?? bgPhotos[0];

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#080D12]" aria-hidden="true">
      <img
        src={src}
        alt=""
        className="w-full h-full object-cover opacity-32 scale-105 transition-all duration-1000"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080D12]/80 via-[#080D12]/55 to-[#080D12]/90" />
      <div className="vignette-overlay absolute inset-0" />
    </div>
  );
}

/**
 * Continuous Scroll-Driven Photorealistic 3D Satellite & OSM Building Flight Engine.
 * Smoothly flies over real high-resolution aerial imagery of Tema, Ghana + real 3D OSM buildings
 * synchronized to Lenis + GSAP ScrollTrigger across all 10 chapters.
 */
export function TemaSatelliteStage({
  activeChapterIndex,
  visualStyle,
  lowPowerMode,
  onWebGLStatus,
}: TemaSatelliteStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [webglReady, setWebglReady] = useState(true);
  const [mapFailed, setMapFailed] = useState(false);

  // Ordered scroll camera choreography waypoints (Hero -> Ch 01..10 -> Finale)
  const waypoints: MapCameraPose[] = useMemo(
    () => [
      HERO_CAMERA_POSE,
      ...CHAPTERS_10.map((c) => c.cameraPose),
      FINALE_CAMERA_POSE,
    ],
    [],
  );

  // Detect WebGL capability & mobile viewport
  useEffect(() => {
    const ok = detectWebGL();
    setWebglReady(ok);
    onWebGLStatus?.(ok);

    const onResize = () => {
      experienceState.isMobile = window.innerWidth < 768;
    };
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [onWebGLStatus]);

  // Initialize MapLibre GL WebGL engine once
  useEffect(() => {
    if (!webglReady || lowPowerMode || mapFailed || !containerRef.current) return;

    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container: containerRef.current,
        style: buildTemaMapStyle({
          visualStyle,
          show3DBuildings: true,
          showCorridors: true,
          showBoundaries: true,
          showMeridian: true,
          showLabels: true,
        }),
        center: [HERO_CAMERA_POSE.lng, HERO_CAMERA_POSE.lat],
        zoom: HERO_CAMERA_POSE.zoom,
        pitch: HERO_CAMERA_POSE.pitch,
        bearing: HERO_CAMERA_POSE.bearing,
        maxPitch: 76,
        interactive: false,
        attributionControl: false,
        fadeDuration: 180,
      });
    } catch {
      setMapFailed(true);
      return;
    }

    mapRef.current = map;

    // Smoothed camera pose state for silky 60fps damped flight
    const current: MapCameraPose = { ...HERO_CAMERA_POSE };
    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      let target: MapCameraPose;
      if (experienceState.override?.active) {
        target = experienceState.override.pose;
      } else {
        const p = Math.max(0, Math.min(1, experienceState.scrollProgress));
        const scaled = p * (waypoints.length - 1);
        const idx = Math.min(waypoints.length - 2, Math.floor(scaled));
        const alpha = scaled - idx;
        // Smoothstep local easing between chapter stops
        const eased = alpha * alpha * (3 - 2 * alpha);
        const a = waypoints[idx];
        const b = waypoints[idx + 1];

        const mobileZoomAdj = experienceState.isMobile ? -0.55 : 0;
        const mobilePitchCap = experienceState.isMobile ? 56 : 74;

        target = {
          lng: lerp(a.lng, b.lng, eased),
          lat: lerp(a.lat, b.lat, eased),
          zoom: lerp(a.zoom, b.zoom, eased) + mobileZoomAdj,
          pitch: Math.min(mobilePitchCap, lerp(a.pitch, b.pitch, eased)),
          bearing: lerpAngle(a.bearing, b.bearing, eased),
        };
      }

      const damping = experienceState.reducedMotion ? 1 : 1 - Math.exp(-dt * 4.4);
      current.lng = lerp(current.lng, target.lng, damping);
      current.lat = lerp(current.lat, target.lat, damping);
      current.zoom = lerp(current.zoom, target.zoom, damping);
      current.pitch = lerp(current.pitch, target.pitch, damping);
      current.bearing = lerpAngle(current.bearing, target.bearing, damping);

      // Update WebGL camera cleanly without layout thrashing
      map.jumpTo({
        center: [current.lng, current.lat],
        zoom: current.zoom,
        pitch: current.pitch,
        bearing: current.bearing,
      });

      // Publish live spatial telemetry for HUD readout
      experienceState.cameraLat = current.lat;
      experienceState.cameraLng = current.lng;
      experienceState.zoom = current.zoom;
      experienceState.pitch = Math.round(current.pitch);
      experienceState.bearing = (Math.round(current.bearing) + 360) % 360;
      // Approximate realistic camera altitude in meters from zoom level at 5.65°N
      experienceState.altitudeMeters = Math.max(
        180,
        Math.round(40000000 / Math.pow(2, current.zoom + 3.2)),
      );

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      map.remove();
      mapRef.current = null;
    };
    // Intentionally rebuild map only when WebGL/lowPower toggles; visualStyle switches live below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [webglReady, lowPowerMode, mapFailed, waypoints]);

  // Live style switching (Satellite 3D vs Architectural 3D) without destroying camera state
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const isSat = visualStyle === 'satellite';
    if (map.isStyleLoaded()) {
      try {
        map.setPaintProperty('esri-satellite-layer', 'raster-opacity', isSat ? 0.94 : 0);
        map.setLayoutProperty('arch-water', 'visibility', isSat ? 'none' : 'visible');
        map.setLayoutProperty('arch-parks', 'visibility', isSat ? 'none' : 'visible');
        map.setPaintProperty('osm-buildings-3d', 'fill-extrusion-opacity', isSat ? 0.46 : 0.86);
        map.setPaintProperty('osm-roads-minor', 'line-opacity', isSat ? 0.16 : 0.55);
        map.setPaintProperty('osm-roads-major', 'line-opacity', isSat ? 0.34 : 0.78);
      } catch {
        // Ignore transient style load race
      }
    }
  }, [visualStyle]);

  // Subtle chapter-based atmospheric mood wash layered seamlessly over the satellite stage
  const atmosphericWash = useMemo(() => {
    if (activeChapterIndex === 2 || activeChapterIndex === 8) {
      return 'from-[#1c140a]/45 via-[#080d12]/35 to-[#080d12]/80'; // Warm heritage amber dusk
    }
    if (activeChapterIndex === 6 || activeChapterIndex === 7) {
      return 'from-[#081a26]/40 via-[#080d12]/32 to-[#080d12]/78'; // Coastal Gulf of Guinea teal
    }
    return 'from-[#080d12]/55 via-[#080d12]/28 to-[#080d12]/82'; // Deep Midnight editorial grade
  }, [activeChapterIndex]);

  if (!webglReady || lowPowerMode || mapFailed) {
    return <PhotographicFallbackStage activeChapterIndex={activeChapterIndex} />;
  }

  return (
    <div className="fixed inset-0 z-0 pointer-events-none select-none" aria-hidden="true">
      <div ref={containerRef} className="w-full h-full" />
      {/* Editorial color-grade atmospheric scrim preserving full contrast for typography */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${atmosphericWash} transition-colors duration-1000`}
      />
      <div className="vignette-overlay absolute inset-0" />
    </div>
  );
}

export default TemaSatelliteStage;
