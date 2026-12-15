import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EditorialLabel } from '@/components/ui';
import { getHeroOpeningMedia, getMediaById } from '@/data/media/media.registry';
import {
  DESCENT_MISSING_PHOTOGRAPHY,
  DESCENT_SCENES,
  DESCENT_VERIFIED_ANCHORS,
} from '@/data/narrative/descent.data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { MediaAsset } from '@/types';

gsap.registerPlugin(ScrollTrigger);

export interface TheDescentProps {
  onReturnToOpening: () => void;
  onChapterActiveChange?: (isActive: boolean) => void;
}

/**
 * STAGE 4 REWORK — THE DESCENT INTO TEMA
 *
 * Continuous, scroll-scrubbed 6-scene cinematic viewport inspired by film-driven depth zoom
 * storytelling. Scrolling directly drives every camera zoom, portal expansion, horizon wipe,
 * lateral pan, anamorphic reveal, and kinetic typography beat — smoothly forward and backward
 * in 1:1 lockstep with the existing Lenis + GSAP ScrollTrigger engine.
 *
 * Scenes inside the single pinned 100svh stage:
 *   01 — The Aerial Descent (seamless continuation of the opening Sakumono aerial zoom)
 *   02 — The City Emerges (centered optical portal expansion into Tema cityscape & GPHA Tower)
 *   03 — The Coastline (horizon curtain wipe into 90° top-down wetland, rail & ocean transect)
 *   04 — The Harbour (anamorphic cinema reveal into Port of Tema vessels, cranes & containers)
 *   05 — The Industrial City (horizontal pan wipe inland across GHACEM & heavy industry)
 *   06 — The Living City (optical plunge over Tema Fishing Harbour canoes → eye-level quay life)
 */
export function TheDescent({ onReturnToOpening, onChapterActiveChange }: TheDescentProps) {
  const reducedMotion = useReducedMotion();

  const chapterRootRef = useRef<HTMLDivElement>(null);
  const stageTrackRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [harbourSubBeat, setHarbourSubBeat] = useState<0 | 1>(0);
  const [livingSubBeat, setLivingSubBeat] = useState<0 | 1>(0);
  const [failedMediaIds, setFailedMediaIds] = useState<Record<string, boolean>>({});

  // Scene visual layer refs (nested mask wrapper + inner camera transform layer so effects never fight)
  const s1CamRef = useRef<HTMLDivElement>(null);
  const s1TextRef = useRef<HTMLDivElement>(null);

  const s2MaskRef = useRef<HTMLDivElement>(null);
  const s2CamRef = useRef<HTMLDivElement>(null);
  const s2TextRef = useRef<HTMLDivElement>(null);

  const s3MaskRef = useRef<HTMLDivElement>(null);
  const s3CamRef = useRef<HTMLDivElement>(null);
  const s3TextRef = useRef<HTMLDivElement>(null);

  const s4MaskRef = useRef<HTMLDivElement>(null);
  const s4CamARef = useRef<HTMLDivElement>(null);
  const s4LayerBRef = useRef<HTMLDivElement>(null);
  const s4CamBRef = useRef<HTMLDivElement>(null);
  const s4TextRef = useRef<HTMLDivElement>(null);

  const s5MaskRef = useRef<HTMLDivElement>(null);
  const s5CamRef = useRef<HTMLDivElement>(null);
  const s5TextRef = useRef<HTMLDivElement>(null);

  const s6MaskRef = useRef<HTMLDivElement>(null);
  const s6CamARef = useRef<HTMLDivElement>(null);
  const s6LayerBRef = useRef<HTMLDivElement>(null);
  const s6CamBRef = useRef<HTMLDivElement>(null);
  const s6TextRef = useRef<HTMLDivElement>(null);

  // Verified authentic photography assets
  const s1Asset = getHeroOpeningMedia();
  const s2Asset = getMediaById('tema-descent-cityscape-gpha-01');
  const s3Asset = getMediaById('tema-descent-coast-corridor-01');
  const s4AssetA = getMediaById('tema-descent-harbour-vessels-01');
  const s4AssetB = getMediaById('tema-descent-harbour-cranes-01');
  const s5Asset = getMediaById('tema-descent-industrial-ghacem-01');
  const s6AssetA = getMediaById('tema-descent-fishing-boats-aerial-01');
  const s6AssetB = getMediaById('tema-descent-fishing-port-usaid-01');

  const markMediaFailed = (id?: string) => {
    if (!id) return;
    setFailedMediaIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  // Resolve exact live credit matching whichever photograph is currently dominant on screen
  const activeAsset: MediaAsset | undefined = (() => {
    switch (activeSceneIndex) {
      case 0:
        return s1Asset;
      case 1:
        return s2Asset;
      case 2:
        return s3Asset;
      case 3:
        return harbourSubBeat === 1 ? s4AssetB : s4AssetA;
      case 4:
        return s5Asset;
      case 5:
        return livingSubBeat === 1 ? s6AssetB : s6AssetA;
      default:
        return s1Asset;
    }
  })();

  // 1. Progressive Just-In-Time Preloading (preloads only the immediate next critical scene)
  useEffect(() => {
    const orderedPaths: (string | undefined)[] = [
      s1Asset?.path,
      s2Asset?.path,
      s3Asset?.path,
      s4AssetA?.path,
      s5Asset?.path,
      s6AssetA?.path,
    ];
    const nextPath = orderedPaths[activeSceneIndex + 1];
    if (nextPath) {
      const pre = new Image();
      pre.src = nextPath;
    }
    // Preload companion sub-beats one scene early
    if (activeSceneIndex === 2 && s4AssetB?.path) {
      const preB = new Image();
      preB.src = s4AssetB.path;
    }
    if (activeSceneIndex === 4 && s6AssetB?.path) {
      const preC = new Image();
      preC.src = s6AssetB.path;
    }
  }, [activeSceneIndex, s1Asset, s2Asset, s3Asset, s4AssetA, s4AssetB, s5Asset, s6AssetA, s6AssetB]);

  // 2. Active Chapter Navigation Observer (lights up "The Descent" in FloatingNav cleanly)
  useEffect(() => {
    const root = chapterRootRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        onChapterActiveChange?.(entry.isIntersecting);
      },
      { rootMargin: '-25% 0px -30% 0px', threshold: 0 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [onChapterActiveChange]);

  // 3. Master Scroll-Scrubbed 6-Scene Cinema Timeline (GSAP + ScrollTrigger synced with Lenis)
  useEffect(() => {
    if (reducedMotion || !stageTrackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
      },
      (context) => {
        const { isDesktop } = context.conditions ?? { isDesktop: true };
        const track = stageTrackRef.current;
        if (!track) return;

        // Deterministic starting states before t = 0
        gsap.set(s1CamRef.current, {
          scale: isDesktop ? 1.13 : 1.07,
          yPercent: isDesktop ? -3.5 : -2,
        });
        gsap.set(s1TextRef.current, { opacity: 0, y: 28 });

        gsap.set(s2MaskRef.current, {
          clipPath: isDesktop ? 'inset(16% 12% 16.01% 12.01%)' : 'inset(12% 7% 12.01% 7.01%)',
          opacity: 0,
        });
        gsap.set(s2CamRef.current, { scale: isDesktop ? 1.24 : 1.16, xPercent: isDesktop ? 1.5 : 0 });
        gsap.set(s2TextRef.current, { opacity: 0, y: 34 });

        gsap.set(s3MaskRef.current, { clipPath: 'inset(100% 0% 0% 0%)' });
        gsap.set(s3CamRef.current, { scale: 1.02, rotate: isDesktop ? -1.2 : 0 });
        gsap.set(s3TextRef.current, { opacity: 0, y: 34 });

        gsap.set(s4MaskRef.current, {
          clipPath: isDesktop ? 'inset(13% 0% 13.01% 0%)' : 'inset(10% 0% 10.01% 0%)',
          opacity: 0,
        });
        gsap.set(s4CamARef.current, { scale: isDesktop ? 1.18 : 1.12 });
        gsap.set(s4LayerBRef.current, { opacity: 0 });
        gsap.set(s4CamBRef.current, { scale: isDesktop ? 1.12 : 1.08 });
        gsap.set(s4TextRef.current, { opacity: 0, y: 26, scale: 0.96 });

        gsap.set(s5MaskRef.current, { clipPath: 'inset(0% 0% 0% 100%)' });
        gsap.set(s5CamRef.current, { scale: isDesktop ? 1.04 : 1.02, xPercent: isDesktop ? 2 : 0 });
        gsap.set(s5TextRef.current, { opacity: 0, y: 34 });

        gsap.set(s6MaskRef.current, {
          clipPath: isDesktop ? 'inset(15% 12% 15.01% 12.01%)' : 'inset(11% 7% 11.01% 7.01%)',
          opacity: 0,
        });
        gsap.set(s6CamARef.current, { scale: 1.02 });
        gsap.set(s6LayerBRef.current, { opacity: 0 });
        gsap.set(s6CamBRef.current, { scale: isDesktop ? 1.14 : 1.1 });
        gsap.set(s6TextRef.current, { opacity: 0, y: 32 });

        gsap.set(progressBarRef.current, { scaleX: 0 });

        const master = gsap.timeline({
          scrollTrigger: {
            trigger: track,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.85,
            onUpdate: (self) => {
              const p = self.progress;
              const t = p * 6;
              if (t < 0.92) setActiveSceneIndex(0);
              else if (t < 1.94) setActiveSceneIndex(1);
              else if (t < 2.94) setActiveSceneIndex(2);
              else if (t < 3.96) setActiveSceneIndex(3);
              else if (t < 4.96) setActiveSceneIndex(4);
              else setActiveSceneIndex(5);

              setHarbourSubBeat(t >= 3.48 ? 1 : 0);
              setLivingSubBeat(t >= 5.45 ? 1 : 0);
            },
          },
        });

        // Continuous bottom progress filament across entire 6.0-unit film timeline
        master.to(progressBarRef.current, { scaleX: 1, ease: 'none', duration: 6.0 }, 0);

        // =================================================================
        // SCENE 1 (0.00 -> 1.15): THE AERIAL DESCENT
        // Picks up seamlessly where #opening left off & plunges deeper
        // =================================================================
        master
          .to(
            s1CamRef.current,
            {
              scale: isDesktop ? 1.54 : 1.34,
              yPercent: isDesktop ? -9 : -5,
              ease: 'none',
              duration: 1.15,
            },
            0,
          )
          .to(s1TextRef.current, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.22 }, 0.06)
          .to(s1TextRef.current, { opacity: 0, y: -30, ease: 'power2.in', duration: 0.2 }, 0.68);

        // =================================================================
        // SCENE 2 (0.78 -> 2.15): THE CITY EMERGES
        // Centered depth-portal expansion into Tema Cityscape & GPHA Tower
        // =================================================================
        master
          .to(
            s2MaskRef.current,
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              ease: 'power2.inOut',
              duration: 0.34,
            },
            0.78,
          )
          .to(
            s2CamRef.current,
            {
              scale: isDesktop ? 1.02 : 1.01,
              xPercent: 0,
              ease: 'power2.out',
              duration: 0.36,
            },
            0.78,
          )
          .to(
            s2CamRef.current,
            {
              scale: isDesktop ? 1.28 : 1.18,
              xPercent: isDesktop ? -1.8 : 0,
              ease: 'none',
              duration: 1.0,
            },
            1.14,
          )
          .to(s2TextRef.current, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.22 }, 1.08)
          .to(s2TextRef.current, { opacity: 0, y: -30, ease: 'power2.in', duration: 0.18 }, 1.72);

        // =================================================================
        // SCENE 3 (1.80 -> 3.16): THE COASTLINE
        // Bottom-up horizon curtain wipe into 90° top-down drone flyover
        // =================================================================
        master
          .to(
            s3MaskRef.current,
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'power2.inOut',
              duration: 0.34,
            },
            1.8,
          )
          .to(
            s3CamRef.current,
            {
              scale: isDesktop ? 1.34 : 1.22,
              rotate: isDesktop ? 0.9 : 0,
              ease: 'none',
              duration: 1.34,
            },
            1.8,
          )
          .to(s3TextRef.current, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.22 }, 2.08)
          .to(s3TextRef.current, { opacity: 0, y: -30, ease: 'power2.in', duration: 0.18 }, 2.72);

        // =================================================================
        // SCENE 4 (2.78 -> 4.18): THE HARBOUR (CLIMAX)
        // Anamorphic cinema letterbox reveal + seamless berth crossfade
        // =================================================================
        master
          .to(
            s4MaskRef.current,
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              ease: 'power2.inOut',
              duration: 0.36,
            },
            2.78,
          )
          .to(
            s4CamARef.current,
            {
              scale: 1.02,
              ease: 'power2.out',
              duration: 0.36,
            },
            2.78,
          )
          .to(
            s4CamARef.current,
            {
              scale: isDesktop ? 1.18 : 1.12,
              ease: 'none',
              duration: 0.65,
            },
            3.14,
          )
          // Smooth maritime dissolve to companion western cranes & container berths
          .to(s4LayerBRef.current, { opacity: 1, ease: 'power1.inOut', duration: 0.34 }, 3.42)
          .to(
            s4CamBRef.current,
            {
              scale: isDesktop ? 1.02 : 1.0,
              ease: 'none',
              duration: 0.72,
            },
            3.42,
          )
          .to(
            s4TextRef.current,
            { opacity: 1, y: 0, scale: 1, ease: 'power2.out', duration: 0.24 },
            3.08,
          )
          .to(
            s4TextRef.current,
            { opacity: 0, y: -24, scale: 1.03, ease: 'power2.in', duration: 0.2 },
            3.76,
          );

        // =================================================================
        // SCENE 5 (3.82 -> 5.18): THE INDUSTRIAL CITY
        // Horizontal cinematic pan wipe turning inland onto GHACEM & rail belt
        // =================================================================
        master
          .to(
            s5MaskRef.current,
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'power2.inOut',
              duration: 0.34,
            },
            3.82,
          )
          .to(
            s5CamRef.current,
            {
              scale: isDesktop ? 1.26 : 1.18,
              xPercent: isDesktop ? -2.2 : 0,
              ease: 'none',
              duration: 1.34,
            },
            3.82,
          )
          .to(s5TextRef.current, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.22 }, 4.12)
          .to(s5TextRef.current, { opacity: 0, y: -30, ease: 'power2.in', duration: 0.18 }, 4.76);

        // =================================================================
        // SCENE 6 (4.82 -> 6.00): THE LIVING CITY
        // Deep optical plunge over Fishing Harbour canoes -> eye-level quay life
        // =================================================================
        master
          .to(
            s6MaskRef.current,
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              ease: 'power2.inOut',
              duration: 0.34,
            },
            4.82,
          )
          .to(
            s6CamARef.current,
            {
              scale: isDesktop ? 1.38 : 1.24,
              ease: 'none',
              duration: 0.78,
            },
            4.82,
          )
          // Seamless final descent from drone overhead straight down to human quay level
          .to(s6LayerBRef.current, { opacity: 1, ease: 'power2.inOut', duration: 0.34 }, 5.32)
          .to(
            s6CamBRef.current,
            {
              scale: 1.01,
              ease: 'none',
              duration: 0.68,
            },
            5.32,
          )
          .to(s6TextRef.current, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.26 }, 5.14);
      },
      stageTrackRef,
    );

    ScrollTrigger.refresh();
    return () => mm.revert();
  }, [reducedMotion]);

  const handleJumpToSceneProgress = (jumpProgress: number) => {
    const track = stageTrackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollable = Math.max(0, rect.height - window.innerHeight);
    window.scrollTo({
      top: Math.round(trackTop + scrollable * jumpProgress),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const renderPhotoLayer = (
    asset: MediaAsset | undefined,
    gradeClass: string,
    objectPosition: string,
    eager = false,
  ) => {
    if (!asset || failedMediaIds[asset.id]) {
      return (
        <div className="flex h-full w-full items-center justify-center bg-[#081522] px-6 text-center">
          <div className="max-w-md border border-[#7892A8]/25 bg-[#050B14]/85 p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#19D8F2]">
              Verified Tema Media Unavailable
            </p>
            <p className="mt-2 text-xs text-[#7892A8]">
              {asset?.title ?? 'Authentic Tema photograph could not be loaded.'}
            </p>
          </div>
        </div>
      );
    }

    return (
      <img
        src={asset.path}
        alt={asset.alt}
        width={asset.dimensions.width}
        height={asset.dimensions.height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => markMediaFailed(asset.id)}
        className={`h-full w-full object-cover ${objectPosition} ${gradeClass}`}
      />
    );
  };

  return (
    <div
      id="the-descent"
      ref={chapterRootRef}
      data-chapter="the-descent"
      data-active-scene-index={activeSceneIndex}
      className="relative w-full bg-[#050B14] text-[#EAF4FA]"
    >
      {/* =====================================================================
          CONTINUOUS PINNED 6-SCENE SCROLL-SCRUBBED CINEMA STAGE
          Active across desktop (760svh) and mobile (600svh); collapses cleanly on reduced-motion
         ===================================================================== */}
      {!reducedMotion ? (
        <section
          ref={stageTrackRef}
          data-descent-cinema-track="true"
          aria-label="Chapter One: The Descent Into Tema — Interactive Scrollytelling Sequence"
          className="relative h-[600svh] w-full bg-[#050B14] md:h-[760svh]"
        >
          <div
            data-descent-sticky-viewport="true"
            className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#050B14]"
          >
            {/* ---------------------------------------------------------------
                SCENE 1 LAYER: THE AERIAL DESCENT (Seamless Opening Continuation)
               --------------------------------------------------------------- */}
            <div className="absolute inset-0 overflow-hidden bg-[#050B14]">
              <div
                ref={s1CamRef}
                data-scene-cam="1"
                className="h-full w-full"
                style={{ willChange: 'transform' }}
              >
                {renderPhotoLayer(s1Asset, 'photo-grade-aerial', 'object-[50%_46%]', true)}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050B14] via-[#050B14]/20 to-[#050B14]/90"
              />
            </div>

            {/* ---------------------------------------------------------------
                SCENE 2 LAYER: THE CITY EMERGES (Centered Portal Expansion)
               --------------------------------------------------------------- */}
            <div
              ref={s2MaskRef}
              data-scene-mask="2"
              className="absolute inset-0 overflow-hidden bg-[#050B14]"
              style={{ willChange: 'clip-path, opacity' }}
            >
              <div
                ref={s2CamRef}
                data-scene-cam="2"
                className="h-full w-full"
                style={{ willChange: 'transform' }}
              >
                {renderPhotoLayer(
                  s2Asset,
                  'photo-grade-architectural',
                  'object-[54%_45%] md:object-center',
                  true,
                )}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050B14]/92 via-[#050B14]/22 to-[#050B14]/52"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050B14]/72 via-transparent to-transparent"
              />
            </div>

            {/* ---------------------------------------------------------------
                SCENE 3 LAYER: THE COASTLINE (Bottom-Up Curtain Wipe + Drone Yaw)
               --------------------------------------------------------------- */}
            <div
              ref={s3MaskRef}
              data-scene-mask="3"
              className="absolute inset-0 overflow-hidden bg-[#050B14]"
              style={{ willChange: 'clip-path' }}
            >
              <div
                ref={s3CamRef}
                data-scene-cam="3"
                className="h-full w-full"
                style={{ willChange: 'transform' }}
              >
                {renderPhotoLayer(s3Asset, 'photo-grade-aerial', 'object-[60%_50%] md:object-center')}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050B14]/78 via-[#050B14]/16 to-[#050B14]/88"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#050B14]/72 via-transparent to-transparent"
              />
            </div>

            {/* ---------------------------------------------------------------
                SCENE 4 LAYER: THE HARBOUR (Anamorphic Cinema Reveal + Berth Dissolve)
               --------------------------------------------------------------- */}
            <div
              ref={s4MaskRef}
              data-scene-mask="4"
              className="absolute inset-0 overflow-hidden bg-[#050B14]"
              style={{ willChange: 'clip-path, opacity' }}
            >
              {/* 4A — Port of Tema Bulk Vessels, Containers & Anchorage */}
              <div
                ref={s4CamARef}
                data-scene-cam="4a"
                className="absolute inset-0"
                style={{ willChange: 'transform' }}
              >
                {renderPhotoLayer(s4AssetA, 'photo-grade-harbour', 'object-[50%_58%]')}
              </div>

              {/* 4B — Port of Tema Western Cranes & Container Terminals */}
              <div
                ref={s4LayerBRef}
                data-scene-sub="4b"
                className="absolute inset-0 overflow-hidden"
                style={{ willChange: 'opacity' }}
              >
                <div
                  ref={s4CamBRef}
                  className="h-full w-full"
                  style={{ willChange: 'transform' }}
                >
                  {renderPhotoLayer(s4AssetB, 'photo-grade-harbour', 'object-[54%_56%]')}
                </div>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050B14]/62 via-[#050B14]/24 to-[#050B14]/84"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(5,11,20,0.22)_0%,rgba(5,11,20,0.56)_100%)]"
              />
            </div>

            {/* ---------------------------------------------------------------
                SCENE 5 LAYER: THE INDUSTRIAL CITY (Horizontal Pan Wipe Inland)
               --------------------------------------------------------------- */}
            <div
              ref={s5MaskRef}
              data-scene-mask="5"
              className="absolute inset-0 overflow-hidden bg-[#050B14]"
              style={{ willChange: 'clip-path' }}
            >
              <div
                ref={s5CamRef}
                data-scene-cam="5"
                className="h-full w-full"
                style={{ willChange: 'transform' }}
              >
                {renderPhotoLayer(
                  s5Asset,
                  'photo-grade-industrial',
                  'object-[58%_50%] md:object-center',
                )}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050B14]/92 via-[#050B14]/26 to-[#050B14]/56"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050B14]/84 via-[#050B14]/32 to-transparent"
              />
            </div>

            {/* ---------------------------------------------------------------
                SCENE 6 LAYER: THE LIVING CITY (Overhead Boats -> Human Quay Level)
               --------------------------------------------------------------- */}
            <div
              ref={s6MaskRef}
              data-scene-mask="6"
              className="absolute inset-0 overflow-hidden bg-[#050B14]"
              style={{ willChange: 'clip-path, opacity' }}
            >
              {/* 6A — Overhead Drone Kaleidoscope of Tema Fishing Harbour Boats */}
              <div
                ref={s6CamARef}
                data-scene-cam="6a"
                className="absolute inset-0"
                style={{ willChange: 'transform' }}
              >
                {renderPhotoLayer(s6AssetA, 'photo-grade-aerial', 'object-center')}
              </div>

              {/* 6B — Eye-Level Living Waterfront at Tema Fishing Port, Tema New Town */}
              <div
                ref={s6LayerBRef}
                data-scene-sub="6b"
                className="absolute inset-0 overflow-hidden"
                style={{ willChange: 'opacity' }}
              >
                <div
                  ref={s6CamBRef}
                  className="h-full w-full"
                  style={{ willChange: 'transform' }}
                >
                  {renderPhotoLayer(
                    s6AssetB,
                    'photo-grade-portrait',
                    'object-[64%_6%] md:object-[50%_6%]',
                  )}
                </div>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050B14]/94 via-[#050B14]/32 to-[#050B14]/58"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050B14]/78 via-[#050B14]/20 to-transparent"
              />
            </div>

            {/* Subtle Analog Film Grain Across All Cinema Plates */}
            <div className="surface-grain pointer-events-none absolute inset-0 z-10" aria-hidden="true" />

            {/* ===============================================================
                CHOREOGRAPHED KINETIC TYPOGRAPHY OVERLAYS (Restrained, Asymmetric)
               =============================================================== */}
            <div className="pointer-events-none absolute inset-0 z-20 mx-auto max-w-[1440px] px-5 sm:px-12">
              {/* Scene 1 Copy — Lower-Left */}
              <div
                ref={s1TextRef}
                className="absolute bottom-24 left-5 right-5 max-w-xl sm:bottom-28 sm:left-12 sm:right-auto"
                style={{ willChange: 'transform, opacity' }}
              >
                <EditorialLabel accent="cyan" prefix="line">
                  {DESCENT_SCENES[0].eyebrow}
                </EditorialLabel>
                <h2 className="type-chapter mt-4 text-[#EAF4FA] drop-shadow-[0_10px_32px_rgba(5,11,20,0.88)]">
                  <span className="block">{DESCENT_SCENES[0].headlinePrimary}</span>
                  <span className="font-editorial block font-normal italic normal-case tracking-[-0.01em] text-[#19D8F2]">
                    {DESCENT_SCENES[0].headlineItalic}
                  </span>
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#EAF4FA]/82 sm:text-base">
                  {DESCENT_SCENES[0].caption}
                </p>
              </div>

              {/* Scene 2 Copy — Lower-Left */}
              <div
                ref={s2TextRef}
                className="absolute bottom-24 left-5 right-5 max-w-xl sm:bottom-28 sm:left-12 sm:right-auto"
                style={{ willChange: 'transform, opacity' }}
              >
                <EditorialLabel accent="cyan" prefix="line">
                  {DESCENT_SCENES[1].eyebrow}
                </EditorialLabel>
                <h2 className="type-chapter mt-4 text-[#EAF4FA] drop-shadow-[0_10px_32px_rgba(5,11,20,0.88)]">
                  <span className="block">{DESCENT_SCENES[1].headlinePrimary}</span>
                  <span className="font-editorial block font-normal italic normal-case tracking-[-0.01em] text-[#19D8F2]">
                    {DESCENT_SCENES[1].headlineItalic}
                  </span>
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#EAF4FA]/84 sm:text-base">
                  {DESCENT_SCENES[1].caption}
                </p>
              </div>

              {/* Scene 3 Copy — Upper-Right Desktop / Bottom-Left Mobile */}
              <div
                ref={s3TextRef}
                className="absolute bottom-24 left-5 right-5 max-w-2xl md:bottom-auto md:left-auto md:right-12 md:top-28 md:text-right"
                style={{ willChange: 'transform, opacity' }}
              >
                <div className="md:flex md:justify-end">
                  <EditorialLabel accent="cyan" prefix="line">
                    {DESCENT_SCENES[2].eyebrow}
                  </EditorialLabel>
                </div>
                <h2 className="type-chapter mt-4 text-[#EAF4FA] drop-shadow-[0_10px_32px_rgba(5,11,20,0.92)]">
                  <span className="block">{DESCENT_SCENES[2].headlinePrimary}</span>
                  <span className="font-editorial block font-normal italic normal-case tracking-[-0.01em] text-[#19D8F2]">
                    {DESCENT_SCENES[2].headlineItalic}
                  </span>
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#EAF4FA]/86 sm:text-base md:ml-auto">
                  {DESCENT_SCENES[2].caption}
                </p>
              </div>

              {/* Scene 4 Copy — Monumental Centered Climax (Oversized Display Typography) */}
              <div
                ref={s4TextRef}
                className="absolute inset-x-5 top-1/2 -translate-y-1/2 text-center sm:inset-x-12"
                style={{ willChange: 'transform, opacity' }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#19D8F2] drop-shadow-[0_4px_16px_rgba(5,11,20,0.95)] sm:text-[11px]">
                  {DESCENT_SCENES[3].eyebrow}
                </p>
                <h2 className="type-display mt-4 text-[#EAF4FA] drop-shadow-[0_14px_44px_rgba(5,11,20,0.92)]">
                  <span className="block">{DESCENT_SCENES[3].headlinePrimary}</span>
                  <span className="font-editorial block font-normal italic normal-case tracking-[-0.01em] text-[#19D8F2]">
                    {DESCENT_SCENES[3].headlineItalic}
                  </span>
                </h2>
                <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#EAF4FA]/88 drop-shadow-[0_4px_18px_rgba(5,11,20,0.92)] sm:text-base">
                  {DESCENT_SCENES[3].caption}
                </p>
              </div>

              {/* Scene 5 Copy — Left-Mid */}
              <div
                ref={s5TextRef}
                className="absolute bottom-24 left-5 right-5 max-w-xl sm:left-12 sm:right-auto md:bottom-auto md:top-1/2 md:-translate-y-1/2"
                style={{ willChange: 'transform, opacity' }}
              >
                <EditorialLabel accent="cyan" prefix="line">
                  {DESCENT_SCENES[4].eyebrow}
                </EditorialLabel>
                <h2 className="type-chapter mt-4 text-[#EAF4FA] drop-shadow-[0_10px_32px_rgba(5,11,20,0.92)]">
                  <span className="block">{DESCENT_SCENES[4].headlinePrimary}</span>
                  <span className="font-editorial block font-normal italic normal-case tracking-[-0.01em] text-[#19D8F2]">
                    {DESCENT_SCENES[4].headlineItalic}
                  </span>
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#EAF4FA]/86 sm:text-base">
                  {DESCENT_SCENES[4].caption}
                </p>
              </div>

              {/* Scene 6 Copy — Lower-Left Finale & Anticipation */}
              <div
                ref={s6TextRef}
                className="absolute bottom-24 left-5 right-5 max-w-xl sm:bottom-28 sm:left-12 sm:right-auto"
                style={{ willChange: 'transform, opacity' }}
              >
                <EditorialLabel accent="cyan" prefix="line">
                  {DESCENT_SCENES[5].eyebrow}
                </EditorialLabel>
                <h2 className="type-chapter mt-4 text-[#EAF4FA] drop-shadow-[0_10px_32px_rgba(5,11,20,0.92)]">
                  <span className="block">{DESCENT_SCENES[5].headlinePrimary}</span>
                  <span className="font-editorial block font-normal italic normal-case tracking-[-0.01em] text-[#19D8F2]">
                    {DESCENT_SCENES[5].headlineItalic}
                  </span>
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#EAF4FA]/88 sm:text-base">
                  {DESCENT_SCENES[5].caption}
                </p>
              </div>
            </div>

            {/* ===============================================================
                QUIET CINEMA HUD: LIVE PROVENANCE + INTERACTIVE SCENE INDEX
               =============================================================== */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 mx-auto max-w-[1440px] px-5 pb-4 sm:px-12 sm:pb-6">
              <div className="flex items-end justify-between gap-4 border-t border-[#7892A8]/22 pt-3">
                {/* Live Verified Attribution Matching Active Frame */}
                <div className="min-w-0 font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] text-[#7892A8]">
                  <p className="truncate text-[#EAF4FA]/80">
                    {activeAsset?.locationLabel ?? 'Tema, Ghana'}
                  </p>
                  {activeAsset && (
                    <p className="truncate">
                      Photo: {activeAsset.photographer} · {activeAsset.license.licenseName}
                    </p>
                  )}
                </div>

                {/* Clickable 01–06 Scene Chapter Markers */}
                <nav
                  aria-label="The Descent scene markers"
                  className="pointer-events-auto flex shrink-0 items-center gap-2 sm:gap-3"
                >
                  {DESCENT_SCENES.map((scene, idx) => {
                    const isActive = idx === activeSceneIndex;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() => handleJumpToSceneProgress(scene.jumpProgress)}
                        aria-current={isActive ? 'step' : undefined}
                        title={`${scene.number} · ${scene.shortLabel}`}
                        className={`cursor-pointer px-1 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                          isActive
                            ? 'text-[#19D8F2]'
                            : 'text-[#7892A8]/60 hover:text-[#EAF4FA]'
                        }`}
                      >
                        {scene.number}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Continuous 2px Electric Cyan Film Progress Filament */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px] bg-[#7892A8]/18"
            >
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-[#19D8F2] shadow-[0_0_12px_rgba(25,216,242,0.75)]"
                style={{ willChange: 'transform' }}
              />
            </div>
          </div>
        </section>
      ) : (
        /* ===================================================================
           PREFERS-REDUCED-MOTION: FULL-BLEED STATIC 6-SCENE EDITORIAL FILMSTRIP
           =================================================================== */
        <section
          data-descent-reduced-strip="true"
          aria-label="Chapter One: The Descent Into Tema"
          className="w-full divide-y divide-[#7892A8]/16 bg-[#050B14]"
        >
          {DESCENT_SCENES.map((scene) => {
            const primary = getMediaById(scene.mediaId);
            const secondary = scene.secondaryMediaId
              ? getMediaById(scene.secondaryMediaId)
              : undefined;

            return (
              <article
                key={scene.id}
                className="relative flex min-h-[78svh] w-full items-end overflow-hidden bg-[#050B14]"
              >
                <div className="absolute inset-0">
                  {renderPhotoLayer(primary, 'photo-grade-aerial', 'object-center', true)}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#050B14]/90 via-[#050B14]/28 to-[#050B14]/48"
                  />
                </div>

                <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-12 pt-28 sm:px-12 sm:pb-16">
                  <EditorialLabel accent="cyan" prefix="line">
                    {scene.eyebrow}
                  </EditorialLabel>
                  <h2 className="type-chapter mt-4 text-[#EAF4FA]">
                    {scene.headlinePrimary}{' '}
                    <span className="font-editorial font-normal italic normal-case tracking-[-0.01em] text-[#19D8F2]">
                      {scene.headlineItalic}
                    </span>
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#EAF4FA]/84 sm:text-base">
                    {scene.caption}
                  </p>
                  {primary && (
                    <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#7892A8]">
                      {primary.locationLabel} · Photo: {primary.photographer} ·{' '}
                      {primary.license.licenseName}
                    </p>
                  )}
                  {secondary && (
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#7892A8]/80">
                      Companion Frame: {secondary.locationLabel} · Photo: {secondary.photographer} ·{' '}
                      {secondary.license.licenseName}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* =====================================================================
          CLEAN POST-DESCENT END-CARD (Releases Smoothly After Pinned 6-Scene Film)
          Verified institutional anchors + anticipation for next chapter
         ===================================================================== */}
      <section
        aria-label="Tema Verified Scale & Next Chapter Threshold"
        className="relative w-full border-t border-[#7892A8]/18 bg-[#050B14] px-5 py-20 sm:px-12 sm:py-28"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {DESCENT_VERIFIED_ANCHORS.map((item) => (
              <div key={item.id} className="border-l border-[#19D8F2]/35 pl-4">
                <p className="font-display text-2xl font-bold tracking-[-0.02em] tabular-nums text-[#EAF4FA] sm:text-3xl">
                  {item.figure}
                </p>
                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#19D8F2]">
                  {item.label}
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#7892A8]">
                  Source: {item.source}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-8 border-t border-[#7892A8]/18 pt-8 lg:flex-row lg:items-end">
            <div className="max-w-xl space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#19D8F2]">
                The City Awaits Below
              </p>
              <p className="font-editorial text-2xl italic leading-snug text-[#EAF4FA] sm:text-3xl">
                Beyond the harbour and industrial skyline live the communities of Tema — ready to be
                explored next.
              </p>
              <p className="pt-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-[#7892A8]">
                Archive Note: {DESCENT_MISSING_PHOTOGRAPHY.map((g) => g.subject).join(' · ')}{' '}
                pending local photography commissioning.
              </p>
            </div>

            <button
              type="button"
              onClick={onReturnToOpening}
              className="shrink-0 cursor-pointer border-b border-[#7892A8]/45 pb-1 font-mono text-[10px] uppercase tracking-[0.24em] text-[#EAF4FA] transition-colors hover:border-[#19D8F2] hover:text-[#19D8F2]"
            >
              Return to Opening ↑
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
