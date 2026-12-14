import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { CinematicChapter } from '../../data/chapters10';
import { MEDIA_ARCHIVE, type ArchivePhoto } from '../../data/mediaArchive';

gsap.registerPlugin(ScrollTrigger);

interface CinematicChapterSectionProps {
  chapter: CinematicChapter;
  onInspectPhoto: (photo: ArchivePhoto) => void;
  tone?: 'obsidian' | 'charcoal';
}

function toEditorialTitle(str: string): string {
  return str
    .toLowerCase()
    .replace(/\b\w/g, (l) => l.toUpperCase())
    .replace(/\bAnd\b/g, 'and')
    .replace(/\bOf\b/g, 'of');
}

/**
 * Pure, untouched editorial photograph — zero overlaid pills, zero buttons stamped onto the frame.
 * Captions breathe quietly beneath the image.
 */
function CleanPhotoPlate({
  photo,
  onInspect,
  aspectClass = 'aspect-[16/10]',
  fullBleed = false,
}: {
  photo: ArchivePhoto;
  onInspect: (photo: ArchivePhoto) => void;
  aspectClass?: string;
  fullBleed?: boolean;
}) {
  return (
    <figure className="group">
      <button
        type="button"
        onClick={() => onInspect(photo)}
        className={`block w-full overflow-hidden bg-[#141416] cursor-zoom-in ${aspectClass}`}
        aria-label={`View full photograph: ${photo.title}`}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          className="ed-parallax w-full h-full object-cover scale-[1.04] transition-transform duration-1000 ease-out group-hover:scale-[1.07]"
        />
      </button>
      <figcaption
        className={`mt-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-xs text-[#8E8B84] ${
          fullBleed ? 'max-w-[1440px] mx-auto px-6 sm:px-12' : ''
        }`}
      >
        <span className="max-w-2xl leading-relaxed">{photo.caption}</span>
        <span className="text-[10px] uppercase tracking-[0.16em] text-[#5E5C57] shrink-0">
          {photo.locationLabel} · {photo.credit}
        </span>
      </figcaption>
    </figure>
  );
}

export function CinematicChapterSection({
  chapter,
  onInspectPhoto,
  tone = 'obsidian',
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
        '.ed-fade',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            once: true,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>('.ed-parallax').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: 'none',
            scrollTrigger: {
              trigger: img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          },
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const bgClass = tone === 'charcoal' ? 'bg-[#111113]' : 'bg-[#0A0A0B]';
  const isFullBleedCinema =
    chapter.layout === 'maritime-widescreen' ||
    chapter.layout === 'coastal-drone' ||
    chapter.layout === 'heritage-panorama';
  const reverseAsymmetry =
    chapter.layout === 'archival-editorial' ||
    chapter.layout === 'industrial-blueprint' ||
    chapter.layout === 'civic-grid';

  return (
    <section
      id={chapter.id}
      ref={sectionRef}
      className={`relative w-full ${bgClass} py-28 sm:py-40 hairline-t`}
    >
      {/* Chapter Opening Header */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        <div className="ed-fade flex items-center justify-between gap-4 mb-10 sm:mb-14">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C8A26A]">
            Chapter {chapter.number}
          </span>
          <span className="text-[11px] tracking-[0.2em] text-[#5E5C57]">
            {chapter.coordinates}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16 sm:mb-24">
          <div className="lg:col-span-7 ed-fade">
            <h2 className="font-editorial font-light text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.96] tracking-[-0.02em] text-[#F4F0E8]">
              {toEditorialTitle(chapter.title)}
            </h2>
            <p className="font-editorial italic text-2xl sm:text-3xl text-[#C8A26A] mt-4 font-light">
              {chapter.subtitle}
            </p>
          </div>

          <div className="lg:col-span-5 ed-fade">
            <p className="text-base sm:text-lg text-[#F4F0E8]/88 font-light leading-[1.75]">
              {chapter.lead}
            </p>
          </div>
        </div>
      </div>

      {/* FULL-BLEED WALL-TO-WALL CINEMA SPREAD (Chapters 03 Harbour, 07 Coastline, 08 Heritage) */}
      {isFullBleedCinema ? (
        <div className="space-y-20 sm:space-y-28">
          {photos[0] && (
            <div className="ed-fade w-full">
              <CleanPhotoPlate
                photo={photos[0]}
                onInspect={onInspectPhoto}
                fullBleed
                aspectClass={
                  photos[0].id === 'harbourPanorama'
                    ? 'aspect-[21/8] sm:aspect-[21/6.6]'
                    : 'aspect-[16/10] sm:aspect-[21/10]'
                }
              />
            </div>
          )}

          {/* Narrative Essay & Hairline Figures */}
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6 space-y-6 text-sm sm:text-[15px] text-[#8E8B84] leading-[1.9] ed-fade">
              {chapter.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="lg:col-span-5 lg:col-start-8 space-y-7 ed-fade">
              {chapter.metrics.map((m) => (
                <div
                  key={m.label}
                  className="pb-6 hairline-b flex items-baseline justify-between gap-6"
                >
                  <div>
                    <div className="text-sm text-[#F4F0E8]">{m.label}</div>
                    <div className="text-xs text-[#5E5C57] mt-1">{m.source}</div>
                  </div>
                  <div className="font-editorial text-3xl sm:text-4xl font-light text-[#C8A26A] shrink-0">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Untouched Secondary Editorial Diptych */}
          {photos.length > 1 && (
            <div className="max-w-[1440px] mx-auto px-6 sm:px-12 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 items-start ed-fade">
              {photos.slice(1).map((photo, idx) => (
                <div
                  key={photo.id}
                  className={
                    photos.length === 3
                      ? idx === 0
                        ? 'md:col-span-7'
                        : 'md:col-span-5 md:mt-20'
                      : idx === 0
                        ? 'md:col-span-5'
                        : idx === 1
                          ? 'md:col-span-7 md:mt-16'
                          : 'md:col-span-8 md:col-start-3'
                  }
                >
                  <CleanPhotoPlate
                    photo={photo}
                    onInspect={onInspectPhoto}
                    aspectClass={
                      photo.orientation === 'portrait' ? 'aspect-[4/5]' : 'aspect-[16/10]'
                    }
                  />
                </div>
              ))}
            </div>
          )}

          {/* Spacious Whisper-Quiet Pull Quote */}
          <blockquote className="max-w-4xl mx-auto px-6 text-center pt-6 ed-fade">
            <p className="font-editorial italic font-light text-3xl sm:text-5xl text-[#F4F0E8]/92 leading-[1.2]">
              “{chapter.quote.text}”
            </p>
            <footer className="text-[10px] uppercase tracking-[0.26em] text-[#5E5C57] mt-6">
              {chapter.quote.attribution}
            </footer>
          </blockquote>
        </div>
      ) : (
        /* ASYMMETRIC MONOGRAPH SPREADS (Chapters 01, 02, 04, 05, 06, 09, 10) */
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 space-y-20 sm:space-y-28">
          {/* Primary Asymmetric Photograph + Editorial Text */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div
              className={`lg:col-span-7 ed-fade ${
                reverseAsymmetry ? 'lg:order-2 lg:col-start-6' : 'lg:order-1'
              }`}
            >
              {photos[0] && (
                <CleanPhotoPlate
                  photo={photos[0]}
                  onInspect={onInspectPhoto}
                  aspectClass={
                    photos[0].orientation === 'portrait'
                      ? 'aspect-[4/4.6]'
                      : 'aspect-[16/10]'
                  }
                />
              )}
            </div>

            <div
              className={`lg:col-span-4 space-y-6 ed-fade ${
                reverseAsymmetry ? 'lg:order-1 lg:col-start-1' : 'lg:order-2 lg:col-start-9'
              }`}
            >
              <div className="space-y-5 text-sm sm:text-[15px] text-[#8E8B84] leading-[1.9]">
                {chapter.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-8 space-y-5 hairline-t">
                {chapter.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="flex items-baseline justify-between gap-4 pb-4 hairline-b"
                  >
                    <div>
                      <div className="text-xs text-[#F4F0E8]">{m.label}</div>
                      <div className="text-[11px] text-[#5E5C57] mt-0.5">{m.source}</div>
                    </div>
                    <div className="font-editorial text-2xl sm:text-3xl font-light text-[#C8A26A] shrink-0">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Secondary Staggered Documentary Plates */}
          {photos.length > 1 && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 items-start ed-fade">
              {photos.slice(1).map((photo, idx) => {
                const count = photos.length - 1;
                const colClass =
                  count === 1
                    ? 'md:col-span-8 md:col-start-3'
                    : count === 2
                      ? idx === 0
                        ? 'md:col-span-5'
                        : 'md:col-span-6 md:col-start-7 md:mt-20'
                      : idx === 0
                        ? 'md:col-span-4'
                        : idx === 1
                          ? 'md:col-span-4 md:mt-14'
                          : 'md:col-span-4 md:mt-28';
                return (
                  <div key={photo.id} className={colClass}>
                    <CleanPhotoPlate
                      photo={photo}
                      onInspect={onInspectPhoto}
                      aspectClass={
                        photo.orientation === 'portrait' ? 'aspect-[4/5]' : 'aspect-[16/10]'
                      }
                    />
                  </div>
                );
              })}
            </div>
          )}

          {/* Quiet Italic Pull Quote */}
          <blockquote className="max-w-3xl mx-auto text-center pt-4 ed-fade">
            <p className="font-editorial italic font-light text-2xl sm:text-4xl text-[#F4F0E8]/90 leading-[1.28]">
              “{chapter.quote.text}”
            </p>
            <footer className="text-[10px] uppercase tracking-[0.26em] text-[#5E5C57] mt-5">
              {chapter.quote.attribution}
            </footer>
          </blockquote>
        </div>
      )}
    </section>
  );
}
