import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PageFrame } from '@/components/layout/PageFrame';
import { DocumentaryImage } from '@/components/common/DocumentaryImage';
import { EditorialLabel } from '@/components/ui';
import { MEDIA_MANIFEST } from '@/data/media/media.registry';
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

export default function GalleryPage() {
  const [filter, setFilter] = useState<PhotographyCategory | 'all'>('all');
  const [active, setActive] = useState<MediaAsset | null>(null);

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

  // If filter changes while lightbox is open and hides current item, close gracefully
  useEffect(() => {
    if (active && !visible.some((item) => item.id === active.id)) {
      setActive(null);
    }
  }, [active, visible]);

  return (
    <PageFrame title="Gallery">
      <section className="mx-auto max-w-[1480px] px-5 pt-16 sm:px-10">
        <EditorialLabel prefix="line">Verified documentary photography</EditorialLabel>
        <h1 className="type-chapter mt-5">
          The <span className="type-editorial normal-case italic">Gallery</span>
        </h1>
        <p className="type-body-lead mt-6 max-w-2xl text-[#7892A8]">
          {MEDIA_MANIFEST.assets.length} genuine photographs of Tema, each with its photographer and
          licence. We only publish images we have confirmed show Tema — gaps are left visible, not
          filled with stock.
        </p>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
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
                className={`cursor-pointer border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                  filter === category
                    ? 'border-[#19D8F2] bg-[#19D8F2]/10 text-[#19D8F2]'
                    : 'border-[#7892A8]/25 text-[#7892A8] hover:border-[#7892A8]/60 hover:text-[#EAF4FA]'
                }`}
              >
                {category === 'all' ? 'All' : CATEGORY_LABELS[category]}{' '}
                <span className="opacity-70">({count})</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-[1480px] gap-6 px-5 sm:grid-cols-2 sm:px-10 lg:grid-cols-3">
        {visible.map((asset) => (
          <button
            key={asset.id}
            type="button"
            onClick={() => setActive(asset)}
            className="group cursor-pointer text-left"
            aria-label={`Open ${asset.title}`}
          >
            <DocumentaryImage
              asset={asset}
              treatment="architectural-frame"
              frameClassName="aspect-[3/2]"
              showAttributionBar
            />
            <div className="mt-3 flex items-baseline justify-between gap-3">
              <h2 className="font-display text-sm font-bold uppercase tracking-wide transition-colors group-hover:text-[#19D8F2]">
                {asset.title}
              </h2>
              <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.18em] text-[#7892A8]">
                {CATEGORY_LABELS[asset.category]}
              </span>
            </div>
          </button>
        ))}
      </section>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#050B14]/96 p-4 sm:p-10"
          onClick={() => setActive(null)}
        >
          <div className="absolute left-4 top-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7892A8]">
            <span className="text-[#19D8F2]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(visible.length).padStart(2, '0')}
            </span>
            <span className="hidden sm:inline">· {CATEGORY_LABELS[active.category]}</span>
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

          <figure className="max-h-full max-w-5xl px-8 sm:px-14" onClick={(event) => event.stopPropagation()}>
            <img
              src={active.path}
              alt={active.alt}
              className="max-h-[70svh] w-full object-contain"
            />
            <figcaption className="mt-4 text-sm leading-relaxed text-[#7892A8]">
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
              {visible.length > 1 && (
                <span className="mt-1.5 block font-mono text-[9px] uppercase tracking-[0.18em] text-[#7892A8]/70">
                  Use arrow keys to navigate · Esc to close
                </span>
              )}
            </figcaption>
          </figure>
        </div>
      )}
    </PageFrame>
  );
}
