import { useState } from 'react';
import {
  ASSOCIATED_SETTLEMENTS,
  type AssociatedSettlement,
} from '../../data/associatedSettlements';
import { MEDIA_ARCHIVE, type ArchivePhoto } from '../../data/mediaArchive';

interface AssociatedSettlementsSectionProps {
  onInspectPhoto: (photo: ArchivePhoto) => void;
  onFly3DSettlement: (settlement: AssociatedSettlement) => void;
}

export function AssociatedSettlementsSection({
  onInspectPhoto,
  onFly3DSettlement,
}: AssociatedSettlementsSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(ASSOCIATED_SETTLEMENTS[0].id);
  const active =
    ASSOCIATED_SETTLEMENTS.find((s) => s.id === selectedId) ?? ASSOCIATED_SETTLEMENTS[0];

  const photos = active.photoIds
    .map((id) => MEDIA_ARCHIVE[id])
    .filter((p): p is ArchivePhoto => Boolean(p));

  return (
    <section
      id="associated-settlements"
      className="relative w-full bg-[#111113] py-28 sm:py-40 hairline-t"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C8A26A] mb-4">
              Beyond the Numbered Grid
            </p>
            <h2 className="font-editorial font-light text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.95] tracking-[-0.02em] text-[#F4F0E8]">
              Harbours, Industry <span className="italic text-[#C8A26A]">& Wider Tema</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#8E8B84] leading-[1.8]">
              Clearly distinguished from the 26 planned TDC communities: Tema’s ancestral Ga
              settlement of Manhean, the deep-water commercial and fishing harbours, Heavy and
              Light Industrial estates, and neighbouring towns across Tema West, Kpone-Katamanso,
              and Ashaiman.
            </p>
          </div>
        </div>

        {/* Clean Asymmetric Two-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Quiet Hairline Index */}
          <div className="lg:col-span-4 divide-y divide-[#F4F0E8]/10 hairline-t hairline-b">
            {ASSOCIATED_SETTLEMENTS.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className="group w-full py-4 sm:py-5 text-left flex items-baseline justify-between gap-4 cursor-pointer"
                >
                  <div>
                    <span
                      className={`font-editorial text-xl sm:text-2xl font-light transition-colors block ${
                        isSelected
                          ? 'text-[#C8A26A] italic'
                          : 'text-[#F4F0E8]/80 group-hover:text-[#F4F0E8]'
                      }`}
                    >
                      {item.name}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#5E5C57] mt-1 block">
                      {item.municipality.replace(' Assembly', '')}
                    </span>
                  </div>
                  <span
                    className={`text-xs transition-opacity ${
                      isSelected ? 'opacity-100 text-[#C8A26A]' : 'opacity-0 group-hover:opacity-60'
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Landmark Editorial Plate & Essay */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 hairline-b">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#C8A26A] mb-2">
                  {active.category} · {active.municipality}
                </p>
                <h3 className="font-editorial text-4xl sm:text-5xl font-light text-[#F4F0E8]">
                  {active.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onFly3DSettlement(active)}
                className="text-[11px] uppercase tracking-[0.22em] text-[#C8A26A] hover:text-[#F4F0E8] transition-colors shrink-0 cursor-pointer"
              >
                Explore in 3D Map →
              </button>
            </div>

            <p className="font-editorial italic text-2xl text-[#F4F0E8]/90 font-light">
              {active.summary}
            </p>

            <p className="text-sm sm:text-[15px] text-[#8E8B84] leading-[1.9]">
              {active.description}
            </p>

            <p className="text-xs text-[#5E5C57] italic leading-relaxed">
              Administrative distinction: {active.distinctionNote}
            </p>

            {/* Clean Untouched Photos */}
            {photos.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                {photos.slice(0, 4).map((photo) => (
                  <figure key={photo.id} className="group">
                    <button
                      type="button"
                      onClick={() => onInspectPhoto(photo)}
                      className="block w-full aspect-[16/10] overflow-hidden bg-[#141416] cursor-zoom-in"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </button>
                    <figcaption className="mt-2.5 text-xs text-[#8E8B84]">
                      {photo.title}{' '}
                      <span className="text-[#5E5C57]">· {photo.credit}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}

            {/* Quiet Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 hairline-t">
              {active.highlights.map((h) => (
                <p key={h} className="text-xs text-[#8E8B84] leading-relaxed">
                  {h}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
