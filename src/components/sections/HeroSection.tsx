import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEDIA_ARCHIVE } from '../../data/mediaArchive';
import {
  detectWebGLSupport,
  isCompactMobileViewport,
  prefersReducedMotion,
  preloadImageUrls,
} from '../../lib/imagePreload';

gsap.registerPlugin(ScrollTrigger);

const Hero3DCanvas = lazy(() =>
  import('../three/Hero3DCanvas').then((m) => ({ default: m.Hero3DCanvas })),
);

interface HeroSectionProps {
  ready: boolean;
  onBeginDescent: () => void;
  onOpenExplorer: () => void;
}

const ACT_LABELS = [
  '01 · Greater Tema & Sakumono Basin · ALT 420M',
  '02 · Central Skyline & GPHA Tower · COMMUNITY 1',
  '03 · Port of Tema & Gulf of Guinea · 00°00′E',
];

/**
 * V6 ACT I — THREE.JS WEBGL 3D AERIAL DESCENT HERO
 * - Real Three.js WebGL camera dive across 3 flagship 4K Tema plates with custom GLSL optical wipes
 *   and luminous Champagne Gold 00°00′E Prime Meridian spatial reticle.
 * - Instant zero-flash high-res fallback poster beneath WebGL + dedicated crisp CSS choreography on
 *   compact mobile / reduced-motion devices.
 * - Dominant Sora modern architectural display typography ("GHANA BIG. / TEMA BIGGER.") paired with
 *   Playfair Display documentary acts and Inter narrative text.
 */
export function HeroSection({
  ready,
  onBeginDescent,
  onOpenExplorer,
}: HeroSectionProps) {
  const trackRef = useRef<HTMLElement>(null);
  const titleGroupRef = useRef<HTMLDivElement>(null);
  const subtitleGroupRef = useRef<HTMLDivElement>(null);
  const act2CopyRef = useRef<HTMLDivElement>(null);
  const act3CopyRef = useRef<HTMLDivElement>(null);
  const fallbackFrame1Ref = useRef<HTMLImageElement>(null);
  const fallbackFrame2Ref = useRef<HTMLDivElement>(null);
  const fallbackFrame3Ref = useRef<HTMLDivElement>(null);

  const scrollProgressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  const [activeAct, setActiveAct] = useState(0);
  const [scrubPct, setScrubPct] = useState(0);
  const [inView, setInView] = useState(true);
  const [webglReady, setWebglReady] = useState(false);
  const [enableWebGL, setEnableWebGL] = useState(false);

  const heroUrls = useMemo<[string, string, string]>(
    () => [
      MEDIA_ARCHIVE.aerialSakumonoCity.src,
      MEDIA_ARCHIVE.cityscapeGphaTower.src,
      MEDIA_ARCHIVE.portContainersCranes.src,
    ],
    [],
  );

  useEffect(() => {
    preloadImageUrls([
      ...heroUrls,
      MEDIA_ARCHIVE.aerialPortTerminal3.src,
      MEDIA_ARCHIVE.orbitalNight.src,
    ]);
    setEnableWebGL(
      detectWebGLSupport() && !prefersReducedMotion() && !isCompactMobileViewport(),
    );
  }, [heroUrls]);

  // Pause WebGL render loop cleanly once user scrolls below Hero
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '250px 0px 250px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Passive normalized cursor parallax feed (zero React re-renders)
  useEffect(() => {
    if (!enableWebGL) return;
    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [enableWebGL]);

  // GSAP ScrollTrigger driving BOTH Three.js 3D camera progress & editorial typography choreography
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.set(act2CopyRef.current, { opacity: 0, y: 40 });
      gsap.set(act3CopyRef.current, { opacity: 0, y: 40 });
      if (fallbackFrame2Ref.current) {
        gsap.set(fallbackFrame2Ref.current, { clipPath: 'inset(0% 0% 0% 100%)' });
      }
      if (fallbackFrame3Ref.current) {
        gsap.set(fallbackFrame3Ref.current, { clipPath: 'inset(100% 0% 0% 0%)' });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.55,
          onUpdate: (self) => {
            const p = self.progress;
            scrollProgressRef.current = p;
            setScrubPct(Math.round(p * 100));
            const nextAct = p < 0.36 ? 0 : p < 0.7 ? 1 : 2;
            setActiveAct((prev) => (prev === nextAct ? prev : nextAct));
          },
        },
      });

      // Act 1 -> Exit hero display typography cleanly as camera descends
      tl.to(titleGroupRef.current, { y: -90, opacity: 0, duration: 0.28, ease: 'power2.inOut' }, 0)
        .to(subtitleGroupRef.current, { y: 40, opacity: 0, duration: 0.24, ease: 'power2.inOut' }, 0);

      // Fallback CSS curtain sync when WebGL is disabled (mobile / reduced-power)
      if (!enableWebGL) {
        if (fallbackFrame1Ref.current) {
          tl.fromTo(
            fallbackFrame1Ref.current,
            { scale: 1.15 },
            { scale: 1.0, duration: 0.42, ease: 'none' },
            0,
          );
        }
        if (fallbackFrame2Ref.current) {
          tl.to(
            fallbackFrame2Ref.current,
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.26, ease: 'power2.inOut' },
            0.35,
          );
        }
        if (fallbackFrame3Ref.current) {
          tl.to(
            fallbackFrame3Ref.current,
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.24, ease: 'power2.inOut' },
            0.69,
          );
        }
      }

      // Act 2 copy synchronized to Central Skyline & GPHA Tower
      tl.to(act2CopyRef.current, { opacity: 1, y: 0, duration: 0.14, ease: 'power2.out' }, 0.44)
        .to(act2CopyRef.current, { opacity: 0, y: -32, duration: 0.12, ease: 'power2.in' }, 0.65)
        // Act 3 copy synchronized to Port of Tema & Atlantic Horizon
        .to(act3CopyRef.current, { opacity: 1, y: 0, duration: 0.16, ease: 'power2.out' }, 0.78);
    }, trackRef);

    return () => ctx.revert();
  }, [enableWebGL]);

  return (
    <section
      id="hero"
      ref={trackRef}
      className="relative h-[290vh] w-full bg-[#080B10] text-[#F4F1E9]"
      aria-label="Ghana Big. Tema Bigger. Cinematic 3D Opening"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#080B10]">
        {/* Instant Photographic Base Layer (0ms First Paint + Mobile / Fallback Choreography) */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            enableWebGL && webglReady ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <img
            ref={fallbackFrame1Ref}
            src={MEDIA_ARCHIVE.aerialSakumonoCity.src}
            alt={MEDIA_ARCHIVE.aerialSakumonoCity.alt}
            className="cinema-plate h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080B10]/65 via-[#102A3A]/20 to-[#080B10]/85" />

          {!enableWebGL && (
            <>
              <div ref={fallbackFrame2Ref} className="absolute inset-0 overflow-hidden">
                <img
                  src={MEDIA_ARCHIVE.cityscapeGphaTower.src}
                  alt={MEDIA_ARCHIVE.cityscapeGphaTower.alt}
                  className="cinema-plate h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B10]/85 via-[#102A3A]/25 to-[#080B10]/50" />
              </div>
              <div ref={fallbackFrame3Ref} className="absolute inset-0 overflow-hidden">
                <img
                  src={MEDIA_ARCHIVE.portContainersCranes.src}
                  alt={MEDIA_ARCHIVE.portContainersCranes.alt}
                  className="cinema-plate h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B10]/88 via-[#102A3A]/28 to-[#080B10]/45" />
              </div>
            </>
          )}
        </div>

        {/* Real Three.js WebGL 3D Camera Descent Stage (Desktop & WebGL2/WebGL) */}
        {enableWebGL && (
          <div className="absolute inset-0 z-[2]">
            <Suspense fallback={null}>
              <Hero3DCanvas
                imageUrls={heroUrls}
                scrollProgressRef={scrollProgressRef}
                mouseRef={mouseRef}
                active={inView}
                onReady={() => setWebglReady(true)}
              />
            </Suspense>
          </div>
        )}

        {/* Architectural Perimeter Frame + Prime Meridian Axis Hairline */}
        <div
          className="pointer-events-none absolute inset-4 z-10 border border-[#F4F1E9]/[0.08] sm:inset-7"
          aria-hidden="true"
        />

        {/* ACT 01 — MONUMENTAL DISPLAY OPENING */}
        <div
          className={`pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1540px] flex-col justify-between px-6 pb-20 pt-24 transition-all duration-1000 sm:px-12 sm:pb-20 sm:pt-28 ${
            ready ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <div ref={titleGroupRef} style={{ willChange: 'transform, opacity' }}>
            <div className="flex flex-wrap items-center gap-3 font-mono-spatial text-[10px] uppercase tracking-[0.34em]">
              <span className="inline-block h-[1px] w-8 bg-[#C7A66A]" />
              <span className="text-[#C7A66A]">REPUBLIC OF GHANA · 05°38′N · 00°00′E</span>
              <span className="hidden text-[#A5ADB5] sm:inline">· 26 PLANNED COMMUNITIES</span>
            </div>

            <h1 className="font-display mt-5 text-[clamp(3.1rem,9.6vw,9.4rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-[#F4F1E9] drop-shadow-[0_18px_48px_rgba(8,11,16,0.72)]">
              <span className="block">GHANA BIG.</span>
              <span className="mt-1 block">
                TEMA <span className="font-editorial font-normal italic tracking-[-0.01em] text-[#C7A66A]">BIGGER.</span>
              </span>
            </h1>
          </div>

          <div
            ref={subtitleGroupRef}
            className="pointer-events-auto flex flex-col justify-between gap-8 border-t border-[#F4F1E9]/14 pt-6 md:flex-row md:items-end"
            style={{ willChange: 'transform, opacity' }}
          >
            <div className="max-w-xl">
              <p className="font-editorial text-xl italic text-[#F4F1E9] sm:text-2xl">
                “An immersive journey through the city of Tema, Ghana.”
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A5ADB5]">
                From ancestral Ga fishing settlement Torman to West Africa’s deep-water port,
                industrial powerhouse, and twenty-six numbered communities astride the Greenwich
                Prime Meridian.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBeginDescent}
                className="group inline-flex items-center gap-3 border border-[#C7A66A] bg-[#C7A66A] px-6 py-3.5 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-[#080B10] transition-colors hover:bg-transparent hover:text-[#F4F1E9]"
                data-cursor="SCROLL"
              >
                <span>Begin 3D Descent</span>
                <span className="transition-transform duration-300 group-hover:translate-y-0.5">
                  ↓
                </span>
              </button>
              <button
                type="button"
                onClick={onOpenExplorer}
                className="inline-flex items-center gap-2.5 border border-[#176080]/80 bg-[#102A3A]/70 px-6 py-3.5 font-display text-[11px] font-medium uppercase tracking-[0.22em] text-[#F4F1E9] backdrop-blur-md transition-colors hover:border-[#C7A66A] hover:text-[#C7A66A]"
                data-cursor="3D MAP"
              >
                <span>Explore 3D City</span>
                <span>↗</span>
              </button>
            </div>
          </div>
        </div>

        {/* ACT 02 — REVEALED OVER CENTRAL TEMA SKYLINE & GPHA TOWER */}
        <div
          ref={act2CopyRef}
          className="pointer-events-none absolute inset-x-0 bottom-20 z-20 mx-auto max-w-[1540px] px-6 sm:px-12"
          style={{ willChange: 'transform, opacity' }}
        >
          <p className="font-mono-spatial text-[10px] uppercase tracking-[0.36em] text-[#C7A66A]">
            CENTRAL TEMA · GPHA TOWER · COMMUNITY 1
          </p>
          <h2 className="font-display mt-3 max-w-4xl text-[clamp(2.4rem,6.6vw,6rem)] font-semibold uppercase leading-[0.94] tracking-[-0.03em] text-[#F4F1E9] drop-shadow-[0_12px_36px_rgba(8,11,16,0.75)]">
            A City Built{' '}
            <span className="font-editorial font-normal italic normal-case text-[#C7A66A]">
              on Vision.
            </span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F4F1E9]/82 sm:text-base">
            Shaped by Constantinos Doxiadis, Theodore S. Clerk, Maxwell Fry, and Jane Drew into
            twenty-six numbered communities aligned to sea breezes and Longitude Zero.
          </p>
        </div>

        {/* ACT 03 — REVEALED OVER PORT OF TEMA & GULF OF GUINEA */}
        <div
          ref={act3CopyRef}
          className="pointer-events-none absolute inset-x-0 bottom-20 z-20 mx-auto max-w-[1540px] px-6 sm:px-12"
          style={{ willChange: 'transform, opacity' }}
        >
          <p className="font-mono-spatial text-[10px] uppercase tracking-[0.36em] text-[#C7A66A]">
            PORT OF TEMA · MARITIME GATEWAY TO WEST AFRICA
          </p>
          <h2 className="font-display mt-3 max-w-4xl text-[clamp(2.4rem,6.4vw,5.8rem)] font-semibold uppercase leading-[0.94] tracking-[-0.03em] text-[#F4F1E9] drop-shadow-[0_12px_36px_rgba(8,11,16,0.75)]">
            Where the Ocean Meets{' '}
            <span className="font-editorial font-normal italic normal-case text-[#C7A66A]">
              Ambition.
            </span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F4F1E9]/82 sm:text-base">
            Keep scrolling to glide directly into our live MapLibre 3D satellite flight across the
            deep-water terminal, fishing harbour, communities, and motorway interchange.
          </p>
        </div>

        {/* Minimal Spatial Telemetry Bar */}
        <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 mx-auto flex max-w-[1540px] items-center justify-between px-6 sm:px-12">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 bg-[#C7A66A]" />
            <span className="font-mono-spatial text-[10px] uppercase tracking-[0.26em] text-[#F4F1E9]/75">
              {ACT_LABELS[activeAct]}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden h-[2px] w-32 overflow-hidden bg-[#F4F1E9]/15 sm:block">
              <div
                className="h-full bg-gradient-to-r from-[#176080] to-[#C7A66A] transition-[width] duration-75"
                style={{ width: `${scrubPct}%` }}
              />
            </div>
            <span className="font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#A5ADB5]">
              {enableWebGL ? '3D WEBGL · ' : ''}SCROLL ↓
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
