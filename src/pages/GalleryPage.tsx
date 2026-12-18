import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { MeridianShell } from '@/components/meridian/MeridianShell';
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
    () => getMediaById('tema-port-vessel-entry-5k-01') ?? MEDIA_MANIFEST.assets[0],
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
    <MeridianShell title="Visual Archive" surface="dark">
      {/* Exhibition Banner */}
      <section className="relative overflow-hidden border-b border-[#F4EFE6]/10">
        <div className="absolute inset-0">
          {heroAsset && (
            <img
              src={heroAsset.path}
              alt={heroAsset.alt}
              className="h-full w-full object-cover opacity-35"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0A] via-[#0D0C0A]/75 to-[#0D0C0A]/55" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-14 pt-32 sm:px-8 sm:pt-40">
          <p className="font-mono-ed text-[10px] uppercase tracking-[0.24em] text-[#D4A359]">
            Verified Exhibition · {MEDIA_MANIFEST.assets.length} Local Plates
          </p>
          <h1 className="font-serif-ed mt-4 text-5xl leading-[0.95] text-[#F4EFE6] sm:text-7xl">
            Visual <span className="italic text-[#D4A359]">Archive</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#F4EFE6]/72 sm:text-base">
            Authentic photographs of Tema — from 5.6K deep-water approaches and misty motorway
            corridors to artisanal fishing canoes — catalogued with photographer credit and licence.
          </p>

          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter archive by category">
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
                  className={`cursor-pointer rounded-full border px-4 py-1.5 font-mono-ed text-[10px] uppercase tracking-[0.18em] backdrop-blur-md transition-colors ${
                    filter === category
                      ? 'border-[#D4A359] bg-[#D4A359] text-[#0D0C0A]'
                      : 'border-[#F4EFE6]/18 bg-[#0D0C0A]/55 text-[#F4EFE6]/75 hover:border-[#F4EFE6]/50 hover:text-[#F4EFE6]'
                  }`}
                >
                  {category === 'all' ? 'All Plates' : CATEGORY_LABELS[category]}{' '}
                  <span className="opacity-70">({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Exhibition Grid */}
      <section className="mx-auto mt-12 max-w-[1440px] px-5 pb-24 sm:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((asset) => {
            const badge = getResolutionBadge(asset.dimensions.width);
            return (
              <button
                key={asset.id}
                type="button"
                onClick={() => setActive(asset)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#F4EFE6]/10 bg-[#161411] text-left transition-all duration-300 hover:border-[#D4A359]/55"
                aria-label={`Inspect ${asset.title}`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={asset.path}
                    alt={asset.alt}
                    className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-[#F4EFE6]/20 bg-[#0D0C0A]/75 px-2.5 py-0.5 font-mono-ed text-[9px] font-medium uppercase tracking-[0.16em] text-[#D4A359] backdrop-blur-md">
                    {badge}
                  </span>
                  <span className="absolute right-3 top-3 rounded-full border border-[#F4EFE6]/20 bg-[#0D0C0A]/75 p-1.5 text-[#F4EFE6]/75 opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-serif-ed text-2xl leading-tight text-[#F4EFE6] transition-colors group-hover:text-[#D4A359]">
                      {asset.title}
                    </h2>
                    <span className="shrink-0 pt-1 font-mono-ed text-[9px] uppercase tracking-[0.16em] text-[#F4EFE6]/45">
                      {CATEGORY_LABELS[asset.category]}
                    </span>
                  </div>
                  <p className="mt-3 font-mono-ed text-[9px] uppercase tracking-[0.16em] text-[#F4EFE6]/50">
                    {asset.locationLabel} · {asset.dimensions.width}×{asset.dimensions.height}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0D0C0A]/96 p-4 backdrop-blur-xl sm:p-10"
          onClick={() => setActive(null)}
        >
          <div className="absolute left-5 top-5 flex items-center gap-3 font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#F4EFE6]/60">
            <span className="text-[#D4A359]">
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
            aria-label="Close plate"
            className="absolute right-5 top-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#F4EFE6]/25 px-4 py-1.5 font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#F4EFE6] transition-colors hover:border-[#D4A359] hover:text-[#D4A359]"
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
                aria-label="Previous plate"
                className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full border border-[#F4EFE6]/20 bg-[#161411]/90 p-2.5 text-[#F4EFE6] transition-colors hover:border-[#D4A359] hover:text-[#D4A359] sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  stepActive(1);
                }}
                aria-label="Next plate"
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full border border-[#F4EFE6]/20 bg-[#161411]/90 p-2.5 text-[#F4EFE6] transition-colors hover:border-[#D4A359] hover:text-[#D4A359] sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <figure
            className="max-h-full max-w-6xl px-6 sm:px-14"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={active.path}
              alt={active.alt}
              className="max-h-[70svh] w-full rounded-xl object-contain"
            />
            <figcaption className="mt-5 flex flex-col justify-between gap-3 border-t border-[#F4EFE6]/12 pt-4 sm:flex-row sm:items-end">
              <div>
                <span className="font-serif-ed text-3xl text-[#F4EFE6]">{active.title}</span>
                <p className="mt-1 max-w-2xl text-sm text-[#F4EFE6]/70">{active.caption}</p>
              </div>
              <p className="shrink-0 font-mono-ed text-[9px] uppercase tracking-[0.18em] text-[#F4EFE6]/55">
                {active.photographer} · {active.license.licenseName} ·{' '}
                <a
                  href={active.license.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#D4A359] hover:underline"
                >
                  Source
                </a>
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </MeridianShell>
  );
}
