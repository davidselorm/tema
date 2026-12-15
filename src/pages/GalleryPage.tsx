import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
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

  const categories = useMemo(
    () => Array.from(new Set(MEDIA_MANIFEST.assets.map((asset) => asset.category))),
    [],
  );
  const visible = MEDIA_MANIFEST.assets.filter(
    (asset) => filter === 'all' || asset.category === filter,
  );

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [active]);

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
          {(['all', ...categories] as const).map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              aria-pressed={filter === category}
              className={`cursor-pointer border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                filter === category
                  ? 'border-[#19D8F2] text-[#19D8F2]'
                  : 'border-[#7892A8]/35 text-[#EAF4FA]/80 hover:border-[#19D8F2]/60'
              }`}
            >
              {category === 'all' ? 'All' : CATEGORY_LABELS[category]}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-[1480px] gap-8 px-5 sm:grid-cols-2 sm:px-10 lg:grid-cols-3">
        {visible.map((asset) => (
          <button
            key={asset.id}
            type="button"
            onClick={() => setActive(asset)}
            className="cursor-zoom-in text-left"
            aria-label={`Open ${asset.title}`}
          >
            <DocumentaryImage
              asset={asset}
              treatment="architectural-frame"
              frameClassName="aspect-[3/2]"
              showAttributionBar
            />
            <h2 className="mt-3 font-display text-sm font-bold uppercase tracking-wide">
              {asset.title}
            </h2>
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
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close photo"
            className="absolute right-4 top-4 inline-flex cursor-pointer items-center gap-2 border border-[#7892A8]/40 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#EAF4FA] hover:border-[#19D8F2] hover:text-[#19D8F2]"
          >
            Close <X className="h-3.5 w-3.5" />
          </button>
          <figure className="max-h-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
            <img
              src={active.path}
              alt={active.alt}
              className="max-h-[72svh] w-full object-contain"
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
            </figcaption>
          </figure>
        </div>
      )}
    </PageFrame>
  );
}
