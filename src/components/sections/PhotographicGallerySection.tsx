import { useMemo, useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  ALL_ARCHIVE_PHOTOS,
  type ArchivePhoto,
  type GalleryTheme,
} from '../../data/mediaArchive';

interface PhotographicGallerySectionProps {
  onInspectPhoto: (photo: ArchivePhoto) => void;
}

const THEMES: { id: 'all' | GalleryTheme; label: string }[] = [
  { id: 'all', label: `Full Archive (${ALL_ARCHIVE_PHOTOS.length})` },
  { id: 'maritime', label: 'Port & Maritime' },
  { id: 'heritage', label: 'Fishing & Heritage' },
  { id: 'communities', label: 'Communities & Urban' },
  { id: 'industry', label: 'Industry & Mobility' },
  { id: 'coast', label: 'Coast & Lagoons' },
  { id: 'people', label: 'People & Markets' },
];

export function PhotographicGallerySection({
  onInspectPhoto,
}: PhotographicGallerySectionProps) {
  const [activeTheme, setActiveTheme] = useState<'all' | GalleryTheme>('all');

  const photos = useMemo(
    () =>
      activeTheme === 'all'
        ? ALL_ARCHIVE_PHOTOS
        : ALL_ARCHIVE_PHOTOS.filter((p) => p.theme === activeTheme),
    [activeTheme],
  );

  return (
    <section
      id="gallery"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-10 lg:px-16 bg-[#080D12] border-t border-[#F5F4EF]/10"
    >
      <div className="max-w-[1540px] w-full mx-auto">
        <div className="border-t border-[#F5F4EF]/15 pt-6 mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="font-mono-telemetry text-[11px] tracking-[0.28em] text-[#54D6E8] uppercase mb-3">
              CURATED VISUAL ARCHIVE · ZERO STOCK SUBSTITUTES
            </div>
            <h2 className="font-display text-3xl sm:text-5xl xl:text-6xl font-extrabold tracking-[-0.03em] text-[#F5F4EF]">
              TEMA IN HIGH DEFINITION
            </h2>
            <p className="text-sm sm:text-base text-[#929DA6] mt-3 leading-relaxed">
              Every photograph below has been individually audited for resolution, composition, and
              verified Tema provenance — spanning 4K drone coastal views, 8.5K harbour panoramas,
              1911 archival plates, night port operations, and everyday life across the city.
            </p>
          </div>
        </div>

        {/* Theme Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTheme(t.id)}
              className={`px-3.5 py-2 font-mono-telemetry text-[10px] tracking-[0.16em] uppercase border transition-colors cursor-pointer ${
                activeTheme === t.id
                  ? 'bg-[#54D6E8] text-[#080D12] border-[#54D6E8] font-semibold'
                  : 'bg-[#101C27]/60 text-[#CBD5DC] border-[#F5F4EF]/12 hover:border-[#F5F4EF]/35'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Asymmetric Editorial Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, idx) => {
            const isHeroWide = photo.orientation === 'wide' && idx % 5 === 0;
            return (
              <figure
                key={photo.id}
                className={`group flex flex-col ${isHeroWide ? 'md:col-span-2' : ''}`}
              >
                <div
                  className={`relative overflow-hidden border border-[#F5F4EF]/12 bg-[#101C27] ${
                    isHeroWide ? 'aspect-[21/9]' : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080D12]/85 via-transparent to-[#080D12]/15 pointer-events-none" />

                  <span className="absolute top-3 left-3 px-2 py-0.5 bg-[#080D12]/82 font-mono-telemetry text-[9px] tracking-[0.16em] text-[#54D6E8] uppercase">
                    {photo.resolution}
                  </span>

                  <button
                    type="button"
                    onClick={() => onInspectPhoto(photo)}
                    aria-label={`Inspect ${photo.title}`}
                    className="absolute top-3 right-3 p-2 bg-[#080D12]/80 border border-[#F5F4EF]/18 text-[#F5F4EF] hover:text-[#54D6E8] cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>

                  <div className="absolute bottom-3 left-3.5 right-3.5">
                    <div className="font-mono-telemetry text-[9px] tracking-[0.18em] text-[#E5A94C] uppercase">
                      {photo.locationLabel}
                    </div>
                    <div className="font-display text-sm sm:text-base font-bold text-[#F5F4EF] mt-0.5">
                      {photo.title}
                    </div>
                  </div>
                </div>

                <figcaption className="mt-2.5 flex items-center justify-between gap-2 font-mono-telemetry text-[9.5px] text-[#929DA6]">
                  <span className="truncate">{photo.credit}</span>
                  <a
                    href={photo.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#54D6E8]/80 hover:text-[#54D6E8] shrink-0"
                  >
                    <span>{photo.license}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
