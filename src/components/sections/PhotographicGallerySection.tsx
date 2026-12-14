import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ALL_ARCHIVE_PHOTOS,
  EXHIBITION_PHOTO_IDS,
  MEDIA_ARCHIVE,
  type ArchivePhoto,
  type GalleryTheme,
} from '../../data/mediaArchive';

gsap.registerPlugin(ScrollTrigger);

interface PhotographicGallerySectionProps {
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
  onOpenAssetDatabase: () => void;
}

const THEME_FILTERS: Array<{ label: string; value: 'ALL' | GalleryTheme }> = [
  { label: 'All Plates', value: 'ALL' },
  { label: 'Aerials', value: 'aerials' },
  { label: 'Maritime', value: 'maritime' },
  { label: 'Coastline', value: 'coast' },
  { label: 'Communities', value: 'communities' },
  { label: 'People', value: 'people' },
  { label: 'Heritage', value: 'heritage' },
  { label: 'Industry', value: 'industry' },
];

/**
 * Counter-Scrolling Multi-Column Parallax Exhibition Wall.
 * On desktop, the center column glides smoothly against the outer columns during scroll,
 * giving the photographic exhibition kinetic depth and museum poise.
 */
export function PhotographicGallerySection({
  onInspectPhoto,
  onOpenAssetDatabase,
}: PhotographicGallerySectionProps) {
  const [filter, setFilter] = useState<'ALL' | GalleryTheme>('ALL');
  const [showCompleteArchive, setShowCompleteArchive] = useState(false);

  const wallRef = useRef<HTMLDivElement>(null);
  const colCenterRef = useRef<HTMLDivElement>(null);

  const basePhotos = useMemo(() => {
    if (showCompleteArchive) return ALL_ARCHIVE_PHOTOS;
    return EXHIBITION_PHOTO_IDS.map((id) => MEDIA_ARCHIVE[id]).filter(
      (p): p is ArchivePhoto => Boolean(p),
    );
  }, [showCompleteArchive]);

  const visiblePhotos = useMemo(() => {
    if (filter === 'ALL') return basePhotos;
    // When filtering a specific theme, pull from the entire 77-plate archive so Communities shows all 26!
    return ALL_ARCHIVE_PHOTOS.filter((p) => p.theme === filter);
  }, [basePhotos, filter]);

  const columns = useMemo(() => {
    const c0: ArchivePhoto[] = [];
    const c1: ArchivePhoto[] = [];
    const c2: ArchivePhoto[] = [];
    visiblePhotos.forEach((p, idx) => {
      if (idx % 3 === 0) c0.push(p);
      else if (idx % 3 === 1) c1.push(p);
      else c2.push(p);
    });
    return [c0, c1, c2];
  }, [visiblePhotos]);

  useEffect(() => {
    const wall = wallRef.current;
    const center = colCenterRef.current;
    if (!wall || !center) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 1024;
    if (reduced || !isDesktop) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        center,
        { y: 48 },
        {
          y: -72,
          ease: 'none',
          scrollTrigger: {
            trigger: wall,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    }, wallRef);

    return () => ctx.revert();
  }, [filter, showCompleteArchive]);

  const renderCard = (photo: ArchivePhoto) => (
    <figure key={photo.id} className="group">
      <button
        type="button"
        onClick={() => onInspectPhoto(photo, visiblePhotos)}
        className={`relative block w-full overflow-hidden bg-[#101114] text-left ${
          photo.orientation === 'portrait'
            ? 'aspect-[3/4]'
            : photo.orientation === 'wide'
              ? 'aspect-[16/9]'
              : 'aspect-[4/3]'
        }`}
        data-cursor="VIEW"
      >
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          className={`${
            photo.medium === 'aerial-plate' ? 'cinema-plate-aerial' : 'cinema-plate'
          } h-full w-full object-cover group-hover:scale-[1.05]`}
        />
      </button>
      <figcaption className="mt-3 flex items-baseline justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-editorial text-lg font-light text-[#F3EFE6] group-hover:text-[#C8A26A]">
            {photo.title}
          </p>
          <p className="truncate font-mono-spatial text-[9px] uppercase tracking-[0.2em] text-[#8F8C84]">
            {photo.locationLabel}
          </p>
        </div>
        <span className="shrink-0 font-mono-spatial text-[9px] uppercase tracking-[0.16em] text-[#8F8C84]">
          {photo.medium === 'aerial-plate' ? 'Aerial' : photo.medium}
        </span>
      </figcaption>
    </figure>
  );

  return (
    <section
      id="gallery"
      className="relative w-full border-t border-[#F3EFE6]/10 bg-[#07080A] py-24 text-[#F3EFE6] sm:py-36"
    >
      <div className="mx-auto max-w-[1520px] px-6 sm:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-[#F3EFE6]/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#C8A26A]">
              VISUAL ARCHIVE · {ALL_ARCHIVE_PHOTOS.length} VERIFIED TEMA PLATES
            </p>
            <h2 className="font-editorial mt-3 text-[clamp(2.8rem,6.5vw,5.6rem)] font-light leading-[0.94] text-[#F3EFE6]">
              The Tema <span className="italic text-[#C8A26A]">Exhibition</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#8F8C84] sm:text-base">
              Drone panoramas, maritime photography, street portraits, 1911 archival plates, and
              sub-meter aerial photography spanning every district and community of Tema. Click any
              plate to inspect at full resolution with full source attribution.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            <button
              type="button"
              onClick={onOpenAssetDatabase}
              className="border border-[#C8A26A]/65 bg-[#C8A26A]/10 px-4 py-2.5 font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#C8A26A] transition-colors hover:bg-[#C8A26A] hover:text-[#07080A]"
            >
              Asset Database & Commissioning
            </button>
            <button
              type="button"
              onClick={() => {
                setFilter('ALL');
                setShowCompleteArchive((v) => !v);
              }}
              className="border border-[#F3EFE6]/22 px-4 py-2.5 font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#F3EFE6] transition-colors hover:border-[#C8A26A] hover:text-[#C8A26A]"
            >
              {showCompleteArchive
                ? `Show Curated Exhibition (${EXHIBITION_PHOTO_IDS.length})`
                : `Expand All ${ALL_ARCHIVE_PHOTOS.length} Plates (Incl. All 26 Aerials)`}
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pb-10">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            {THEME_FILTERS.map((t) => {
              const active = filter === t.value;
              return (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setFilter(t.value)}
                  className={`pb-1 font-mono-spatial text-[10px] uppercase tracking-[0.22em] transition-colors ${
                    active
                      ? 'border-b border-[#C8A26A] text-[#F3EFE6]'
                      : 'text-[#8F8C84] hover:text-[#F3EFE6]'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
          <span className="font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#8F8C84]">
            {visiblePhotos.length} Plates Displayed
          </span>
        </div>

        {/* Desktop 3-Column Counter-Scrolling Parallax Wall */}
        <div ref={wallRef} className="hidden gap-8 lg:grid lg:grid-cols-3">
          <div className="space-y-12">{columns[0].map(renderCard)}</div>
          <div ref={colCenterRef} className="space-y-12" style={{ willChange: 'transform' }}>
            {columns[1].map(renderCard)}
          </div>
          <div className="space-y-12">{columns[2].map(renderCard)}</div>
        </div>

        {/* Mobile / Tablet Responsive Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:hidden">
          {visiblePhotos.map(renderCard)}
        </div>
      </div>
    </section>
  );
}
