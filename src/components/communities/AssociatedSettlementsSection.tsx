import { useState } from 'react';
import { Compass, Info, Maximize2, Navigation } from 'lucide-react';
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
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-10 lg:px-16 bg-[#080D12]/96 border-t border-[#F5F4EF]/10"
    >
      <div className="max-w-[1540px] w-full mx-auto">
        <div className="border-t border-[#F5F4EF]/15 pt-6 mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="font-mono-telemetry text-[11px] tracking-[0.28em] text-[#E5A94C] uppercase mb-3">
              BEYOND THE 26 COMMUNITIES · HARBOURS, INDUSTRY & NEIGHBOURING TOWNS
            </div>
            <h2 className="font-display text-3xl sm:text-5xl xl:text-6xl font-extrabold tracking-[-0.03em] text-[#F5F4EF]">
              WIDER TEMA & LANDMARKS
            </h2>
            <p className="text-sm sm:text-base text-[#929DA6] mt-3 leading-relaxed">
              Clearly distinguished from the 26 numbered TDC communities: Tema’s historic Ga
              settlement of Manhean, deep-water commercial and fishing harbours, Heavy and Light
              Industrial zones, and neighbouring coastal towns across Tema West, Kpone-Katamanso,
              and Ashaiman.
            </p>
          </div>
        </div>

        {/* Selector Ribbon + Asymmetric Showcase Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Directory List */}
          <div className="lg:col-span-4 border border-[#F5F4EF]/12 divide-y divide-[#F5F4EF]/10 bg-[#0A1118]">
            {ASSOCIATED_SETTLEMENTS.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left px-5 py-4 transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-[#101C27] border-l-2 border-l-[#54D6E8]'
                      : 'hover:bg-[#101C27]/55'
                  }`}
                >
                  <div>
                    <div className="font-mono-telemetry text-[9px] tracking-[0.18em] text-[#E5A94C] uppercase">
                      {item.category} · {item.municipality.replace(' Assembly', '')}
                    </div>
                    <div
                      className={`font-display text-base sm:text-lg font-bold mt-0.5 ${
                        isSelected ? 'text-[#54D6E8]' : 'text-[#F5F4EF]'
                      }`}
                    >
                      {item.name}
                    </div>
                  </div>
                  <span className="font-mono-telemetry text-[10px] text-[#929DA6]">→</span>
                </button>
              );
            })}
          </div>

          {/* Right Detailed Showcase */}
          <div className="lg:col-span-8 glass-editorial p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F5F4EF]/12 pb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#E5A94C]/45 bg-[#E5A94C]/10 text-[#E5A94C] font-mono-telemetry text-[10px] tracking-[0.15em] uppercase mb-3">
                  <Info className="w-3 h-3" />
                  <span>{active.municipality}</span>
                </span>
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#F5F4EF]">
                  {active.name}
                </h3>
                <p className="text-sm sm:text-base text-[#54D6E8] mt-1.5">{active.summary}</p>
              </div>

              <div className="flex flex-col items-start sm:items-end gap-2">
                <span className="flex items-center gap-1.5 font-mono-telemetry text-xs text-[#CBD5DC]">
                  <Compass className="w-3.5 h-3.5 text-[#54D6E8]" />
                  <span>{active.dms}</span>
                </span>
                <button
                  type="button"
                  onClick={() => onFly3DSettlement(active)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#54D6E8] text-[#080D12] font-mono-telemetry text-[10px] font-semibold tracking-[0.16em] uppercase hover:bg-[#7ae2f0] cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Fly 3D Camera Here</span>
                </button>
              </div>
            </div>

            <div className="p-3.5 bg-[#E5A94C]/8 border-l-2 border-[#E5A94C] text-xs sm:text-sm text-[#CBD5DC]">
              <strong className="font-mono-telemetry text-[10px] tracking-[0.16em] text-[#E5A94C] uppercase mr-2">
                Distinction:
              </strong>
              {active.distinctionNote}
            </div>

            <p className="text-sm sm:text-base text-[#CBD5DC] leading-relaxed">
              {active.description}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {active.highlights.map((h) => (
                <li
                  key={h}
                  className="p-4 bg-[#080D12]/65 border border-[#F5F4EF]/10 text-xs text-[#F5F4EF]/90 leading-relaxed"
                >
                  {h}
                </li>
              ))}
            </ul>

            {/* Photographic Sequence for this Settlement */}
            {photos.length > 0 ? (
              <div className="pt-4 border-t border-[#F5F4EF]/10 space-y-3">
                <div className="font-mono-telemetry text-[10px] tracking-[0.2em] text-[#54D6E8] uppercase">
                  VERIFIED DOCUMENTARY PHOTOGRAPHY ({photos.length} PLATES)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {photos.slice(0, 6).map((photo) => (
                    <figure key={photo.id} className="group">
                      <div className="relative aspect-[16/10] overflow-hidden border border-[#F5F4EF]/12 bg-[#101C27]">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <button
                          type="button"
                          onClick={() => onInspectPhoto(photo)}
                          aria-label={`Inspect ${photo.title}`}
                          className="absolute top-2 right-2 p-1.5 bg-[#080D12]/80 border border-[#F5F4EF]/20 text-[#F5F4EF] hover:text-[#54D6E8] cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <figcaption className="mt-1.5 text-[11px] text-[#929DA6] line-clamp-2">
                        {photo.title} · <span className="text-[#CBD5DC]">{photo.credit}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            ) : (
              <div className="pt-4 border-t border-[#F5F4EF]/10 text-xs text-[#929DA6]">
                Dedicated open-licensed ground photographs for {active.name} are pending field
                documentation. Click <strong className="text-[#F5F4EF]">Fly 3D Camera Here</strong>{' '}
                to inspect real high-resolution aerial satellite imagery directly.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
