import { useMemo, useState } from 'react';
import {
  ALL_ARCHIVE_PHOTOS,
  type ArchivePhoto,
  type GalleryTheme,
} from '../../data/mediaArchive';

interface PhotographicGallerySectionProps {
  onInspectPhoto: (photo: ArchivePhoto) => void;
}

const THEMES: { id: 'all' | GalleryTheme; label: string }[] = [
  { id: 'all', label: `All (${ALL_ARCHIVE_PHOTOS.length})` },
  { id: 'maritime', label: 'Maritime' },
  { id: 'heritage', label: 'Heritage' },
  { id: 'communities', label: 'Communities' },
  { id: 'industry', label: 'Industry' },
  { id: 'coast', label: 'Coastline' },
  { id: 'people', label: 'People' },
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
      className="relative w-full bg-[#111113] py-28 sm:py-40 hairline-t"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C8A26A] mb-4">
              Visual Archive · Verified Tema Photography
            </p>
            <h2 className="font-editorial font-light text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.95] text-[#F4F0E8]">
              The <span className="italic text-[#C8A26A]">Exhibition</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {THEMES.map((t) => {
              const active = activeTheme === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTheme(t.id)}
                  className={`pb-1.5 text-[11px] uppercase tracking-[0.2em] border-b transition-colors cursor-pointer ${
                    active
                      ? 'text-[#F4F0E8] border-[#C8A26A]'
                      : 'text-[#8E8B84] border-transparent hover:text-[#F4F0E8]'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pure Museum Photo Grid — Zero Overlaid Text, Zero Corner Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {photos.map((photo, idx) => {
            const spanWide = photo.orientation === 'wide' && idx % 4 === 0;
            return (
              <figure
                key={photo.id}
                className={`group ${spanWide ? 'md:col-span-2' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => onInspectPhoto(photo)}
                  className={`block w-full overflow-hidden bg-[#161618] cursor-zoom-in ${
                    spanWide ? 'aspect-[21/9]' : 'aspect-[16/10]'
                  }`}
                  aria-label={`View ${photo.title}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                  />
                </button>

                <figcaption className="mt-3.5 flex items-baseline justify-between gap-4">
                  <div>
                    <div className="font-editorial text-lg text-[#F4F0E8] font-light">
                      {photo.title}
                    </div>
                    <div className="text-[11px] text-[#5E5C57] mt-0.5">
                      {photo.locationLabel}
                    </div>
                  </div>
                  <a
                    href={photo.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] uppercase tracking-[0.16em] text-[#8E8B84] hover:text-[#C8A26A] transition-colors shrink-0"
                  >
                    {photo.credit} ↗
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
