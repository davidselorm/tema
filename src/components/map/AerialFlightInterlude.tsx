import { useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { buildTemaMapStyle } from '../../lib/temaMapStyle';
import type { MapCameraPose } from '../../state/experienceStore';

gsap.registerPlugin(ScrollTrigger);

interface AerialFlightInterludeProps {
  id: string;
  eyebrow: string;
  title: string;
  caption: string;
  waypoints: MapCameraPose[];
  fallbackPhotoSrc: string;
  fallbackPhotoAlt: string;
  showLabels?: boolean;
  showCorridors?: boolean;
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
 * Dedicated 100vh Pinned Scroll-Driven 3D Aerial Flight Interlude.
 * Gives the visitor an uninterrupted cinema aerial descent / flight over real high-res
 * satellite photography & real 3D OSM buildings of Tema — zero glass cards or text boxes obscuring the city.
 */
export function AerialFlightInterlude({
  id,
  eyebrow,
  title,
  caption,
  waypoints,
  fallbackPhotoSrc,
  fallbackPhotoAlt,
  showLabels = false,
  showCorridors = false,
}: AerialFlightInterludeProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);
  const [inProximity, setInProximity] = useState(false);
  const [progressPct, setProgressPct] = useState(0);

  // Lazy-activate WebGL context only when approaching viewport so mobile GPU stays effortless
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
    if (!inProximity) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let hasWebGL = false;
    try {
      const c = document.createElement('canvas');
      hasWebGL = Boolean(c.getContext('webgl2') || c.getContext('webgl'));
    } catch {
      hasWebGL = false;
    }

    if (!hasWebGL || reduced || !mapContainerRef.current || !wrapperRef.current) {
      setFallbackMode(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    const first = waypoints[0];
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
        zoom: first.zoom - (isMobile ? 0.6 : 0),
        pitch: Math.min(isMobile ? 54 : 72, first.pitch),
        bearing: first.bearing,
        maxPitch: 74,
        interactive: false,
        attributionControl: false,
        fadeDuration: 120,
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

        const scaled = p * (waypoints.length - 1);
        const idx = Math.min(waypoints.length - 2, Math.floor(scaled));
        const local = scaled - idx;
        const eased = local * local * (3 - 2 * local);
        const a = waypoints[idx];
        const b = waypoints[idx + 1];

        targetPose.lng = lerp(a.lng, b.lng, eased);
        targetPose.lat = lerp(a.lat, b.lat, eased);
        targetPose.zoom = lerp(a.zoom, b.zoom, eased) - (isMobile ? 0.6 : 0);
        targetPose.pitch = Math.min(isMobile ? 54 : 72, lerp(a.pitch, b.pitch, eased));
        targetPose.bearing = lerpAngle(a.bearing, b.bearing, eased);
      },
    });

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const damp = 1 - Math.exp(-dt * 5.2);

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
  }, [inProximity, waypoints, showLabels, showCorridors]);

  return (
    <section
      id={id}
      ref={wrapperRef}
      className="relative w-full h-[210vh] bg-[#0A0A0B]"
    >
      {/* Pinned 100vh uninterrupted aerial cinema window */}
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-[#0A0A0B]">
        {fallbackMode ? (
          <img
            src={fallbackPhotoSrc}
            alt={fallbackPhotoAlt}
            className="w-full h-full object-cover opacity-80"
          />
        ) : (
          <div ref={mapContainerRef} className="w-full h-full" />
        )}

        {/* Whisper-quiet top & bottom cinema fade — center remains 100% open & unobstructed */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0A0B]/70 via-transparent to-[#0A0A0B]/88"
          aria-hidden="true"
        />

        {/* Minimal Film Subtitle anchored quietly at the bottom */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 max-w-[1440px] mx-auto px-6 sm:px-12 pb-10 sm:pb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#C8A26A] mb-2">
              {eyebrow}
            </p>
            <h2 className="font-editorial font-light text-3xl sm:text-5xl text-[#F4F0E8] leading-[1.05]">
              {title}
            </h2>
            <p className="text-xs sm:text-sm text-[#F4F0E8]/72 font-light mt-2 leading-relaxed">
              {caption}
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#F4F0E8]/55">
              Aerial Flight
            </span>
            <div className="w-24 h-px bg-[#F4F0E8]/20 overflow-hidden">
              <div
                className="h-full bg-[#C8A26A]"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
