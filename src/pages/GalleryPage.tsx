import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { PageFrame } from '@/components/layout/PageFrame';
import { DocumentaryImage } from '@/components/common/DocumentaryImage';
import { EditorialLabel } from '@/components/ui';
import { MEDIA_MANIFEST, getMediaById } from '@/data/media/media.registry';
import type { MediaAsset, PhotographyCategory } from '@/types';

const CATEGORY_LABELS: Record<PhotographyCategory, string> = {
  'aerial-drone': 'Aerial',
  'harbour-port': 'Harbour & Port',
  'roads-infrastructure': 'Roads',
  'residential-communities': 'Communities',
  'industrial-areas': 'Industry',
  'markets-businesses': 'Markets',
  'people-everyday-life': 'People',
  'coastal-waterfront': 'Coast',
  'night-photography': 'Night',
};

function getResolutionBadge(width: number): string {
  if (width >= 5000) return '5K';
  if (width >= 3800) return '4K';
  if (width >= 2000) return '2K';
  return 'HD';
}

export default function GalleryPage() {
  const [filter, setFilter] = useState<PhotographyCategory | 'all'>('all');
  const [active, setActive] = useState<MediaAsset | null>(null);

  const heroAsset = useMemo(
    () => getMediaById('tema-container-terminal-night-01') ?? MEDIA_MANIFEST.assets[0],
    [],
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<PhotographyCategory, number>();
    for (const asset of MEDIA_MANIFEST.assets) {
      counts.set(asset.category, (counts.get(asset.category) ?? 0) + 1);
    }
    return counts;
  }, []);

  const categories = useMemo(
    () => Array.from(categoryCounts.keys()),
    [categoryCounts],
  );

  const visible = useMemo(
    () =>
      MEDIA_MANIFEST.assets.filter(
        (asset) => filter === 'all' || asset.category === filter,
      ),
    [filter],
  );

  const activeIndex = active ? visible.findIndex((item) => item.id === active.id) : -1;

  const stepActive = useCallback(
    (delta: -1 | 1) => {
      if (visible.length === 0) return;
      setActive((current) => {
        if (!current) return current;
        const idx = visible.findIndex((item) => item.id === current.id);
        const nextIdx = (idx + delta + visible.length) % visible.length;
        return visible[nextIdx] ?? current;
      });
    },
    [visible],
  );

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null);
      if (event.key === 'ArrowRight') stepActive(1);
      if (event.key === 'ArrowLeft') stepActive(-1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [active, stepActive]);

  useEffect(() => {
    if (active && !visible.some((item) => item.id === active.id)) {
      setActive(null);
    }
  }, [active, visible]);

  return (
    <PageFrame title="Gallery">
      {/* Dramatic Full-Bleed Exhibition Header */}
      <section className="relative overflow-hidden border-b border-[#7892A8]/18">
        <div className="absolute inset-0">
          {heroAsset && (
            <img
              src={heroAsset.path}
              alt={heroAsset.alt}
              className="h-full w-full object-cover opacity-35"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-[#050B14]/70 to-[#050B14]/60" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1480px] px-5 pb-14 pt-24 sm:px-10 sm:pt-32">
          <EditorialLabel prefix="line">Verified documentary photography</EditorialLabel>
          <h1 className="type-chapter mt-5">
            The <span className="type-editorial normal-case italic text-[#19D8F2]">Gallery</span>
          </h1>
          <p className="type-body-lead mt-5 max-w-2xl text-[#EAF4FA]/80">
            {MEDIA_MANIFEST.assets.length} authentic photographs of Tema — from 5.6K deep-water
            maritime approaches and misty motorway corridors to artisanal canoe fleets — each with
            verified attribution and licence.
          </p>

          <div className="mt-9 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {(['all', ...categories] as const).map((category) => {
              const count =
                category === 'all'
                  ? MEDIA_MANIFEST.assets.length
                  : (categoryCounts.get(category) ?? 0);
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={filter === category}
                  className={`cursor-pointer border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] backdrop-blur-md transition-colors ${
                    filter === category
                      ? 'border-[#19D8F2] bg-[#19D8F2]/15 text-[#19D8F2]'
                      : 'border-[#7892A8]/30 bg-[#050B14]/55 text-[#EAF4FA]/80 hover:border-[#7892A8]/70 hover:text-[#EAF4FA]'
                  }`}
                >
                  {category === 'all' ? 'All' : CATEGORY_LABELS[category]}{' '}
                  <span className="opacity-70">({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Exhibition Grid */}
      <section className="mx-auto mt-12 grid max-w-[1480px] gap-6 px-5 pb-12 sm:grid-cols-2 sm:px-10 lg:grid-cols-3">
        {visible.map((asset) => {
          const badge = getResolutionBadge(asset.dimensions.width);
          return (
            <button
              key={asset.id}
              type="button"
              onClick={() => setActive(asset)}
              className="group relative flex cursor-pointer flex-col overflow-hidden border border-[#7892A8]/16 bg-[#081522]/40 text-left transition-all duration-300 hover:border-[#19D8F2]/55"
              aria-label={`Open ${asset.title}`}
            >
              <div className="relative overflow-hidden">
                <DocumentaryImage
                  asset={asset}
                  treatment="architectural-frame"
                  frameClassName="aspect-[3/2] transition-transform duration-700 group-hover:scale-105"
                  showAttributionBar
                />
                <span className="absolute right-3 top-3 border border-[#EAF4FA]/20 bg-[#050B14]/75 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#19D8F2] backdrop-blur-md">
                  {badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-sm font-bold uppercase tracking-wide text-[#EAF4FA] transition-colors group-hover:text-[#19D8F2]">
                    {asset.title}
                  </h2>
                  <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.18em] text-[#7892A8]">
                    {CATEGORY_LABELS[asset.category]}
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#7892A8]/80">
                  {asset.locationLabel} · {asset.dimensions.width}×{asset.dimensions.height}
                </p>
              </div>
            </button>
          );
        })}
      </section>

      {/* Fullscreen Lightbox */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#050B14]/96 p-4 backdrop-blur-md sm:p-10"
          onClick={() => setActive(null)}
        >
          <div className="absolute left-4 top-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7892A8]">
            <span className="text-[#19D8F2]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(visible.length).padStart(2, '0')}
            </span>
            <span className="hidden sm:inline">
              · {CATEGORY_LABELS[active.category]} · {active.dimensions.width}×
              {active.dimensions.height}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close photo"
            className="absolute right-4 top-4 inline-flex cursor-pointer items-center gap-2 border border-[#7892A8]/40 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#EAF4FA] hover:border-[#19D8F2] hover:text-[#19D8F2]"
          >
            Close <X className="h-3.5 w-3.5" />
          </button>

          {visible.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  stepActive(-1);
                }}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer border border-[#7892A8]/35 bg-[#050B14]/80 p-2.5 text-[#EAF4FA] transition-colors hover:border-[#19D8F2] hover:text-[#19D8F2] sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  stepActive(1);
                }}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer border border-[#7892A8]/35 bg-[#050B14]/80 p-2.5 text-[#EAF4FA] transition-colors hover:border-[#19D8F2] hover:text-[#19D8F2] sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <figure
            className="max-h-full max-w-6xl px-8 sm:px-14"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={active.path}
              alt={active.alt}
              className="max-h-[70svh] w-full object-contain"
            />
            <figcaption className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="text-sm leading-relaxed text-[#7892A8]">
                <span className="block font-display text-base font-bold uppercase text-[#EAF4FA]">
                  {active.title}
                </span>
                {active.caption}
                <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.18em]">
                  {active.locationLabel} · {active.photographer} · {active.license.licenseName} ·{' '}
                  <a
                    href={active.license.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#19D8F2] hover:underline"
                  >
                    Source
                  </a>
                </span>
              </div>

              {active.path.startsWith('http') && (
                <a
                  href={active.path}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 border border-[#19D8F2]/40 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#19D8F2] transition-colors hover:bg-[#19D8F2] hover:text-[#050B14]"
                >
                  Open full-res <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </figcaption>
          </figure>
        </div>
      )}
    </PageFrame>
  );
}
