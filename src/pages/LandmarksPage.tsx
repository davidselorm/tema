import { Compass } from 'lucide-react';
import { ASSOCIATED_SETTLEMENTS } from '../data/associatedSettlements';
import { MEDIA_ARCHIVE, type ArchivePhoto } from '../data/mediaArchive';
import { useRouter } from '../lib/router';

interface LandmarksPageProps {
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
}

const TIMELINE = [
  {
    year: 'Pre-1950',
    title: 'Torman — Town of the Calabash',
    detail:
      'Indigenous Ga-Dangme fishing and farming community along the Gulf of Guinea shoreline, cultivating calabash gourds ("Tor") under traditional stool leadership.',
  },
  {
    year: '1952',
    title: 'Tema Development Corporation (TDC)',
    detail:
      'Roughly 166 km² acquired north of the proposed harbour site; Ghanaian pioneer architect Theodore S. Clerk, Maxwell Fry, and Jane Drew begin planning Africa’s landmark new town.',
  },
  {
    year: '1954–1959',
    title: 'Harbour Construction & Tema Manhean Resettlement',
    detail:
      'Sir William Halcrow & Partners engineer the deep-water breakwaters; indigenous residents resettle northeast to purpose-built Tema Manhean ("New Town"). First vessel Oti River berths in 1958.',
  },
  {
    year: '1960–1962',
    title: 'Doxiadis Ekistics Plan & Official Port Commissioning',
    detail:
      'Constantinos A. Doxiadis structures the numbered community grid aligned to coastal breezes; Port of Tema officially opens in February 1962 alongside TEMASCO (1961) and TOR (1963).',
  },
  {
    year: '2018',
    title: 'Tema West Municipal Assembly (L.I. 2317)',
    detail:
      'In March 2018, Tema West is carved out of TMA to govern Communities 2, 3, 5 and 13–20, Sakumono, and Lashibi — creating Greater Tema’s modern multi-municipal framework.',
  },
  {
    year: '2019–2024',
    title: 'MPS Terminal 3, Motorway Stack & Standard-Gauge Rail',
    detail:
      'MPS Terminal 3 expands container capacity to 3.0M TEUs on ~127 ha reclaimed seafront; the multi-tier Tema Motorway Interchange opens (2020) alongside the 96.7 km Tema–Mpakadan standard-gauge railway.',
  },
];

export function LandmarksPage({ onInspectPhoto }: LandmarksPageProps) {
  const { navigate } = useRouter();

  return (
    <div className="min-h-screen w-full bg-[#080B10] text-[#F4F1E9]">
      {/* Masthead */}
      <header className="relative flex min-h-[62vh] items-end overflow-hidden pb-16 pt-32 sm:pb-24">
        <img
          src={MEDIA_ARCHIVE.portContainersCranes.src}
          alt={MEDIA_ARCHIVE.portContainersCranes.alt}
          className="cinema-plate absolute inset-0 h-full w-full object-cover opacity-48"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080B10]/75 via-[#102A3A]/55 to-[#080B10]"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1480px] px-6 sm:px-12">
          <p className="font-mono-spatial text-[10px] uppercase tracking-[0.36em] text-[#C7A66A]">
            HISTORY, MARITIME INFRASTRUCTURE & WIDER TEMA
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.6rem,6.8vw,6rem)] font-bold uppercase leading-[0.92] tracking-[-0.03em] text-[#F4F1E9]">
            Landmarks &{' '}
            <span className="font-editorial font-normal italic normal-case text-[#C7A66A]">
              Living Heritage
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A5ADB5] sm:text-base">
            From ancestral Tema Manhean and the Greenwich Prime Meridian to MPS Terminal 3, the
            downwind Heavy Industrial Area, Sakumono Lagoon Ramsar Site, and explicit boundaries
            with neighbouring municipalities.
          </p>
        </div>
      </header>

      {/* WARM IVORY HISTORICAL TIMELINE */}
      <section className="w-full bg-[#F4F1E9] py-20 text-[#080B10] sm:py-28">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-12">
          <div className="border-b border-[#080B10]/14 pb-8">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#176080]">
              VERIFIED HISTORICAL CHRONOLOGY · TORMAN TO AFCTA HORIZON
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold uppercase tracking-[-0.02em] sm:text-5xl">
              Seven Decades in{' '}
              <span className="font-editorial font-normal italic normal-case text-[#176080]">
                Motion
              </span>
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {TIMELINE.map((item) => (
              <div key={item.year} className="border-t-2 border-[#176080] pt-5">
                <p className="font-display text-2xl font-bold text-[#176080]">{item.year}</p>
                <h3 className="font-editorial mt-2 text-2xl text-[#080B10]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4E5963]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ASYMMETRIC EDITORIAL SPREADS FOR ALL 9 WIDER TEMA ZONES */}
      <section className="bg-deep-ocean-surface w-full py-20 text-[#F4F1E9] sm:py-28">
        <div className="mx-auto max-w-[1480px] space-y-24 px-6 sm:px-12">
          {ASSOCIATED_SETTLEMENTS.map((item, idx) => {
            const photos = item.photoIds
              .map((id) => MEDIA_ARCHIVE[id])
              .filter((p): p is ArchivePhoto => Boolean(p));
            const lead = photos[0];
            const flipped = idx % 2 === 1;

            return (
              <article
                key={item.id}
                className="grid items-center gap-10 border-b border-[#F4F1E9]/14 pb-20 lg:grid-cols-12"
              >
                <div className={`lg:col-span-7 ${flipped ? 'lg:order-2' : ''}`}>
                  {lead && (
                    <button
                      type="button"
                      onClick={() => onInspectPhoto(lead, photos)}
                      className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#080B10]"
                      data-cursor="VIEW"
                    >
                      <img
                        src={lead.src}
                        alt={lead.alt}
                        loading="lazy"
                        className={`${
                          lead.medium === 'aerial-plate' ? 'cinema-plate-aerial' : 'cinema-plate'
                        } h-full w-full object-cover group-hover:scale-[1.04]`}
                      />
                    </button>
                  )}

                  {photos.length > 1 && (
                    <div className="mt-3 grid grid-cols-3 gap-3">
                      {photos.slice(1, 4).map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => onInspectPhoto(p, photos)}
                          className="aspect-[16/10] overflow-hidden bg-[#080B10]"
                          data-cursor="VIEW"
                        >
                          <img
                            src={p.src}
                            alt={p.alt}
                            loading="lazy"
                            className="h-full w-full object-cover opacity-85 transition-opacity hover:opacity-100"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className={`lg:col-span-5 ${flipped ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center justify-between gap-2 font-mono-spatial text-[10px] uppercase tracking-[0.26em]">
                    <span className="text-[#C7A66A]">
                      0{idx + 1} · {item.category}
                    </span>
                    <span className="text-[#A5ADB5]">{item.dms}</span>
                  </div>

                  <h2 className="font-display mt-3 text-3xl font-bold uppercase tracking-[-0.02em] text-[#F4F1E9] sm:text-4xl">
                    {item.name}
                  </h2>

                  <p className="mt-3 border-l-2 border-[#C7A66A] pl-3 font-mono-spatial text-[10px] leading-relaxed text-[#C7A66A]">
                    {item.municipality} — {item.distinctionNote}
                  </p>

                  <p className="mt-5 text-sm leading-[1.85] text-[#F4F1E9]/82">
                    {item.description}
                  </p>

                  <ul className="mt-6 space-y-2 text-xs text-[#A5ADB5]">
                    {item.highlights.map((h) => (
                      <li key={h} className="border-l border-[#176080] pl-3">
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => navigate(`/explore?focus=${item.id}`)}
                      className="inline-flex items-center gap-2 border border-[#C7A66A] bg-[#C7A66A] px-5 py-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-[#080B10] transition-colors hover:bg-transparent hover:text-[#F4F1E9]"
                    >
                      <Compass className="h-3.5 w-3.5" />
                      <span>Fly to in 3D Explorer</span>
                    </button>
                    <span className="font-mono-spatial text-[10px] uppercase tracking-[0.2em] text-[#A5ADB5]">
                      {photos.length} Verified {photos.length === 1 ? 'Plate' : 'Plates'}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
