import { useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { buildTemaMapStyle } from '../../lib/temaMapStyle';
import { detectWebGLSupport, prefersReducedMotion } from '../../lib/imagePreload';
import type { MapCameraPose } from '../../state/experienceStore';

gsap.registerPlugin(ScrollTrigger);

export interface AerialFlightStop {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  coords: string;
  pose: MapCameraPose;
}

interface AerialFlightInterludeProps {
  id: string;
  eyebrow: string;
  stops: AerialFlightStop[];
  fallbackPhotoSrc: string;
  fallbackPhotoAlt: string;
  showLabels?: boolean;
  showCorridors?: boolean;
  heightClass?: string;
  onOpenFullExplorer?: () => void;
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
 * Scroll-Scrubbed Multi-Stop Live 3D Satellite Aerial Flight.
 * Smoothly flies a real MapLibre GL 3D camera across real Esri/Maxar satellite imagery
 * and real extruded OpenStreetMap 3D buildings of Tema with Deep Ocean / Atlantic Blue / Champagne Gold accents.
 */
export function AerialFlightInterlude({
  id,
  eyebrow,
  stops,
  fallbackPhotoSrc,
  fallbackPhotoAlt,
  showLabels = false,
  showCorridors = false,
  heightClass = 'h-[320vh]',
  onOpenFullExplorer,
}: AerialFlightInterludeProps) {
  const wrapperRef = useRef<HTMLElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);
  const [inProximity, setInProximity] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [activeStopIndex, setActiveStopIndex] = useState(0);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInProximity(entry.isIntersecting),
      { rootMargin: '900px 0px 900px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inProximity || stops.length < 2) return;
    if (
      !detectWebGLSupport() ||
      prefersReducedMotion() ||
      !mapContainerRef.current ||
      !wrapperRef.current
    ) {
      setFallbackMode(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    const first = stops[0].pose;
    let map: maplibregl.Map;

    try {
      map = new maplibregl.Map({
        container: mapContainerRef.current,
        style: buildTemaMapStyle({
          visualStyle: 'satellite',
          pureCinema: true,
          show3DBuildings: true,
          showCorridors,
          showBoundaries: false,
          showMeridian: true,
          showLabels,
        }),
        center: [first.lng, first.lat],
        zoom: first.zoom - (isMobile ? 0.55 : 0),
        pitch: Math.min(isMobile ? 54 : 70, first.pitch),
        bearing: first.bearing,
        maxPitch: 74,
        interactive: false,
        attributionControl: false,
        fadeDuration: 100,
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const targetPose: MapCameraPose = { ...first };
    const currentPose: MapCameraPose = { ...first };
    let rafId = 0;
    let last = performance.now();

    const trigger = ScrollTrigger.create({
      trigger: wrapperRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = Math.max(0, Math.min(1, self.progress));
        setProgressPct(Math.round(p * 100));

        const stopIdx = Math.min(stops.length - 1, Math.round(p * (stops.length - 1)));
        setActiveStopIndex((prev) => (prev === stopIdx ? prev : stopIdx));

        const scaled = p * (stops.length - 1);
        const idx = Math.min(stops.length - 2, Math.floor(scaled));
        const local = scaled - idx;
        const eased = local * local * (3 - 2 * local);
        const a = stops[idx].pose;
        const b = stops[idx + 1].pose;

        targetPose.lng = lerp(a.lng, b.lng, eased);
        targetPose.lat = lerp(a.lat, b.lat, eased);
        targetPose.zoom = lerp(a.zoom, b.zoom, eased) - (isMobile ? 0.55 : 0);
        targetPose.pitch = Math.min(isMobile ? 54 : 70, lerp(a.pitch, b.pitch, eased));
        targetPose.bearing = lerpAngle(a.bearing, b.bearing, eased);
      },
    });

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const damp = 1 - Math.exp(-dt * 5.6);

      currentPose.lng = lerp(currentPose.lng, targetPose.lng, damp);
      currentPose.lat = lerp(currentPose.lat, targetPose.lat, damp);
      currentPose.zoom = lerp(currentPose.zoom, targetPose.zoom, damp);
      currentPose.pitch = lerp(currentPose.pitch, targetPose.pitch, damp);
      currentPose.bearing = lerpAngle(currentPose.bearing, targetPose.bearing, damp);

      map.jumpTo({
        center: [currentPose.lng, currentPose.lat],
        zoom: currentPose.zoom,
        pitch: currentPose.pitch,
        bearing: currentPose.bearing,
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      trigger.kill();
      map.remove();
    };
  }, [inProximity, stops, showLabels, showCorridors]);

  const activeStop = stops[activeStopIndex] ?? stops[0];

  return (
    <section id={id} ref={wrapperRef} className={`relative w-full ${heightClass} bg-[#080B10]`}>
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#080B10]">
        {fallbackMode ? (
          <img
            src={fallbackPhotoSrc}
            alt={fallbackPhotoAlt}
            className="cinema-plate-aerial h-full w-full object-cover opacity-85"
          />
        ) : (
          <div ref={mapContainerRef} className="h-full w-full" />
        )}

        {/* Deep Ocean / Midnight Black perimeter fades — center stays 100% crisp */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080B10]/82 via-transparent to-[#080B10]/92"
          aria-hidden="true"
        />

        {/* Top Telemetry Bar */}
        <div className="absolute inset-x-0 top-16 z-10 mx-auto flex max-w-[1540px] flex-wrap items-start justify-between gap-4 px-6 pt-4 sm:top-20 sm:px-12">
          <div className="pointer-events-none">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#C7A66A]">
              {eyebrow}
            </p>
            <p className="font-mono-spatial mt-1 text-[10px] uppercase tracking-[0.22em] text-[#F4F1E9]/70">
              {activeStop.coords}
            </p>
          </div>

          {onOpenFullExplorer && (
            <button
              type="button"
              onClick={onOpenFullExplorer}
              className="border border-[#176080]/80 bg-[#080B10]/72 px-4 py-2 font-display text-[10px] font-medium uppercase tracking-[0.22em] text-[#F4F1E9] backdrop-blur-md transition-colors hover:border-[#C7A66A] hover:text-[#C7A66A]"
              data-cursor="3D MAP"
            >
              Take Manual 3D Control ↗
            </button>
          )}
        </div>

        {/* Synchronized Multi-Stop Editorial Caption Strip */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-[1540px] flex-col justify-between gap-6 px-6 pb-10 sm:flex-row sm:items-end sm:px-12 sm:pb-14">
          <div key={activeStop.id} className="max-w-xl animate-[fadeIn_0.5s_ease-out]">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.32em] text-[#C7A66A]">
              WAYPOINT {activeStop.step} · PITCH {Math.round(activeStop.pose.pitch)}°
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold uppercase leading-[1.02] tracking-[-0.02em] text-[#F4F1E9] drop-shadow-[0_4px_20px_rgba(8,11,16,0.75)] sm:text-5xl">
              {activeStop.title}
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-[#F4F1E9]/82 sm:text-sm">
              {activeStop.subtitle}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-2.5 sm:items-end">
            <div className="flex items-center gap-2">
              {stops.map((s, idx) => (
                <span
                  key={s.id}
                  className={`block h-[2px] transition-all duration-300 ${
                    idx === activeStopIndex
                      ? 'w-9 bg-[#C7A66A]'
                      : idx < activeStopIndex
                        ? 'w-3.5 bg-[#176080]'
                        : 'w-3 bg-[#F4F1E9]/22'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-3 font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#A5ADB5]">
              <span>Live 3D Satellite Flight</span>
              <span className="text-[#C7A66A]">{progressPct}%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
