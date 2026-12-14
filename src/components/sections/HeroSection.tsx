import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEDIA_ARCHIVE } from '../../data/mediaArchive';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
  onBeginDescent: () => void;
}

/**
 * ACT I — THE SHUTTER PORTAL HERO (290vh Sticky-Track Choreographed Scrollytelling)
 * - Opening composition: Monumental split typography ("GHANA BIG." / "TEMA BIGGER.") framing a crisp central cinematic aperture.
 * - Scroll 0% → 38%: Left & right monumental headlines part cleanly outward while the central portal expands to 100% full-bleed across our 4K drone panorama of Greater Tema.
 * - Scroll 38% → 70%: Horizontal shutter curtain wipes seamlessly into Frame 2 (Central Tema Skyline & GPHA Tower) with kinetic masked typography ("A CITY BUILT ON VISION.").
 * - Scroll 70% → 100%: Vertical shutter curtain unveils Frame 3 (Port of Tema & Gulf of Guinea) introducing the 10-chapter descent into Tema.
 */
export function HeroSection({ ready, onBeginDescent }: HeroSectionProps) {
  const trackRef = useRef<HTMLElement>(null);
  const apertureRef = useRef<HTMLDivElement>(null);
  const frame1ImgRef = useRef<HTMLImageElement>(null);
  const frame2WrapRef = useRef<HTMLDivElement>(null);
  const frame2ImgRef = useRef<HTMLImageElement>(null);
  const frame3WrapRef = useRef<HTMLDivElement>(null);
  const frame3ImgRef = useRef<HTMLImageElement>(null);

  const titleLeftRef = useRef<HTMLDivElement>(null);
  const titleRightRef = useRef<HTMLDivElement>(null);
  const introMetaRef = useRef<HTMLDivElement>(null);
  const act2CopyRef = useRef<HTMLDivElement>(null);
  const act3CopyRef = useRef<HTMLDivElement>(null);

  const [activeAct, setActiveAct] = useState(0);
  const [scrubPct, setScrubPct] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      // Set deterministic initial states
      gsap.set(apertureRef.current, {
        clipPath: isMobile ? 'inset(18% 7% 22% 7%)' : 'inset(17% 23% 19% 23%)',
      });
      gsap.set(frame1ImgRef.current, { scale: 1.18 });
      gsap.set(frame2WrapRef.current, { clipPath: 'inset(0% 0% 0% 100%)' });
      gsap.set(frame2ImgRef.current, { scale: 1.16 });
      gsap.set(frame3WrapRef.current, { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(frame3ImgRef.current, { scale: 1.16 });
      gsap.set(act2CopyRef.current, { opacity: 0, y: 42 });
      gsap.set(act3CopyRef.current, { opacity: 0, y: 42 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.65,
          onUpdate: (self) => {
            const p = self.progress;
            setScrubPct(Math.round(p * 100));
            const nextAct = p < 0.36 ? 0 : p < 0.72 ? 1 : 2;
            setActiveAct((prev) => (prev === nextAct ? prev : nextAct));
          },
        },
      });

      // Phase 1 (0 -> 0.36): Split typography parts & aperture opens full-bleed
      tl.to(
        titleLeftRef.current,
        { xPercent: isMobile ? -25 : -42, opacity: 0, duration: 0.32, ease: 'power2.inOut' },
        0,
      )
        .to(
          titleRightRef.current,
          { xPercent: isMobile ? 25 : 42, opacity: 0, duration: 0.32, ease: 'power2.inOut' },
          0,
        )
        .to(introMetaRef.current, { opacity: 0, y: -20, duration: 0.22, ease: 'power1.out' }, 0)
        .to(
          apertureRef.current,
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.36, ease: 'power2.inOut' },
          0,
        )
        .to(frame1ImgRef.current, { scale: 1.0, duration: 0.42, ease: 'none' }, 0)

        // Phase 2 (0.36 -> 0.70): Horizontal shutter curtain reveals Central Tema & GPHA Tower
        .to(
          frame2WrapRef.current,
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.28, ease: 'power2.inOut' },
          0.36,
        )
        .to(frame2ImgRef.current, { scale: 1.0, duration: 0.38, ease: 'none' }, 0.36)
        .to(act2CopyRef.current, { opacity: 1, y: 0, duration: 0.14, ease: 'power2.out' }, 0.46)
        .to(act2CopyRef.current, { opacity: 0, y: -30, duration: 0.12, ease: 'power2.in' }, 0.66)

        // Phase 3 (0.70 -> 1.0): Vertical curtain reveals Port of Tema & Atlantic Horizon
        .to(
          frame3WrapRef.current,
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.26, ease: 'power2.inOut' },
          0.70,
        )
        .to(frame3ImgRef.current, { scale: 1.0, duration: 0.32, ease: 'none' }, 0.70)
        .to(act3CopyRef.current, { opacity: 1, y: 0, duration: 0.16, ease: 'power2.out' }, 0.80);
    }, trackRef);

    return () => ctx.revert();
  }, []);

  const actLabels = [
    '01 · Greater Tema & Sakumono Basin',
    '02 · Central Skyline & GPHA Tower',
    '03 · Port of Tema & Gulf of Guinea',
  ];

  return (
    <section
      id="hero"
      ref={trackRef}
      className="relative h-[285vh] w-full bg-[#07080A] text-[#F3EFE6]"
      aria-label="Ghana Big. Tema Bigger. Cinematic Opening"
    >
      {/* Sticky Full-Viewport Cinema Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#07080A]">
        {/* Architectural Perimeter Frame Hairlines */}
        <div
          className="pointer-events-none absolute inset-5 z-10 border border-[#F3EFE6]/[0.07] sm:inset-8"
          aria-hidden="true"
        />

        {/* Expanding Central Cinema Aperture */}
        <div
          ref={apertureRef}
          className="absolute inset-0 z-10 overflow-hidden bg-[#07080A]"
          style={{ willChange: 'clip-path' }}
        >
          {/* FRAME 1: 4K Sweeping Drone Panorama of Greater Tema */}
          <img
            ref={frame1ImgRef}
            src={MEDIA_ARCHIVE.aerialSakumonoCity.src}
            alt={MEDIA_ARCHIVE.aerialSakumonoCity.alt}
            className="cinema-plate h-full w-full object-cover"
            style={{ willChange: 'transform' }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07080A]/55 via-[#07080A]/20 to-[#07080A]/70" />

          {/* FRAME 2: Horizontal Curtain Wipe -> Central Tema Skyline & GPHA Tower */}
          <div
            ref={frame2WrapRef}
            className="absolute inset-0 overflow-hidden"
            style={{ willChange: 'clip-path' }}
          >
            <img
              ref={frame2ImgRef}
              src={MEDIA_ARCHIVE.cityscapeGphaTower.src}
              alt={MEDIA_ARCHIVE.cityscapeGphaTower.alt}
              className="cinema-plate h-full w-full object-cover"
              style={{ willChange: 'transform' }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080A]/80 via-[#07080A]/25 to-[#07080A]/45" />
          </div>

          {/* FRAME 3: Vertical Curtain Wipe -> Port of Tema Containers & Cranes */}
          <div
            ref={frame3WrapRef}
            className="absolute inset-0 overflow-hidden"
            style={{ willChange: 'clip-path' }}
          >
            <img
              ref={frame3ImgRef}
              src={MEDIA_ARCHIVE.portContainersCranes.src}
              alt={MEDIA_ARCHIVE.portContainersCranes.alt}
              className="cinema-plate h-full w-full object-cover"
              style={{ willChange: 'transform' }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080A]/85 via-[#07080A]/30 to-[#07080A]/45" />
          </div>
        </div>

        {/* ACT 01 — OPENING MONUMENTAL SPLIT TYPOGRAPHY */}
        <div
          className={`pointer-events-none absolute inset-0 z-20 flex flex-col justify-between px-6 py-24 transition-all duration-1000 sm:px-12 sm:py-24 ${
            ready ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          {/* Top-Left Monumental Headline */}
          <div ref={titleLeftRef} style={{ willChange: 'transform, opacity' }}>
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.38em] text-[#C8A26A]">
              REPUBLIC OF GHANA · 05°38′N · 00°00′E
            </p>
            <h1 className="font-editorial mt-2 text-[clamp(3.6rem,10.5vw,10.2rem)] font-light leading-[0.86] tracking-[-0.025em] text-[#F3EFE6] drop-shadow-[0_12px_36px_rgba(0,0,0,0.65)]">
              GHANA BIG.
            </h1>
          </div>

          {/* Bottom-Right Counterweight Headline + Opening Statement */}
          <div className="flex flex-col items-end justify-between gap-6 md:flex-row md:items-end">
            <div
              ref={introMetaRef}
              className="pointer-events-auto max-w-md"
              style={{ willChange: 'transform, opacity' }}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-[#C8A26A]">
                AN IMMERSIVE JOURNEY THROUGH TEMA, GHANA
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#F3EFE6]/82">
                From its historic roots as a Ga fishing settlement to its rise as West Africa’s
                deep-water maritime and planned industrial city, scroll to descend across every
                district of Tema.
              </p>
              <button
                type="button"
                onClick={onBeginDescent}
                className="group mt-5 inline-flex items-center gap-3 border-b border-[#C8A26A]/70 pb-1.5 font-mono-spatial text-[10px] uppercase tracking-[0.28em] text-[#F3EFE6] transition-colors hover:border-[#F3EFE6] hover:text-[#C8A26A]"
                data-cursor="SCROLL"
              >
                <span>Begin Aerial Descent</span>
                <span className="transition-transform duration-300 group-hover:translate-y-0.5">
                  ↓
                </span>
              </button>
            </div>

            <div
              ref={titleRightRef}
              className="text-right"
              style={{ willChange: 'transform, opacity' }}
            >
              <p className="font-editorial italic text-[clamp(3.6rem,10.5vw,10.2rem)] font-light leading-[0.86] tracking-[-0.025em] text-[#F3EFE6] drop-shadow-[0_12px_36px_rgba(0,0,0,0.7)]">
                TEMA <span className="text-[#C8A26A]">BIGGER.</span>
              </p>
            </div>
          </div>
        </div>

        {/* ACT 02 — REVEALED OVER CENTRAL TEMA SKYLINE */}
        <div
          ref={act2CopyRef}
          className="pointer-events-none absolute inset-x-0 bottom-20 z-20 mx-auto max-w-[1440px] px-6 sm:px-12"
          style={{ willChange: 'transform, opacity' }}
        >
          <p className="font-mono-spatial text-[10px] uppercase tracking-[0.36em] text-[#C8A26A]">
            CENTRAL TEMA · GPHA TOWER · COMMUNITY 1
          </p>
          <h2 className="font-editorial mt-3 max-w-4xl text-[clamp(2.8rem,7.5vw,6.8rem)] font-light leading-[0.94] text-[#F3EFE6] drop-shadow-[0_10px_30px_rgba(0,0,0,0.65)]">
            A City Built <span className="italic">on Vision.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F3EFE6]/84 sm:text-base">
            Shaped by Constantinos Doxiadis, Theodore S. Clerk, Maxwell Fry, and Jane Drew into
            twenty-six numbered communities directly astride the Greenwich Prime Meridian.
          </p>
        </div>

        {/* ACT 03 — REVEALED OVER PORT OF TEMA & GULF OF GUINEA */}
        <div
          ref={act3CopyRef}
          className="pointer-events-none absolute inset-x-0 bottom-20 z-20 mx-auto max-w-[1440px] px-6 sm:px-12"
          style={{ willChange: 'transform, opacity' }}
        >
          <p className="font-mono-spatial text-[10px] uppercase tracking-[0.36em] text-[#C8A26A]">
            PORT OF TEMA · MARITIME GATEWAY TO WEST AFRICA
          </p>
          <h2 className="font-editorial mt-3 max-w-4xl text-[clamp(2.6rem,7vw,6.4rem)] font-light leading-[0.95] text-[#F3EFE6] drop-shadow-[0_10px_30px_rgba(0,0,0,0.7)]">
            Where the Ocean Meets <span className="italic text-[#C8A26A]">Ambition.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F3EFE6]/84 sm:text-base">
            Continue scrolling to transition directly into a live 3D satellite camera flight across
            the breakwaters, fishing harbour, communities, and motorway interchange.
          </p>
        </div>

        {/* Whisper-Minimal Bottom Scrub Telemetry */}
        <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 mx-auto flex max-w-[1440px] items-center justify-between px-6 sm:px-12">
          <span className="font-mono-spatial text-[10px] uppercase tracking-[0.26em] text-[#F3EFE6]/70">
            {actLabels[activeAct]}
          </span>
          <div className="flex items-center gap-4">
            <div className="hidden h-[1px] w-28 overflow-hidden bg-[#F3EFE6]/20 sm:block">
              <div
                className="h-full bg-[#C8A26A] transition-[width] duration-75"
                style={{ width: `${scrubPct}%` }}
              />
            </div>
            <span className="font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#F3EFE6]/65">
              Scroll ↓
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
