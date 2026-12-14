import { Compass } from 'lucide-react';
import {
  ASSOCIATED_SETTLEMENTS,
  type AssociatedSettlement,
} from '../../data/associatedSettlements';
import { MEDIA_ARCHIVE, type ArchivePhoto } from '../../data/mediaArchive';

interface AssociatedSettlementsSectionProps {
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
  onFly3DSettlement: (settlement: AssociatedSettlement) => void;
}

export function AssociatedSettlementsSection({
  onInspectPhoto,
  onFly3DSettlement,
}: AssociatedSettlementsSectionProps) {
  return (
    <section
      id="wider-tema"
      className="relative w-full border-t border-[#F3EFE6]/10 bg-[#0B1117] py-24 text-[#F3EFE6] sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12">
        <div className="grid gap-8 border-b border-[#F3EFE6]/12 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#C8A26A]">
              BEYOND THE 26 NUMBERED PRECINCTS · LANDMARKS & NEIGHBOURS
            </p>
            <h2 className="font-editorial mt-3 text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-[0.95] text-[#F3EFE6]">
              Wider Tema & <span className="italic text-[#C8A26A]">Associated Zones</span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#8A949E] lg:col-span-5">
            Distinct from TDC’s twenty-six numbered communities stand Tema’s ancestral fishing
            township, deep-water port, downwind industrial estates, coastal wetlands, and
            autonomous neighbouring municipalities — each documented with explicit administrative
            clarity.
          </p>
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
                className="group flex flex-col justify-between border-b border-[#F3EFE6]/12 pb-8"
              >
                <div>
                  {lead && (
                    <button
                      type="button"
                      onClick={() => onInspectPhoto(lead, photos)}
                      className="relative block aspect-[16/10] w-full overflow-hidden bg-[#07080A] text-left"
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
                    <span className="text-[#C8A26A]">{item.category}</span>
                    <span className="text-[#8A949E]">{item.dms}</span>
                  </div>

                  <h3 className="font-editorial mt-2 text-2xl font-light text-[#F3EFE6] sm:text-3xl">
                    {item.name}
                  </h3>

                  <p className="mt-2 font-mono-spatial text-[10px] leading-relaxed text-[#C8A26A]/80">
                    {item.municipality} — {item.distinctionNote}
                  </p>

                  <p className="mt-3 text-sm font-light leading-relaxed text-[#F3EFE6]/74">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-[#8A949E]">
                    {item.highlights.map((h) => (
                      <li key={h} className="border-l border-[#C8A26A]/35 pl-2.5">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between pt-4">
                  <span className="font-mono-spatial text-[10px] uppercase tracking-[0.2em] text-[#8A949E]">
                    {photos.length} Verified {photos.length === 1 ? 'Plate' : 'Plates'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onFly3DSettlement(item)}
                    className="inline-flex items-center gap-1.5 font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#F3EFE6] transition-colors hover:text-[#C8A26A]"
                    data-cursor="3D"
                  >
                    <Compass className="h-3.5 w-3.5 text-[#C8A26A]" />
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
