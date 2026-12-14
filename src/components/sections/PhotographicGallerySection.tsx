import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import {
  ALL_ARCHIVE_PHOTOS,
  EXHIBITION_PHOTO_IDS,
  MEDIA_ARCHIVE,
  type ArchivePhoto,
  type GalleryTheme,
} from '../../data/mediaArchive';
import { COMMUNITIES_26 } from '../../data/communities26';

gsap.registerPlugin(ScrollTrigger);

interface PhotographicGallerySectionProps {
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
  onOpenAssetDatabase: () => void;
  onOpenFullGalleryPage?: () => void;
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

export function PhotographicGallerySection({
  onInspectPhoto,
  onOpenAssetDatabase,
  onOpenFullGalleryPage,
}: PhotographicGallerySectionProps) {
  const [filter, setFilter] = useState<'ALL' | GalleryTheme>('ALL');
  const [communityFilter, setCommunityFilter] = useState<number | 'ALL'>('ALL');
  const [showCompleteArchive, setShowCompleteArchive] = useState(false);

  const wallRef = useRef<HTMLDivElement>(null);
  const colCenterRef = useRef<HTMLDivElement>(null);

  const visiblePhotos = useMemo(() => {
    if (communityFilter !== 'ALL') {
      const comm = COMMUNITIES_26.find((c) => c.number === communityFilter);
      if (!comm) return [];
      return comm.photoIds
        .map((id) => MEDIA_ARCHIVE[id])
        .filter((p): p is ArchivePhoto => Boolean(p));
    }
    if (filter !== 'ALL') {
      return ALL_ARCHIVE_PHOTOS.filter((p) => p.theme === filter);
    }
    if (showCompleteArchive) return ALL_ARCHIVE_PHOTOS;
    return EXHIBITION_PHOTO_IDS.map((id) => MEDIA_ARCHIVE[id]).filter(
      (p): p is ArchivePhoto => Boolean(p),
    );
  }, [communityFilter, filter, showCompleteArchive]);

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
    if (reduced || !isDesktop || visiblePhotos.length < 6) return;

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
  }, [filter, communityFilter, showCompleteArchive, visiblePhotos.length]);

  const renderCard = (photo: ArchivePhoto) => (
    <figure key={photo.id} className="group">
      <button
        type="button"
        onClick={() => onInspectPhoto(photo, visiblePhotos)}
        className={`relative block w-full overflow-hidden bg-[#102A3A]/50 text-left ${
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
          <p className="truncate font-editorial text-lg text-[#F4F1E9] transition-colors group-hover:text-[#C7A66A]">
            {photo.title}
          </p>
          <p className="truncate font-mono-spatial text-[9px] uppercase tracking-[0.2em] text-[#A5ADB5]">
            {photo.locationLabel}
          </p>
        </div>
        <span className="shrink-0 font-mono-spatial text-[9px] uppercase tracking-[0.16em] text-[#C7A66A]/85">
          {photo.medium === 'aerial-plate' ? 'Aerial' : photo.medium}
        </span>
      </figcaption>
    </figure>
  );

  return (
    <section
      id="gallery"
      className="relative w-full border-t border-[#176080]/30 bg-[#080B10] py-24 text-[#F4F1E9] sm:py-36"
    >
      <div className="mx-auto max-w-[1520px] px-6 sm:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-[#F4F1E9]/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#C7A66A]">
              VISUAL ARCHIVE · {ALL_ARCHIVE_PHOTOS.length} VERIFIED TEMA PLATES
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.4rem,6vw,5.2rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#F4F1E9]">
              The Tema{' '}
              <span className="font-editorial font-normal italic normal-case text-[#C7A66A]">
                Exhibition
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A5ADB5] sm:text-base">
              Drone panoramas, maritime photography, street portraits, 1911 archival plates, and
              sub-meter aerial photography spanning every district and community of Tema. Filter by
              category or jump directly to any of the 26 communities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            {onOpenFullGalleryPage && (
              <button
                type="button"
                onClick={onOpenFullGalleryPage}
                className="inline-flex items-center gap-2 border border-[#176080] bg-[#102A3A]/70 px-4 py-2.5 font-display text-[10px] font-medium uppercase tracking-[0.22em] text-[#F4F1E9] transition-colors hover:border-[#C7A66A] hover:text-[#C7A66A]"
              >
                <span>Open Full Archive Page</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={onOpenAssetDatabase}
              className="border border-[#C7A66A]/65 bg-[#C7A66A]/10 px-4 py-2.5 font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#C7A66A] transition-colors hover:bg-[#C7A66A] hover:text-[#080B10]"
            >
              Asset Database & Commissioning
            </button>
            <button
              type="button"
              onClick={() => {
                setFilter('ALL');
                setCommunityFilter('ALL');
                setShowCompleteArchive((v) => !v);
              }}
              className="border border-[#F4F1E9]/22 px-4 py-2.5 font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#F4F1E9] transition-colors hover:border-[#C7A66A] hover:text-[#C7A66A]"
            >
              {showCompleteArchive
                ? `Curated (${EXHIBITION_PHOTO_IDS.length})`
                : `Expand All ${ALL_ARCHIVE_PHOTOS.length}`}
            </button>
          </div>
        </div>

        {/* Category & Community Filter Row */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pb-10">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            {THEME_FILTERS.map((t) => {
              const active = communityFilter === 'ALL' && filter === t.value;
              return (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => {
                    setCommunityFilter('ALL');
                    setFilter(t.value);
                  }}
                  className={`pb-1 font-display text-[10px] font-medium uppercase tracking-[0.2em] transition-colors ${
                    active
                      ? 'border-b border-[#C7A66A] text-[#F4F1E9]'
                      : 'text-[#A5ADB5] hover:text-[#F4F1E9]'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 font-mono-spatial text-[10px] uppercase tracking-[0.2em] text-[#A5ADB5]">
              <span>By Community:</span>
              <select
                value={communityFilter === 'ALL' ? 'ALL' : String(communityFilter)}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === 'ALL') {
                    setCommunityFilter('ALL');
                  } else {
                    setFilter('ALL');
                    setCommunityFilter(Number(val));
                  }
                }}
                className="border border-[#176080]/70 bg-[#102A3A] px-2.5 py-1.5 font-mono-spatial text-[10px] uppercase tracking-[0.16em] text-[#F4F1E9] focus:border-[#C7A66A] focus:outline-none"
              >
                <option value="ALL">All Tema</option>
                {COMMUNITIES_26.map((c) => (
                  <option key={c.id} value={c.number}>
                    {c.shortName} · {c.name} ({c.photoIds.length})
                  </option>
                ))}
              </select>
            </label>
            <span className="font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#A5ADB5]">
              {visiblePhotos.length} Plates
            </span>
          </div>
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
