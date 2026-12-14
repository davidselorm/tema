import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Maximize2, Navigation } from 'lucide-react';
import type { CinematicChapter } from '../../data/chapters10';
import { MEDIA_ARCHIVE, type ArchivePhoto } from '../../data/mediaArchive';

gsap.registerPlugin(ScrollTrigger);

interface CinematicChapterSectionProps {
  chapter: CinematicChapter;
  onInspectPhoto: (photo: ArchivePhoto) => void;
  onOrbitChapter3D?: (chapter: CinematicChapter) => void;
}

function EditorialPlate({
  photo,
  onInspect,
  aspectClass = 'aspect-[16/10]',
  priorityTag,
}: {
  photo: ArchivePhoto;
  onInspect: (photo: ArchivePhoto) => void;
  aspectClass?: string;
  priorityTag?: string;
}) {
  return (
    <figure className="group">
      <div
        className={`relative w-full ${aspectClass} overflow-hidden bg-[#101C27] border border-[#F5F4EF]/14`}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          className="ch-parallax w-full h-full object-cover scale-[1.04] transition-transform duration-700 ease-out group-hover:scale-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080D12]/85 via-transparent to-[#080D12]/15 pointer-events-none" />

        {priorityTag && (
          <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#080D12]/82 backdrop-blur-md border border-[#F5F4EF]/15 font-mono-telemetry text-[9px] tracking-[0.2em] text-[#54D6E8] uppercase">
            {priorityTag}
          </div>
        )}

        <button
          type="button"
          onClick={() => onInspect(photo)}
          aria-label={`Inspect ${photo.title}`}
          className="absolute top-3 right-3 p-2 bg-[#080D12]/80 border border-[#F5F4EF]/18 text-[#F5F4EF] hover:text-[#54D6E8] hover:border-[#54D6E8]/60 transition-colors cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>

        <div className="absolute bottom-3 left-3.5 right-3.5">
          <div className="font-mono-telemetry text-[9px] tracking-[0.18em] text-[#54D6E8] uppercase mb-1">
            {photo.locationLabel} · {photo.resolution}
          </div>
          <p className="text-xs sm:text-sm text-[#F5F4EF]/92 leading-snug line-clamp-2">
            {photo.caption}
          </p>
        </div>
      </div>

      <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono-telemetry text-[9px] sm:text-[10px] tracking-[0.12em] text-[#929DA6]">
        <span>CREDIT: {photo.credit}</span>
        <a
          href={photo.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#54D6E8]/80 hover:text-[#54D6E8]"
        >
          <span>{photo.license}</span>
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </figcaption>
    </figure>
  );
}

export function CinematicChapterSection({
  chapter,
  onInspectPhoto,
  onOrbitChapter3D,
}: CinematicChapterSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const photos = chapter.photoIds
    .map((id) => MEDIA_ARCHIVE[id])
    .filter((p): p is ArchivePhoto => Boolean(p));

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ch-stagger',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 76%',
            once: true,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>('.ch-parallax').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -3.5 },
          {
            yPercent: 3.5,
            ease: 'none',
            scrollTrigger: {
              trigger: img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const isWideShowcase =
    chapter.layout === 'maritime-widescreen' ||
    chapter.layout === 'coastal-drone' ||
    chapter.layout === 'heritage-panorama';

  const flipRight =
    chapter.layout === 'archival-editorial' ||
    chapter.layout === 'industrial-blueprint' ||
    chapter.layout === 'civic-grid';

  return (
    <section
      id={chapter.id}
      ref={sectionRef}
      className="relative z-10 min-h-[118vh] py-24 sm:py-32 px-5 sm:px-10 lg:px-16 flex flex-col justify-center"
    >
      <div className="max-w-[1540px] w-full mx-auto">
        {/* Chapter Header Telemetry Strip */}
        <div className="ch-stagger flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F4EF]/15 pt-5 mb-10 sm:mb-12">
          <span
            className="font-mono-telemetry text-[11px] tracking-[0.26em] font-medium uppercase"
            style={{ color: chapter.accentHex }}
          >
            {chapter.eyebrow}
          </span>
          <div className="flex flex-wrap items-center gap-4 font-mono-telemetry text-[10px] tracking-[0.18em] text-[#929DA6]">
            <span>{chapter.altitudeLabel}</span>
            <span className="hidden sm:inline text-[#F5F4EF]/20">|</span>
            <span className="text-[#F5F4EF]/85">{chapter.coordinates}</span>
          </div>
        </div>

        {/* WIDE CINEMA LAYOUTS (Chapters 03 Harbour, 07 Coastline, 08 Heritage) */}
        {isWideShowcase ? (
          <div className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 ch-stagger">
                <div className="flex items-baseline gap-4">
                  <span
                    className="font-display text-6xl sm:text-7xl font-extrabold opacity-25 leading-none select-none"
                    style={{ color: chapter.accentHex }}
                  >
                    {chapter.number}
                  </span>
                  <h2 className="font-display text-4xl sm:text-6xl xl:text-[4.2rem] font-extrabold tracking-[-0.03em] leading-[0.94] text-[#F5F4EF]">
                    {chapter.title}
                  </h2>
                </div>
                <p
                  className="font-serif-editorial italic text-2xl sm:text-3xl mt-4 leading-snug"
                  style={{ color: chapter.accentHex }}
                >
                  {chapter.subtitle}
                </p>
              </div>

              <div className="lg:col-span-5 glass-editorial p-6 sm:p-8 ch-stagger">
                <p className="text-base sm:text-lg text-[#F5F4EF]/94 leading-relaxed">
                  {chapter.lead}
                </p>
              </div>
            </div>

            {/* Hero Widescreen Plate */}
            {photos[0] && (
              <div className="ch-stagger">
                <EditorialPlate
                  photo={photos[0]}
                  onInspect={onInspectPhoto}
                  aspectClass={
                    photos[0].id === 'harbourPanorama'
                      ? 'aspect-[21/7.5] sm:aspect-[21/6.8]'
                      : 'aspect-[16/9] sm:aspect-[21/9.5]'
                  }
                  priorityTag={`CHAPTER ${chapter.number} · LEAD DOCUMENTARY PLATE`}
                />
              </div>
            )}

            {/* Editorial Copy + Secondary Photographic Sequence */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 glass-editorial p-6 sm:p-9 space-y-4 ch-stagger">
                {chapter.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-[15px] text-[#CBD5DC] leading-[1.8]">
                    {p}
                  </p>
                ))}

                <div className="pt-6 mt-6 border-t border-[#F5F4EF]/12 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {chapter.metrics.map((m) => (
                    <div key={m.label}>
                      <div
                        className="font-display text-xl sm:text-2xl font-bold"
                        style={{ color: chapter.accentHex }}
                      >
                        {m.value}
                      </div>
                      <div className="text-xs font-medium text-[#F5F4EF] mt-1">{m.label}</div>
                      <div className="text-[10px] text-[#929DA6] mt-0.5 leading-snug">
                        {m.source}
                      </div>
                    </div>
                  ))}
                </div>

                {onOrbitChapter3D && (
                  <div className="pt-4 border-t border-[#F5F4EF]/10">
                    <button
                      type="button"
                      onClick={() => onOrbitChapter3D(chapter)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#54D6E8]/45 text-[#54D6E8] hover:bg-[#54D6E8]/15 font-mono-telemetry text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Inspect Live 3D Satellite View</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 ch-stagger">
                {photos.slice(1).map((photo) => (
                  <EditorialPlate
                    key={photo.id}
                    photo={photo}
                    onInspect={onInspectPhoto}
                    aspectClass="aspect-[16/10]"
                  />
                ))}
              </div>
            </div>

            {/* Full-Width Documentary Pull Quote */}
            <blockquote className="ch-stagger max-w-4xl mx-auto text-center py-4">
              <p className="font-serif-editorial italic text-2xl sm:text-4xl text-[#F5F4EF] leading-snug">
                “{chapter.quote.text}”
              </p>
              <footer className="font-mono-telemetry text-[10px] tracking-[0.22em] text-[#929DA6] uppercase mt-3">
                {chapter.quote.attribution}
              </footer>
            </blockquote>
          </div>
        ) : (
          /* ASYMMETRIC EDITORIAL SPLIT LAYOUTS leaving open visual sightlines to the live 3D satellite flight */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Narrative Editorial Column */}
            <div
              className={`lg:col-span-6 ${
                flipRight ? 'lg:order-2 lg:col-start-7' : 'lg:order-1'
              }`}
            >
              <div className="glass-editorial p-6 sm:p-10 lg:p-11">
                <div className="ch-stagger flex items-baseline gap-4 mb-3">
                  <span
                    className="font-display text-5xl sm:text-6xl font-extrabold opacity-25 leading-none select-none"
                    style={{ color: chapter.accentHex }}
                  >
                    {chapter.number}
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl xl:text-[3.35rem] font-extrabold tracking-[-0.025em] leading-[0.96] text-[#F5F4EF]">
                    {chapter.title}
                  </h2>
                </div>

                <p
                  className="ch-stagger font-serif-editorial italic text-xl sm:text-2xl mt-3 mb-6 leading-snug"
                  style={{ color: chapter.accentHex }}
                >
                  {chapter.subtitle}
                </p>

                <p className="ch-stagger text-base sm:text-lg text-[#F5F4EF]/95 leading-relaxed mb-5">
                  {chapter.lead}
                </p>

                <div className="ch-stagger space-y-4 text-sm sm:text-[15px] text-[#CBD5DC] leading-[1.8]">
                  {chapter.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {/* Verified Metrics Strip */}
                <div className="ch-stagger mt-8 pt-6 border-t border-[#F5F4EF]/12 grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {chapter.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-display text-2xl font-bold text-[#F5F4EF] tracking-tight">
                        {m.value}
                      </div>
                      <div className="text-xs font-medium text-[#F5F4EF]/90 mt-1">{m.label}</div>
                      <div className="text-[11px] text-[#929DA6] mt-0.5 leading-snug">
                        {m.source}
                      </div>
                    </div>
                  ))}
                </div>

                {onOrbitChapter3D && (
                  <div className="ch-stagger mt-7 pt-5 border-t border-[#F5F4EF]/10 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono-telemetry text-[10px] tracking-[0.16em] text-[#929DA6]">
                      LIVE 3D AERIAL COORDINATES: {chapter.coordinates}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOrbitChapter3D(chapter)}
                      className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#54D6E8]/45 text-[#54D6E8] hover:bg-[#54D6E8]/15 font-mono-telemetry text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Clear UI · View 3D Aerial</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Asymmetric Multi-Photo Sequence Column */}
            <div
              className={`lg:col-span-6 space-y-6 ${
                flipRight ? 'lg:order-1 lg:col-start-1 lg:mt-14' : 'lg:order-2 lg:mt-14'
              }`}
            >
              {photos[0] && (
                <div className="ch-stagger">
                  <EditorialPlate
                    photo={photos[0]}
                    onInspect={onInspectPhoto}
                    aspectClass={
                      photos[0].orientation === 'portrait' ? 'aspect-[4/4.5]' : 'aspect-[16/10]'
                    }
                    priorityTag={`VERIFIED PHOTO · CH ${chapter.number}`}
                  />
                </div>
              )}

              <blockquote className="ch-stagger pl-5 border-l-2 border-[#54D6E8]/60 py-1">
                <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#F5F4EF]/95 leading-snug">
                  “{chapter.quote.text}”
                </p>
                <footer className="font-mono-telemetry text-[10px] tracking-[0.18em] text-[#929DA6] uppercase mt-2">
                  {chapter.quote.attribution}
                </footer>
              </blockquote>

              {photos.length > 1 && (
                <div
                  className={`ch-stagger grid grid-cols-1 ${
                    photos.length >= 3 ? 'sm:grid-cols-2' : ''
                  } gap-5`}
                >
                  {photos.slice(1).map((photo) => (
                    <EditorialPlate
                      key={photo.id}
                      photo={photo}
                      onInspect={onInspectPhoto}
                      aspectClass="aspect-[16/10]"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
