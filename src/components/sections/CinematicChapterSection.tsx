import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { CinematicChapter } from '../../data/chapters10';
import { MEDIA_ARCHIVE, type ArchivePhoto } from '../../data/mediaArchive';
import { experienceState } from '../../state/experienceStore';

const ThreePhotoCorridor = lazy(() =>
  import('../three/ThreePhotoCorridor').then((m) => ({ default: m.ThreePhotoCorridor })),
);

gsap.registerPlugin(ScrollTrigger);

interface CinematicChapterSectionProps {
  chapter: CinematicChapter;
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
}

const THEME_STYLES = {
  obsidian: {
    bg: 'bg-[#080B10]',
    text: 'text-[#F4F1E9]',
    muted: 'text-[#A5ADB5]',
    body: 'text-[#F4F1E9]/78',
    accent: 'text-[#C7A66A]',
    border: 'border-[#F4F1E9]/12',
    surface: 'bg-[#102A3A]/55',
    quoteBorder: 'border-[#C7A66A]/65',
  },
  ivory: {
    bg: 'bg-[#F4F1E9]',
    text: 'text-[#080B10]',
    muted: 'text-[#4E5963]',
    body: 'text-[#080B10]/78',
    accent: 'text-[#176080]',
    border: 'border-[#080B10]/14',
    surface: 'bg-[#E9E4D8]',
    quoteBorder: 'border-[#176080]/60',
  },
  slate: {
    bg: 'bg-deep-ocean-surface',
    text: 'text-[#F4F1E9]',
    muted: 'text-[#A5ADB5]',
    body: 'text-[#F4F1E9]/80',
    accent: 'text-[#C7A66A]',
    border: 'border-[#176080]/38',
    surface: 'bg-[#102A3A]/80',
    quoteBorder: 'border-[#C7A66A]/65',
  },
};

function ChapterHeaderBand({
  chapter,
  theme,
}: {
  chapter: CinematicChapter;
  theme: (typeof THEME_STYLES)['obsidian'];
}) {
  return (
    <div className="mx-auto max-w-[1480px] px-6 pb-14 pt-24 sm:px-12 sm:pb-20 sm:pt-32">
      <div className={`flex flex-wrap items-center justify-between gap-4 border-b pb-5 ${theme.border}`}>
        <span className={`font-mono-spatial text-[10px] uppercase tracking-[0.34em] ${theme.accent}`}>
          {chapter.eyebrow}
        </span>
        <span className={`font-mono-spatial text-[10px] uppercase tracking-[0.26em] ${theme.muted}`}>
          {chapter.coordinates}
        </span>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <div className="flex items-baseline gap-4 sm:gap-6">
            <span className={`font-display text-3xl font-bold tracking-tight opacity-25 sm:text-5xl ${theme.text}`}>
              {chapter.number}
            </span>
            <h2 className={`font-display text-[clamp(2.4rem,6.2vw,5.6rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] ${theme.text}`}>
              {chapter.title}
            </h2>
          </div>
          <p className={`font-editorial mt-5 text-2xl italic leading-snug sm:text-3xl ${theme.muted}`}>
            {chapter.subtitle}
          </p>
        </div>

        <div className="lg:col-span-5">
          <p className={`text-base font-normal leading-relaxed sm:text-lg ${theme.text}`}>
            {chapter.lead}
          </p>
        </div>
      </div>

      {/* Editorial Narrative & Verified Metrics Strip */}
      <div className={`mt-14 grid gap-10 border-t pt-10 lg:grid-cols-12 ${theme.border}`}>
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
          {chapter.paragraphs.map((p, idx) => (
            <p key={idx} className={`text-sm font-light leading-[1.85] ${theme.body}`}>
              {p}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 lg:col-span-5">
          {chapter.metrics.map((m) => (
            <div key={m.label} className={`border-l pl-4 ${theme.border}`}>
              <p className={`font-editorial text-2xl font-light sm:text-3xl ${theme.text}`}>
                {m.value}
              </p>
              <p className={`mt-1 font-mono-spatial text-[9px] uppercase tracking-[0.2em] ${theme.accent}`}>
                {m.label}
              </p>
              <p className={`mt-1 text-[11px] leading-snug ${theme.muted}`}>{m.source}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * MECHANIC 1: SHUTTER-CURTAIN PINNED MULTI-FRAME CINEMA STAGE
 * Scrolling physically wipes edge-to-edge across 3–4 full-bleed Tema photographs
 * using alternating vertical/horizontal clip-path shutters + counter-scale Ken Burns zoom.
 */
function ShutterCurtainChapter({
  chapter,
  photos,
  theme,
  onInspectPhoto,
}: {
  chapter: CinematicChapter;
  photos: ArchivePhoto[];
  theme: (typeof THEME_STYLES)['obsidian'];
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || photos.length < 2) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const steps = photos.length - 1;
      // Base frame subtle zoom
      if (imgRefs.current[0]) {
        gsap.set(imgRefs.current[0], { scale: 1.12 });
      }
      for (let i = 1; i < photos.length; i++) {
        const layer = layerRefs.current[i];
        const img = imgRefs.current[i];
        if (!layer) continue;
        // Alternate horizontal & vertical architectural shutters
        const initialClip =
          i % 2 === 1 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 0% 100%)';
        gsap.set(layer, { clipPath: initialClip });
        if (img) gsap.set(img, { scale: 1.14 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          onUpdate: (self) => {
            const idx = Math.min(photos.length - 1, Math.floor(self.progress * photos.length * 0.999));
            setActiveIndex((prev) => (prev === idx ? prev : idx));
          },
        },
      });

      if (imgRefs.current[0]) {
        tl.to(imgRefs.current[0], { scale: 1.0, duration: 1 / steps, ease: 'none' }, 0);
      }

      for (let i = 1; i < photos.length; i++) {
        const layer = layerRefs.current[i];
        const img = imgRefs.current[i];
        const segStart = (i - 1) / steps;
        const segDur = 1 / steps;
        if (layer) {
          tl.to(
            layer,
            { clipPath: 'inset(0% 0% 0% 0%)', duration: segDur * 0.85, ease: 'power2.inOut' },
            segStart,
          );
        }
        if (img) {
          tl.to(img, { scale: 1.0, duration: segDur, ease: 'none' }, segStart);
        }
      }
    }, trackRef);

    return () => ctx.revert();
  }, [photos]);

  const activePhoto = photos[activeIndex] ?? photos[0];
  const activeHeadline = chapter.frameHeadlines[activeIndex] ?? activePhoto?.title ?? '';

  return (
    <section id={chapter.id} className={`relative ${theme.bg} ${theme.text}`}>
      <ChapterHeaderBand chapter={chapter} theme={theme} />

      {/* Tall Sticky-Track Shutter Stage */}
      <div
        ref={trackRef}
        className="relative w-full"
        style={{ height: `${Math.max(220, photos.length * 88)}vh` }}
      >
        <div
          className="sticky top-0 h-screen w-full cursor-pointer overflow-hidden bg-[#080B10]"
          onClick={() => activePhoto && onInspectPhoto(activePhoto, photos)}
          data-cursor="VIEW"
        >
          {photos.map((photo, idx) => (
            <div
              key={photo.id}
              ref={(el) => {
                layerRefs.current[idx] = el;
              }}
              className="absolute inset-0 overflow-hidden"
              style={{ zIndex: idx + 1, willChange: 'clip-path' }}
            >
              <img
                ref={(el) => {
                  imgRefs.current[idx] = el;
                }}
                src={photo.src}
                alt={photo.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className={
                  photo.medium === 'aerial-plate'
                    ? 'cinema-plate-aerial h-full w-full object-cover'
                    : 'cinema-plate h-full w-full object-cover'
                }
                style={{ willChange: 'transform' }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B10]/82 via-transparent to-[#080B10]/30" />
            </div>
          ))}

          {/* Synchronized Minimal Editorial Caption Bar */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto flex max-w-[1440px] flex-col justify-between gap-5 px-6 pb-10 sm:flex-row sm:items-end sm:px-12 sm:pb-14">
            <div key={activePhoto?.id} className="max-w-2xl">
              <p className="font-mono-spatial text-[10px] uppercase tracking-[0.3em] text-[#C7A66A]">
                PLATE {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')} · {activePhoto?.locationLabel}
              </p>
              <h3 className="font-editorial mt-2 text-2xl font-light leading-tight text-[#F4F1E9] drop-shadow-[0_4px_20px_rgba(0,0,0,0.7)] sm:text-4xl">
                {activeHeadline}
              </h3>
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#F4F1E9]/76 sm:text-sm">
                {activePhoto?.caption}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {photos.map((p, idx) => (
                <span
                  key={p.id}
                  className={`block h-[2px] transition-all duration-300 ${
                    idx === activeIndex ? 'w-10 bg-[#C7A66A]' : 'w-4 bg-[#F4F1E9]/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Chapter Pull Quote */}
      <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-12 sm:py-24">
        <blockquote className={`max-w-3xl border-l pl-6 sm:pl-10 ${theme.quoteBorder}`}>
          <p className={`font-editorial text-2xl italic font-light leading-snug sm:text-4xl ${theme.text}`}>
            “{chapter.quote.text}”
          </p>
          <footer className={`mt-4 font-mono-spatial text-[10px] uppercase tracking-[0.28em] ${theme.muted}`}>
            — {chapter.quote.attribution}
          </footer>
        </blockquote>
      </div>
    </section>
  );
}

/**
 * MECHANIC 2: SPLIT-SCREEN STICKY MONOGRAPH & COUNTER-PARALLAX PLATES
 * Left column pins the monumental chapter narrative while right column glides through
 * staggered photographic plates with scrubbed clip-path reveals and inner parallax drift.
 */
function SplitParallaxChapter({
  chapter,
  photos,
  theme,
  onInspectPhoto,
}: {
  chapter: CinematicChapter;
  photos: ArchivePhoto[];
  theme: (typeof THEME_STYLES)['obsidian'];
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const plates = gsap.utils.toArray<HTMLElement>('.split-plate-reveal', el);
      plates.forEach((plate) => {
        const img = plate.querySelector('img');
        gsap.fromTo(
          plate,
          { clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.35 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: plate,
              start: 'top 88%',
              end: 'top 35%',
              scrub: 0.6,
            },
          },
        );
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.15, yPercent: -6 },
            {
              scale: 1.02,
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: plate,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [photos]);

  return (
    <section id={chapter.id} ref={sectionRef} className={`relative py-24 sm:py-36 ${theme.bg} ${theme.text}`}>
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12">
        <div className={`flex flex-wrap items-center justify-between gap-4 border-b pb-5 ${theme.border}`}>
          <span className={`font-mono-spatial text-[10px] uppercase tracking-[0.34em] ${theme.accent}`}>
            {chapter.eyebrow}
          </span>
          <span className={`font-mono-spatial text-[10px] uppercase tracking-[0.26em] ${theme.muted}`}>
            {chapter.coordinates}
          </span>
        </div>

        <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Sticky Editorial Left Column */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <span className={`font-display text-5xl font-semibold tracking-tight opacity-20 sm:text-7xl ${theme.text}`}>
              {chapter.number}
            </span>
            <h2 className={`font-editorial mt-3 text-[clamp(2.6rem,5.4vw,4.8rem)] font-light leading-[0.96] tracking-[-0.02em] ${theme.text}`}>
              {chapter.title}
            </h2>
            <p className={`font-editorial mt-4 text-xl italic font-light sm:text-2xl ${theme.muted}`}>
              {chapter.subtitle}
            </p>
            <p className={`mt-6 text-base font-light leading-relaxed ${theme.text}`}>
              {chapter.lead}
            </p>

            <div className="mt-6 space-y-4">
              {chapter.paragraphs.map((p, idx) => (
                <p key={idx} className={`text-sm font-light leading-[1.85] ${theme.body}`}>
                  {p}
                </p>
              ))}
            </div>

            <div className={`mt-10 grid grid-cols-3 gap-4 border-t pt-7 ${theme.border}`}>
              {chapter.metrics.map((m) => (
                <div key={m.label}>
                  <p className={`font-editorial text-2xl font-light ${theme.text}`}>{m.value}</p>
                  <p className={`mt-1 font-mono-spatial text-[9px] uppercase tracking-[0.16em] ${theme.accent}`}>
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            <blockquote className={`mt-10 border-l pl-5 ${theme.quoteBorder}`}>
              <p className={`font-editorial text-xl italic font-light leading-snug ${theme.text}`}>
                “{chapter.quote.text}”
              </p>
              <footer className={`mt-2 font-mono-spatial text-[9px] uppercase tracking-[0.24em] ${theme.muted}`}>
                — {chapter.quote.attribution}
              </footer>
            </blockquote>
          </div>

          {/* Right Column: Staggered Multi-Speed Photographic Plates */}
          <div className="space-y-12 sm:space-y-16 lg:col-span-7">
            {photos.map((photo, idx) => {
              const isPortrait = photo.orientation === 'portrait';
              return (
                <figure
                  key={photo.id}
                  className={`group ${idx % 2 === 1 ? 'sm:ml-10' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => onInspectPhoto(photo, photos)}
                    className={`split-plate-reveal relative block w-full overflow-hidden text-left ${
                      isPortrait ? 'aspect-[4/5] max-w-xl' : 'aspect-[16/10]'
                    } ${theme.surface}`}
                    data-cursor="VIEW"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className={
                        photo.medium === 'aerial-plate'
                          ? 'cinema-plate-aerial h-full w-full object-cover'
                          : 'cinema-plate h-full w-full object-cover'
                      }
                    />
                  </button>
                  <figcaption className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <div>
                      <span className={`font-mono-spatial text-[10px] uppercase tracking-[0.24em] ${theme.accent}`}>
                        0{idx + 1} · {chapter.frameHeadlines[idx] ?? photo.title}
                      </span>
                      <p className={`mt-1 text-xs leading-relaxed ${theme.muted}`}>
                        {photo.caption}
                      </p>
                    </div>
                    <span className={`shrink-0 font-mono-spatial text-[9px] uppercase tracking-[0.18em] ${theme.muted}`}>
                      {photo.credit}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * MECHANIC 3: 3D Z-DEPTH STICKY STACKING ARCHITECTURAL PLATES
 * Full-bleed plates physically layer over one another via CSS sticky + GSAP Z-recession
 * (outgoing plate smoothly scales 1 -> 0.90 and dims while the incoming plate rises over it).
 */
function DepthStackChapter({
  chapter,
  photos,
  theme,
  onInspectPhoto,
}: {
  chapter: CinematicChapter;
  photos: ArchivePhoto[];
  theme: (typeof THEME_STYLES)['obsidian'];
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
}) {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stackRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.depth-stack-card', el);
      cards.forEach((card, idx) => {
        const nextCard = cards[idx + 1];
        if (!nextCard) return;
        const inner = card.querySelector('.depth-stack-inner');
        if (!inner) return;
        gsap.to(inner, {
          scale: 0.9,
          opacity: 0.32,
          yPercent: -3,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 95%',
            end: 'top 12%',
            scrub: true,
          },
        });
      });
    }, stackRef);

    return () => ctx.revert();
  }, [photos]);

  return (
    <section id={chapter.id} className={`relative pb-28 ${theme.bg} ${theme.text}`}>
      <ChapterHeaderBand chapter={chapter} theme={theme} />

      <div ref={stackRef} className="mx-auto max-w-[1560px] px-4 sm:px-8">
        {photos.map((photo, idx) => (
          <div
            key={photo.id}
            className="depth-stack-card sticky top-[6vh] mb-[12vh] h-[86vh] w-full last:mb-0"
            style={{ zIndex: idx + 1 }}
          >
            <div
              className="depth-stack-inner group relative h-full w-full cursor-pointer overflow-hidden border border-[#F4F1E9]/12 bg-[#080B10] shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
              onClick={() => onInspectPhoto(photo, photos)}
              style={{ willChange: 'transform, opacity' }}
              data-cursor="VIEW"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className={`${
                  photo.medium === 'aerial-plate' ? 'cinema-plate-aerial' : 'cinema-plate'
                } h-full w-full object-cover group-hover:scale-[1.03]`}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B10]/85 via-transparent to-[#080B10]/20" />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-12">
                <div className="max-w-2xl">
                  <p className="font-mono-spatial text-[10px] uppercase tracking-[0.32em] text-[#C7A66A]">
                    PLATE {String(idx + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')} · {photo.locationLabel}
                  </p>
                  <h3 className="font-editorial mt-2 text-3xl font-light text-[#F4F1E9] sm:text-5xl">
                    {chapter.frameHeadlines[idx] ?? photo.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#F4F1E9]/78 sm:text-sm">
                    {photo.caption}
                  </p>
                </div>
                <span className="shrink-0 font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#F4F1E9]/60">
                  {photo.credit}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-20 max-w-[1440px] px-6 sm:px-12">
        <blockquote className={`max-w-3xl border-l pl-6 sm:pl-10 ${theme.quoteBorder}`}>
          <p className={`font-editorial text-2xl italic font-light leading-snug sm:text-4xl ${theme.text}`}>
            “{chapter.quote.text}”
          </p>
          <footer className={`mt-4 font-mono-spatial text-[10px] uppercase tracking-[0.28em] ${theme.muted}`}>
            — {chapter.quote.attribution}
          </footer>
        </blockquote>
      </div>
    </section>
  );
}

/**
 * MECHANIC 4: PINNED HORIZONTAL VELOCITY-SKEWED CINEMA REEL
 * Vertical scroll glides smoothly sideways across Tema's iconic community aerials,
 * applying silky Lenis scroll-velocity skewX and horizontal image drift.
 */
function HorizontalReelChapter({
  chapter,
  photos,
  theme,
  onInspectPhoto,
}: {
  chapter: CinematicChapter;
  photos: ArchivePhoto[];
  theme: (typeof THEME_STYLES)['obsidian'];
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const outer = outerRef.current;
    const rail = railRef.current;
    if (!outer || !rail) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 1024;
    if (reduced || !isDesktop) return;

    const ctx = gsap.context(() => {
      const getDistance = () => Math.max(0, rail.scrollWidth - window.innerWidth + 120);

      gsap.to(rail, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: outer,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
            // Apply subtle tactile skew reactive to Lenis scroll velocity
            const vel = experienceState.scrollVelocity;
            const skew = Math.max(-3.8, Math.min(3.8, vel * 0.08));
            gsap.to(rail, { skewX: skew, duration: 0.35, overwrite: 'auto' });
          },
        },
      });
    }, outerRef);

    return () => ctx.revert();
  }, [photos]);

  return (
    <section id={chapter.id} className={`relative ${theme.bg} ${theme.text}`}>
      <ChapterHeaderBand chapter={chapter} theme={theme} />

      {/* Desktop: Sticky Vertical-to-Horizontal Scrubbed Cinema Track */}
      <div
        ref={outerRef}
        className="relative hidden lg:block"
        style={{ height: `${Math.max(260, photos.length * 42)}vh` }}
      >
        <div className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden">
          <div className="mx-auto mb-6 flex w-full max-w-[1440px] items-center justify-between px-12">
            <span className={`font-mono-spatial text-[10px] uppercase tracking-[0.3em] ${theme.accent}`}>
              AERIAL REEL · 01 → {String(photos.length).padStart(2, '0')} · SCROLL TO GLIDE
            </span>
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-40 bg-[#10100F]/15">
                <div
                  className="h-full bg-[#976F34]"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
              <span className={`font-mono-spatial text-[10px] ${theme.muted}`}>
                {Math.round(progress * 100)}%
              </span>
            </div>
          </div>

          <div
            ref={railRef}
            className="flex items-stretch gap-8 pl-12 pr-24"
            style={{ willChange: 'transform' }}
          >
            {photos.map((photo, idx) => (
              <article
                key={photo.id}
                onClick={() => onInspectPhoto(photo, photos)}
                className="group w-[56vw] max-w-[820px] shrink-0 cursor-pointer"
                data-cursor="VIEW"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#10100F]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="cinema-plate-aerial h-full w-full object-cover group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-[#10100F]/14 pt-3">
                  <div>
                    <p className={`font-mono-spatial text-[10px] uppercase tracking-[0.24em] ${theme.accent}`}>
                      {String(idx + 1).padStart(2, '0')} · {photo.locationLabel}
                    </p>
                    <h3 className={`font-editorial mt-1 text-2xl font-light ${theme.text}`}>
                      {chapter.frameHeadlines[idx] ?? photo.title}
                    </h3>
                  </div>
                  <span className={`font-mono-spatial text-[9px] uppercase tracking-[0.2em] ${theme.muted}`}>
                    {photo.credit}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet: Smooth Touch-Snap Horizontal Cinema Strip */}
      <div className="overflow-x-auto px-6 pb-16 lg:hidden">
        <div className="flex snap-x snap-mandatory gap-5">
          {photos.map((photo, idx) => (
            <article
              key={photo.id}
              onClick={() => onInspectPhoto(photo, photos)}
              className="w-[84vw] shrink-0 snap-center"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#10100F]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="cinema-plate-aerial h-full w-full object-cover"
                />
              </div>
              <p className={`mt-3 font-mono-spatial text-[10px] uppercase tracking-[0.22em] ${theme.accent}`}>
                {String(idx + 1).padStart(2, '0')} · {photo.locationLabel}
              </p>
              <h3 className={`font-editorial mt-1 text-xl font-light ${theme.text}`}>
                {chapter.frameHeadlines[idx] ?? photo.title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * MECHANIC 5: WIDESCREEN EDITORIAL TRIPTYCH (Warm Ivory Museum Monograph)
 * Full-bleed hero opener with scrubbed zoom, asymmetric opposing-speed diptych,
 * and wide editorial closing plate.
 */
function WidescreenTriptychChapter({
  chapter,
  photos,
  theme,
  onInspectPhoto,
}: {
  chapter: CinematicChapter;
  photos: ArchivePhoto[];
  theme: (typeof THEME_STYLES)['obsidian'];
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const imgs = gsap.utils.toArray<HTMLImageElement>('.triptych-parallax-img', el);
      imgs.forEach((img, idx) => {
        gsap.fromTo(
          img,
          { scale: 1.14, yPercent: idx % 2 === 0 ? -5 : 5 },
          {
            scale: 1.0,
            yPercent: idx % 2 === 0 ? 5 : -5,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });
    }, ref);

    return () => ctx.revert();
  }, [photos]);

  const [leadPhoto, secondPhoto, thirdPhoto, fourthPhoto] = photos;

  return (
    <section id={chapter.id} ref={ref} className={`relative pb-28 ${theme.bg} ${theme.text}`}>
      <ChapterHeaderBand chapter={chapter} theme={theme} />

      <div className="mx-auto max-w-[1520px] space-y-12 px-6 sm:space-y-20 sm:px-12">
        {/* Full-Width Opening Plate */}
        {leadPhoto && (
          <figure>
            <button
              type="button"
              onClick={() => onInspectPhoto(leadPhoto, photos)}
              className="relative block aspect-[16/9] w-full overflow-hidden bg-[#10100F] text-left"
              data-cursor="VIEW"
            >
              <img
                src={leadPhoto.src}
                alt={leadPhoto.alt}
                loading="lazy"
                className="triptych-parallax-img cinema-plate h-full w-full object-cover"
              />
            </button>
            <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-4">
              <span className={`font-editorial text-2xl font-light ${theme.text}`}>
                {chapter.frameHeadlines[0] ?? leadPhoto.title}
              </span>
              <span className={`font-mono-spatial text-[10px] uppercase tracking-[0.22em] ${theme.muted}`}>
                {leadPhoto.locationLabel} · {leadPhoto.credit}
              </span>
            </figcaption>
          </figure>
        )}

        {/* Asymmetric Opposing-Speed Diptych */}
        {(secondPhoto || thirdPhoto) && (
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {secondPhoto && (
              <figure className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => onInspectPhoto(secondPhoto, photos)}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-[#10100F] text-left"
                  data-cursor="VIEW"
                >
                  <img
                    src={secondPhoto.src}
                    alt={secondPhoto.alt}
                    loading="lazy"
                    className="triptych-parallax-img cinema-plate h-full w-full object-cover"
                  />
                </button>
                <figcaption className="mt-3">
                  <p className={`font-mono-spatial text-[10px] uppercase tracking-[0.24em] ${theme.accent}`}>
                    {chapter.frameHeadlines[1] ?? secondPhoto.title}
                  </p>
                  <p className={`mt-1 text-xs leading-relaxed ${theme.muted}`}>
                    {secondPhoto.caption}
                  </p>
                </figcaption>
              </figure>
            )}

            {thirdPhoto && (
              <figure className="lg:col-span-5 lg:mt-24">
                <button
                  type="button"
                  onClick={() => onInspectPhoto(thirdPhoto, photos)}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-[#10100F] text-left"
                  data-cursor="VIEW"
                >
                  <img
                    src={thirdPhoto.src}
                    alt={thirdPhoto.alt}
                    loading="lazy"
                    className="triptych-parallax-img cinema-plate h-full w-full object-cover"
                  />
                </button>
                <figcaption className="mt-3">
                  <p className={`font-mono-spatial text-[10px] uppercase tracking-[0.24em] ${theme.accent}`}>
                    {chapter.frameHeadlines[2] ?? thirdPhoto.title}
                  </p>
                  <p className={`mt-1 text-xs leading-relaxed ${theme.muted}`}>
                    {thirdPhoto.caption}
                  </p>
                </figcaption>
              </figure>
            )}
          </div>
        )}

        {/* Closing Quote + Fourth Plate */}
        <div className={`grid gap-10 border-t pt-14 lg:grid-cols-12 lg:items-center ${theme.border}`}>
          <blockquote className={`border-l pl-6 lg:col-span-6 ${theme.quoteBorder}`}>
            <p className={`font-editorial text-2xl italic font-light leading-snug sm:text-4xl ${theme.text}`}>
              “{chapter.quote.text}”
            </p>
            <footer className={`mt-4 font-mono-spatial text-[10px] uppercase tracking-[0.26em] ${theme.muted}`}>
              — {chapter.quote.attribution}
            </footer>
          </blockquote>

          {fourthPhoto && (
            <figure className="lg:col-span-6">
              <button
                type="button"
                onClick={() => onInspectPhoto(fourthPhoto, photos)}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-[#10100F] text-left"
                data-cursor="VIEW"
              >
                <img
                  src={fourthPhoto.src}
                  alt={fourthPhoto.alt}
                  loading="lazy"
                  className="triptych-parallax-img cinema-plate h-full w-full object-cover"
                />
              </button>
              <figcaption className={`mt-3 font-mono-spatial text-[10px] uppercase tracking-[0.22em] ${theme.muted}`}>
                {chapter.frameHeadlines[3] ?? fourthPhoto.title} · {fourthPhoto.credit}
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}

export function CinematicChapterSection({
  chapter,
  onInspectPhoto,
}: CinematicChapterSectionProps) {
  const photos = useMemo(
    () =>
      chapter.photoIds
        .map((id) => MEDIA_ARCHIVE[id])
        .filter((p): p is ArchivePhoto => Boolean(p)),
    [chapter.photoIds],
  );

  const theme = THEME_STYLES[chapter.themeMode];

  switch (chapter.mechanic) {
    case 'three-corridor':
      return (
        <section id={chapter.id} className={`relative w-full ${theme.bg} ${theme.text}`}>
          <ChapterHeaderBand chapter={chapter} theme={theme} />
          <Suspense
            fallback={
              <div className="flex h-[70vh] items-center justify-center bg-[#080B10] font-mono-spatial text-[10px] uppercase tracking-[0.3em] text-[#C7A66A]">
                Initialising 3D Maritime Corridor...
              </div>
            }
          >
            <ThreePhotoCorridor
              photos={photos}
              headlines={chapter.frameHeadlines}
              eyebrow={chapter.eyebrow}
              onInspectPhoto={onInspectPhoto}
            />
          </Suspense>
        </section>
      );
    case 'shutter-curtain':
      return (
        <ShutterCurtainChapter
          chapter={chapter}
          photos={photos}
          theme={theme}
          onInspectPhoto={onInspectPhoto}
        />
      );
    case 'split-parallax':
      return (
        <SplitParallaxChapter
          chapter={chapter}
          photos={photos}
          theme={theme}
          onInspectPhoto={onInspectPhoto}
        />
      );
    case 'depth-stack':
      return (
        <DepthStackChapter
          chapter={chapter}
          photos={photos}
          theme={theme}
          onInspectPhoto={onInspectPhoto}
        />
      );
    case 'horizontal-reel':
      return (
        <HorizontalReelChapter
          chapter={chapter}
          photos={photos}
          theme={theme}
          onInspectPhoto={onInspectPhoto}
        />
      );
    case 'widescreen-triptych':
      return (
        <WidescreenTriptychChapter
          chapter={chapter}
          photos={photos}
          theme={theme}
          onInspectPhoto={onInspectPhoto}
        />
      );
  }
}
