import { ArrowUpRight, Compass } from 'lucide-react';
import {
  ASSOCIATED_SETTLEMENTS,
  type AssociatedSettlement,
} from '../../data/associatedSettlements';
import { MEDIA_ARCHIVE, type ArchivePhoto } from '../../data/mediaArchive';

interface AssociatedSettlementsSectionProps {
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
  onFly3DSettlement: (settlement: AssociatedSettlement) => void;
  onOpenLandmarksPage?: () => void;
}

export function AssociatedSettlementsSection({
  onInspectPhoto,
  onFly3DSettlement,
  onOpenLandmarksPage,
}: AssociatedSettlementsSectionProps) {
  return (
    <section
      id="wider-tema"
      className="bg-deep-ocean-surface relative w-full border-t border-[#176080]/35 py-24 text-[#F4F1E9] sm:py-36"
    >
      <div className="mx-auto max-w-[1480px] px-6 sm:px-12">
        <div className="grid gap-8 border-b border-[#F4F1E9]/14 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#C7A66A]">
              BEYOND THE 26 NUMBERED PRECINCTS · LANDMARKS & NEIGHBOURS
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.4rem,5.4vw,4.8rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-[#F4F1E9]">
              Wider Tema &{' '}
              <span className="font-editorial font-normal italic normal-case text-[#C7A66A]">
                Associated Zones
              </span>
            </h2>
          </div>
          <div className="flex flex-col items-start justify-between gap-5 lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#A5ADB5]">
              Distinct from TDC’s twenty-six numbered communities stand Tema’s ancestral fishing
              township, deep-water port, downwind industrial estates, coastal wetlands, and
              autonomous neighbouring municipalities — each documented with explicit administrative
              clarity.
            </p>
            {onOpenLandmarksPage && (
              <button
                type="button"
                onClick={onOpenLandmarksPage}
                className="inline-flex items-center gap-2 border-b border-[#C7A66A] pb-1 font-display text-[11px] font-medium uppercase tracking-[0.22em] text-[#C7A66A] transition-colors hover:text-[#F4F1E9]"
              >
                <span>Open Full Landmarks & Heritage Page</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {ASSOCIATED_SETTLEMENTS.map((item) => {
            const photos = item.photoIds
              .map((id) => MEDIA_ARCHIVE[id])
              .filter((p): p is ArchivePhoto => Boolean(p));
            const lead = photos[0];

            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between border-b border-[#F4F1E9]/14 pb-8"
              >
                <div>
                  {lead && (
                    <button
                      type="button"
                      onClick={() => onInspectPhoto(lead, photos)}
                      className="relative block aspect-[16/10] w-full overflow-hidden bg-[#080B10] text-left"
                      data-cursor="VIEW"
                    >
                      <img
                        src={lead.src}
                        alt={lead.alt}
                        loading="lazy"
                        className={`${
                          lead.medium === 'aerial-plate' ? 'cinema-plate-aerial' : 'cinema-plate'
                        } h-full w-full object-cover group-hover:scale-[1.05]`}
                      />
                    </button>
                  )}

                  <div className="mt-5 flex items-center justify-between gap-2 font-mono-spatial text-[9px] uppercase tracking-[0.24em]">
                    <span className="text-[#C7A66A]">{item.category}</span>
                    <span className="text-[#A5ADB5]">{item.dms}</span>
                  </div>

                  <h3 className="font-editorial mt-2 text-2xl font-normal text-[#F4F1E9] sm:text-3xl">
                    {item.name}
                  </h3>

                  <p className="mt-2 font-mono-spatial text-[10px] leading-relaxed text-[#C7A66A]/85">
                    {item.municipality} — {item.distinctionNote}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#F4F1E9]/76">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-[#A5ADB5]">
                    {item.highlights.map((h) => (
                      <li key={h} className="border-l border-[#176080] pl-2.5">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between pt-4">
                  <span className="font-mono-spatial text-[10px] uppercase tracking-[0.2em] text-[#A5ADB5]">
                    {photos.length} Verified {photos.length === 1 ? 'Plate' : 'Plates'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onFly3DSettlement(item)}
                    className="inline-flex items-center gap-1.5 font-display text-[10px] font-medium uppercase tracking-[0.2em] text-[#F4F1E9] transition-colors hover:text-[#C7A66A]"
                    data-cursor="3D"
                  >
                    <Compass className="h-3.5 w-3.5 text-[#C7A66A]" />
                    <span>Locate in 3D</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
