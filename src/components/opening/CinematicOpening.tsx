import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FloatingNav, ScrollIndicator, type NavItem } from '@/components/ui';
import { getHeroOpeningMedia } from '@/data/media/media.registry';
import { useAudioEngine } from '@/hooks/useAudioEngine';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useExperienceStore } from '@/state/useExperienceStore';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_OPENING_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Opening', to: '/', sectionId: 'opening' },
];

export interface CinematicOpeningProps {
  navItems?: readonly NavItem[];
  activeNavId?: string;
  onSelectNavSection?: (sectionId: string) => void;
  /** When true, omits the standalone bottom threshold so the next chapter begins seamlessly beneath #opening. */
  hasContinuation?: boolean;
}

/**
 * STAGE 3 — THE CINEMATIC OPENING EXPERIENCE
 *
 * Five choreographed opening scenes (Scenes 1–5) transitioning seamlessly into
 * natural, bidirectional GSAP ScrollTrigger + Lenis camera push-in:
 *   Scene 1: Complete Darkness (#050B14) + subtle non-autoplaying sound invitation
 *   Scene 2: First Light (restrained Electric Cyan horizon illumination + Prime Meridian hairline)
 *   Scene 3: The City Reveal (authentic verified aerial Tema photograph, zero substitutes)
 *   Scene 4: Title Reveal ("GHANA BIG." -> "TEMA Bigger." masked architectural rises)
 *   Scene 5: The Invitation (minimal floating navigation + scroll indicator)
 *
 * Entrance layers and ScrollTrigger scrub layers are strictly separated on nested DOM nodes
 * so timelines never compete, and scrolling backwards reverses camera & copy cleanly 1:1.
 */
export function CinematicOpening({
  navItems = DEFAULT_OPENING_NAV_ITEMS,
  activeNavId = 'opening',
  onSelectNavSection,
  hasContinuation = false,
}: CinematicOpeningProps) {
  const reducedMotion = useReducedMotion();
  const { status: audioStatus } = useAudioEngine();
  const audioEnabled = useExperienceStore((state) => state.audioEnabled);
  const toggleAudioByUser = useExperienceStore((state) => state.toggleAudioByUser);

  const heroMedia = getHeroOpeningMedia();

  const [revealPhase, setRevealPhase] = useState<
    'darkness' | 'first-light' | 'city-reveal' | 'title-reveal' | 'ready'
  >(() => (reducedMotion ? 'ready' : 'darkness'));
  const [scrollDepthPct, setScrollDepthPct] = useState(0);

  const trackRef = useRef<HTMLElement>(null);

  // Entrance timeline refs (one-shot choreographed arrival — never mutated by ScrollTrigger)
  const darknessDotRef = useRef<HTMLDivElement>(null);
  const soundInviteRef = useRef<HTMLDivElement>(null);
  const firstLightRef = useRef<HTMLDivElement>(null);
  const meridianLineRef = useRef<HTMLDivElement>(null);
  const cityRevealRef = useRef<HTMLDivElement>(null);
  const titleLine1Ref = useRef<HTMLSpanElement>(null);
  const titleLine2Ref = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const navWrapRef = useRef<HTMLDivElement>(null);
  const invitationWrapRef = useRef<HTMLDivElement>(null);
  const attributionRef = useRef<HTMLDivElement>(null);
  const statusRightRef = useRef<HTMLDivElement>(null);

  // Scroll-scrubbed refs (dedicated wrappers — bidirectional 0 -> 1 -> 0 with Lenis + ScrollTrigger)
  const scrollCameraRef = useRef<HTMLDivElement>(null);
  const scrollLightRef = useRef<HTMLDivElement>(null);
  const scrollVignetteRef = useRef<HTMLDivElement>(null);
  const scrollTitleWrapRef = useRef<HTMLDivElement>(null);
  const scrollInviteFadeRef = useRef<HTMLDivElement>(null);
  const scrollContinueRef = useRef<HTMLDivElement>(null);

  // Subtle desktop fine-pointer parallax layer
  const parallaxRef = useRef<HTMLDivElement>(null);

  // 1. Choreographed 5-Scene Opening Timeline (bypassed immediately on prefers-reduced-motion)
  useEffect(() => {
    if (reducedMotion) {
      setRevealPhase('ready');
      return;
    }

    const ctx = gsap.context(() => {
      // Deterministic Scene 1 initial state (Complete Darkness)
      gsap.set(darknessDotRef.current, { opacity: 0.9, scale: 1 });
      gsap.set(soundInviteRef.current, { opacity: 0, y: 8 });
      gsap.set(firstLightRef.current, { opacity: 0, scaleX: 0.55 });
      gsap.set(meridianLineRef.current, { scaleY: 0, opacity: 0 });
      gsap.set(cityRevealRef.current, {
        opacity: 0,
        scale: 1.09,
        clipPath: 'inset(10% 0% 10% 0%)',
      });
      gsap.set(titleLine1Ref.current, { yPercent: 112, opacity: 0 });
      gsap.set(titleLine2Ref.current, { yPercent: 112, opacity: 0 });
      gsap.set(subtitleRef.current, { y: 14, opacity: 0 });
      gsap.set(navWrapRef.current, { opacity: 0 });
      gsap.set(invitationWrapRef.current, { y: 14, opacity: 0 });
      gsap.set([attributionRef.current, statusRightRef.current], { opacity: 0 });

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      // SCENE 1 — Complete Darkness + subtle sound invitation (0.0s -> 0.85s)
      tl.to(soundInviteRef.current, { opacity: 0.85, y: 0, duration: 0.65 }, 0.18)

        // SCENE 2 — First Light: restrained Electric Cyan atmospheric horizon sweep (0.78s -> 1.75s)
        .call(() => setRevealPhase('first-light'), undefined, 0.78)
        .to(darknessDotRef.current, { opacity: 0, scale: 0.4, duration: 0.5 }, 0.82)
        .to(
          firstLightRef.current,
          { opacity: 0.34, scaleX: 1, duration: 1.05, ease: 'power2.inOut' },
          0.78,
        )
        .to(
          meridianLineRef.current,
          { scaleY: 1, opacity: 0.24, duration: 1.0, ease: 'power2.inOut' },
          0.86,
        )

        // SCENE 3 — The City Reveal: authentic Tema aerial emerges cleanly (1.35s -> 3.05s)
        .call(() => setRevealPhase('city-reveal'), undefined, 1.35)
        .to(soundInviteRef.current, { opacity: 0, y: -6, duration: 0.55 }, 1.45)
        .set(soundInviteRef.current, { pointerEvents: 'none', visibility: 'hidden' }, 2.05)
        .to(
          cityRevealRef.current,
          {
            opacity: 1,
            scale: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.65,
            ease: 'power3.inOut',
          },
          1.35,
        )
        .to(firstLightRef.current, { opacity: 0.14, duration: 1.2 }, 1.95)
        .to(meridianLineRef.current, { opacity: 0.12, duration: 1.1 }, 2.1)

        // SCENE 4 — Title Reveal: two-beat monumental choreography (2.30s -> 3.65s)
        .call(() => setRevealPhase('title-reveal'), undefined, 2.3)
        .to(
          titleLine1Ref.current,
          { yPercent: 0, opacity: 1, duration: 0.95, ease: 'expo.out' },
          2.3,
        )
        .to(
          titleLine2Ref.current,
          { yPercent: 0, opacity: 1, duration: 1.0, ease: 'expo.out' },
          2.72,
        )
        .to(subtitleRef.current, { y: 0, opacity: 1, duration: 0.75 }, 3.15)

        // SCENE 5 — The Invitation: floating nav, scroll cue & transparent attribution (3.40s -> 4.15s)
        .to(navWrapRef.current, { opacity: 1, duration: 0.85, ease: 'power2.out' }, 3.4)
        .to(invitationWrapRef.current, { y: 0, opacity: 1, duration: 0.75 }, 3.55)
        .to([attributionRef.current, statusRightRef.current], { opacity: 1, duration: 0.65 }, 3.65)
        .call(() => setRevealPhase('ready'), undefined, 4.05);
    }, trackRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // 2. Smooth Bidirectional ScrollTrigger Camera Push-In & Transition (Synced with Lenis)
  useEffect(() => {
    const track = trackRef.current;
    if (!track || reducedMotion) return;

    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      gsap.set(scrollContinueRef.current, { opacity: 0, y: 28 });

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.75,
          onUpdate: (self) => {
            setScrollDepthPct(Math.round(self.progress * 100));
          },
        },
      });

      // Camera pushes gently into Tema's aerial basin (lighter scale delta on mobile for GPU smoothness)
      scrollTl
        .fromTo(
          scrollCameraRef.current,
          { scale: 1, yPercent: 0 },
          {
            scale: isMobile ? 1.07 : 1.13,
            yPercent: isMobile ? -2 : -3.5,
            ease: 'none',
            duration: 1,
          },
          0,
        )
        // Subtle First-Light atmospheric shift with altitude descent
        .fromTo(
          scrollLightRef.current,
          { yPercent: 0, opacity: 1 },
          { yPercent: -16, opacity: 0.55, ease: 'none', duration: 1 },
          0,
        )
        // Progressive edge darkening to frame continuation statement clearly
        .fromTo(
          scrollVignetteRef.current,
          { opacity: 0.72 },
          { opacity: 0.96, ease: 'none', duration: 1 },
          0,
        )
        // Scroll indicator departs gracefully on first downward scroll
        .to(scrollInviteFadeRef.current, { opacity: 0, y: 12, ease: 'power1.out', duration: 0.22 }, 0.02)
        // Opening title glides calmly upward as camera descends
        .to(
          scrollTitleWrapRef.current,
          { y: isMobile ? -36 : -54, opacity: 0, ease: 'power2.inOut', duration: 0.44 },
          0.08,
        )
        // Understated continuation statement emerges smoothly on descent (reverses cleanly on scroll up)
        .to(
          scrollContinueRef.current,
          { opacity: 1, y: 0, ease: 'power2.out', duration: 0.32 },
          0.54,
        );
    }, trackRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // 3. Restrained Desktop-Only Mouse Parallax (zero effect on touch devices or reduced-motion)
  useEffect(() => {
    if (reducedMotion || !parallaxRef.current) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    const xTo = gsap.quickTo(parallaxRef.current, 'x', { duration: 0.9, ease: 'power3.out' });
    const yTo = gsap.quickTo(parallaxRef.current, 'y', { duration: 0.9, ease: 'power3.out' });

    const handleMove = (event: MouseEvent) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      xTo(-nx * 14);
      yTo(-ny * 10);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [reducedMotion]);

  const handleScrollIntoCity = () => {
    const track = trackRef.current;
    if (reducedMotion || !track) {
      const target =
        document.getElementById('the-descent') ?? document.getElementById('opening-threshold');
      target?.scrollIntoView({ behavior: 'auto' });
      return;
    }
    const descentTargetY = Math.round(window.innerHeight * 0.92);
    window.scrollTo({ top: descentTargetY, behavior: 'smooth' });
  };

  const handleReturnToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const handleNavSection = (sectionId: string) => {
    if (onSelectNavSection) {
      onSelectNavSection(sectionId);
      return;
    }
    handleReturnToTop();
  };

  return (
    <div className="relative w-full overflow-x-clip bg-[#050B14] text-[#EAF4FA]">
      {/* Scene 5 Minimal Floating Navigation (transparent, Electric Cyan active state, visible sound toggle) */}
      <div ref={navWrapRef} className="relative z-50">
        <FloatingNav
          items={navItems}
          activeId={activeNavId}
          onSelectSection={handleNavSection}
          mode="fixed"
        />
      </div>

      {/* =====================================================================
          CINEMATIC OPENING TRACK (200svh natural sticky descent; 100svh static on reduced-motion)
         ===================================================================== */}
      <section
        id="opening"
        ref={trackRef}
        data-opening-phase={revealPhase}
        aria-label="GHANA BIG. TEMA BIGGER. Cinematic Opening"
        className={`relative w-full bg-[#050B14] ${
          reducedMotion ? 'h-[100svh]' : 'h-[200svh]'
        }`}
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#050B14]">
          {/* SCENE 1 — Minimal Darkness Beacon & Non-Autoplaying Atmospheric Sound Invitation */}
          {!reducedMotion && (
            <>
              <div
                ref={darknessDotRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 z-30 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 bg-[#19D8F2] shadow-[0_0_16px_rgba(25,216,242,0.85)]"
              />
              <div
                ref={soundInviteRef}
                className="absolute inset-x-0 bottom-14 z-30 flex justify-center px-6"
              >
                <button
                  type="button"
                  onClick={toggleAudioByUser}
                  className="inline-flex cursor-pointer items-center gap-3 border border-[#7892A8]/25 bg-[#050B14]/75 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#7892A8] transition-colors hover:border-[#19D8F2] hover:text-[#EAF4FA]"
                >
                  <span className="h-1.5 w-1.5 bg-[#19D8F2]" />
                  <span>
                    {audioEnabled ? 'Ambient Sound Armed' : 'Best Experienced With Sound · Off'}
                  </span>
                </button>
              </div>
            </>
          )}

          {/* SCENE 3 — AUTHENTIC AERIAL PHOTOGRAPH OF TEMA, GHANA (Zero Substitutes) */}
          <div
            ref={scrollCameraRef}
            data-scroll-camera="true"
            className="absolute inset-0"
            style={{ willChange: 'transform' }}
          >
            <div ref={parallaxRef} className="absolute -inset-3" style={{ willChange: 'transform' }}>
              <div
                ref={cityRevealRef}
                data-city-reveal="true"
                className="relative h-full w-full overflow-hidden bg-[#050B14]"
                style={{ willChange: 'transform, opacity, clip-path' }}
              >
                {heroMedia ? (
                  <img
                    src={heroMedia.path}
                    alt={heroMedia.alt}
                    loading="eager"
                    decoding="async"
                    className="photo-grade-aerial h-full w-full object-cover object-[50%_46%]"
                  />
                ) : (
                  /* Strict Integrity Fallback: Never fabricates Tema imagery */
                  <div className="flex h-full w-full items-center justify-center bg-[#081522] px-6 text-center">
                    <div className="max-w-lg border border-[#7892A8]/35 bg-[#050B14]/85 p-8">
                      <p className="type-label text-[#19D8F2]">
                        TEMPORARY MEDIA SLOT · VERIFIED TEMA AERIAL REQUIRED
                      </p>
                      <p className="mt-3 text-sm text-[#7892A8]">
                        Awaiting geographically verified aerial photograph of Tema, Ghana in{' '}
                        <code>public/media/photography/aerial-drone/</code>.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Cinematic Dark Atmospheric Scrims (Preserves Horizon Openness + High-Contrast Type) */}
          <div
            ref={scrollVignetteRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050B14]/82 via-[#050B14]/22 to-[#050B14]"
            style={{ opacity: 0.72 }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_34%,rgba(5,11,20,0.68)_100%)]"
          />

          {/* SCENE 2 — FIRST LIGHT: Restrained Electric Cyan Horizon Illumination & Meridian Line */}
          <div
            ref={scrollLightRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{ willChange: 'transform, opacity' }}
          >
            <div
              ref={firstLightRef}
              data-first-light="true"
              className="absolute inset-x-0 top-[46%] h-64 -translate-y-1/2 bg-[radial-gradient(60%_50%_at_50%_50%,rgba(25,216,242,0.34)_0%,rgba(8,21,34,0.22)_55%,transparent_100%)] blur-2xl"
              style={{ opacity: reducedMotion ? 0.12 : 0 }}
            />
            <div
              ref={meridianLineRef}
              className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 origin-top bg-gradient-to-b from-transparent via-[#19D8F2] to-transparent"
              style={{ opacity: reducedMotion ? 0.12 : 0 }}
            />
          </div>

          {/* Subtle Analog Cinema Grain */}
          <div className="surface-grain absolute inset-0" aria-hidden="true" />

          {/* SCENE 4 — MONUMENTAL TWO-BEAT TITLE REVEAL */}
          <div
            ref={scrollTitleWrapRef}
            className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[1440px] flex-col items-center justify-center px-5 text-center sm:px-12"
            style={{ willChange: 'transform, opacity' }}
          >
            <h1 className="type-display flex flex-col items-center text-[clamp(1.72rem,7.8vw,6.2rem)] sm:text-[clamp(2.6rem,6.2vw,6.2rem)] text-[#EAF4FA] drop-shadow-[0_14px_44px_rgba(5,11,20,0.85)]">
              <span className="block overflow-hidden py-1">
                <span
                  ref={titleLine1Ref}
                  className="block whitespace-nowrap"
                  style={{ willChange: 'transform, opacity' }}
                >
                  GHANA BIG.
                </span>
              </span>
              <span className="block overflow-hidden py-1">
                <span
                  ref={titleLine2Ref}
                  className="block whitespace-nowrap"
                  style={{ willChange: 'transform, opacity' }}
                >
                  TEMA{' '}
                  <span className="font-editorial font-normal italic normal-case tracking-[-0.01em] text-[#19D8F2]">
                    Bigger.
                  </span>
                </span>
              </span>
            </h1>

            <p
              ref={subtitleRef}
              className="mt-5 font-mono text-[10px] uppercase tracking-[0.34em] text-[#EAF4FA]/78 sm:mt-6 sm:text-[11px]"
              style={{ willChange: 'transform, opacity' }}
            >
              Tema, Ghana · 5.6°N · 0.0°
            </p>
          </div>

          {/* SCROLL CONTINUATION STATEMENT (Revealed smoothly during downward descent; reverses cleanly on scroll up) */}
          {!reducedMotion && (
            <div
              ref={scrollContinueRef}
              data-scroll-continue="true"
              className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-3xl flex-col items-center justify-center px-6 text-center"
              style={{ opacity: 0, willChange: 'transform, opacity' }}
            >
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.34em] text-[#19D8F2] drop-shadow-[0_2px_12px_rgba(5,11,20,0.95)]">
                Descending Into Tema · {String(scrollDepthPct).padStart(2, '0')}%
              </span>
              <p className="font-editorial mt-4 text-3xl italic leading-[1.15] text-[#EAF4FA] drop-shadow-[0_8px_28px_rgba(5,11,20,0.9)] sm:text-5xl">
                A planned coastal metropolis — poised between the Gulf of Guinea and West Africa’s
                horizon.
              </p>
            </div>
          )}

          {/* SCENE 5 — BOTTOM INVITATION & AUTHENTIC PHOTO PROVENANCE */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto flex max-w-[1440px] items-end justify-between gap-4 px-5 pb-6 sm:px-12 sm:pb-8">
            {/* Quiet Transparent Source Provenance */}
            <div
              ref={attributionRef}
              className="hidden max-w-xs font-mono text-[9px] uppercase leading-relaxed tracking-[0.2em] text-[#7892A8] md:block"
            >
              {heroMedia && (
                <>
                  <p className="text-[#EAF4FA]/70">{heroMedia.locationLabel}</p>
                  <p>
                    Photo: {heroMedia.photographer} · {heroMedia.license.licenseName}
                  </p>
                </>
              )}
            </div>

            {/* Minimal Centered Scroll Invitation */}
            <div
              ref={invitationWrapRef}
              className="pointer-events-auto mx-auto md:mx-0"
              style={{ willChange: 'transform, opacity' }}
            >
              <div ref={scrollInviteFadeRef} style={{ willChange: 'transform, opacity' }}>
                <ScrollIndicator label="Scroll to Enter" onClick={handleScrollIntoCity} />
              </div>
            </div>

            {/* Quiet Audio Status & Regional Location on Right (Desktop) */}
            <div
              ref={statusRightRef}
              className="hidden max-w-xs text-right font-mono text-[9px] uppercase leading-relaxed tracking-[0.2em] text-[#7892A8] md:block"
            >
              <p>
                Audio:{' '}
                <span className={audioEnabled ? 'text-[#19D8F2]' : 'text-[#7892A8]'}>
                  {audioStatus === 'standby_no_licensed_tracks'
                    ? 'Standby'
                    : audioEnabled
                      ? 'Active'
                      : 'Off'}
                </span>
              </p>
              <p>Greater Accra Region · Ghana</p>
            </div>
          </div>
        </div>
      </section>

      {/* Standalone continuation floor rendered only when no chapter follows #opening */}
      {!hasContinuation && (
        <section
          id="opening-threshold"
          aria-label="Opening Sequence Continuation"
          className="relative flex min-h-[44svh] w-full flex-col items-center justify-center bg-[#050B14] px-6 py-20 text-center"
        >
          <span
            className="h-8 w-px bg-gradient-to-b from-[#19D8F2]/70 to-transparent"
            aria-hidden="true"
          />
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.34em] text-[#19D8F2]">
            Tema, Ghana · Gulf of Guinea
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#7892A8]">
            The opening descent concludes here. Scroll upward to return through the aerial horizon.
          </p>
          <button
            type="button"
            onClick={handleReturnToTop}
            className="mt-7 cursor-pointer border-b border-[#7892A8]/45 pb-1 font-mono text-[10px] uppercase tracking-[0.24em] text-[#EAF4FA] transition-colors hover:border-[#19D8F2] hover:text-[#19D8F2]"
          >
            Return to Opening ↑
          </button>
        </section>
      )}
    </div>
  );
}
