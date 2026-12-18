import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { MeridianShell } from '@/components/meridian/MeridianShell';
import { getMediaById } from '@/data/media/media.registry';

type LandmarkCategory =
  | 'all'
  | 'maritime'
  | 'infrastructure'
  | 'wetland'
  | 'industry'
  | 'civic-markets';

interface Landmark {
  id: string;
  name: string;
  category: Exclude<LandmarkCategory, 'all'>;
  categoryLabel: string;
  fact: string;
  source: string;
  mediaId: string;
}

/** Only facts documented in the project's narrative data or media registry with a named source. */
const LANDMARKS: readonly Landmark[] = [
  {
    id: 'port',
    name: 'Port of Tema (GHTEM)',
    category: 'maritime',
    categoryLabel: 'Maritime',
    fact: 'Deep-water harbour opened in 1962, serving Ghana and landlocked neighbours across West Africa.',
    source: 'Ghana Ports and Harbours Authority / MarineRadar / U.S. Navy',
    mediaId: 'tema-port-vessel-entry-5k-01',
  },
  {
    id: 'harbour-panorama',
    name: 'Tema Harbour Intermodal Terminals',
    category: 'maritime',
    categoryLabel: 'Maritime',
    fact: 'Intermodal container berths and merchant shipping terminals linking sea freight with inland road corridors.',
    source: 'Vispelias, Wikimedia Commons (CC BY-SA 3.0)',
    mediaId: 'tema-harbour-panorama-5k-01',
  },
  {
    id: 'container-terminal-night',
    name: 'Container Terminal — Night Operations',
    category: 'maritime',
    categoryLabel: 'Maritime',
    fact: 'Floodlit stacks of shipping containers, gantry cranes, and docked vessels operating after dark at the Port of Tema.',
    source: 'SteKrueBe, Wikimedia Commons (CC BY-SA 3.0)',
    mediaId: 'tema-container-terminal-night-01',
  },
  {
    id: 'accra-tema-motorway',
    name: 'Accra–Tema Motorway',
    category: 'infrastructure',
    categoryLabel: 'Infrastructure',
    fact: 'Historic concrete expressway connecting Accra directly to Tema’s port, industrial zone, and planned communities.',
    source: 'Blaise Daniel Korley Ahumah, Wikimedia Commons (CC BY-SA 4.0)',
    mediaId: 'tema-accra-motorway-mist-01',
  },
  {
    id: 'valco-roundabout',
    name: 'VALCO Roundabout',
    category: 'infrastructure',
    categoryLabel: 'Infrastructure',
    fact: 'Major arterial junction connecting Tema’s heavy industrial belt, harbour access road, and residential grid.',
    source: 'Hiroo Yamagata, Wikimedia Commons (CC BY-SA 2.0)',
    mediaId: 'tema-valco-roundabout-01',
  },
  {
    id: 'sakumono',
    name: 'Sakumono Ramsar Site',
    category: 'wetland',
    categoryLabel: 'Wetland',
    fact: 'Ramsar-listed coastal lagoon wetland beside the Tema West coastline and rail line.',
    source: 'OpenStreetMap way 191244793 / Wikimedia Commons',
    mediaId: 'tema-sakumo-ramsar-coast-road-01',
  },
  {
    id: 'fishing-harbour',
    name: 'Tema Fishing Harbour',
    category: 'maritime',
    categoryLabel: 'Maritime',
    fact: 'Home to hundreds of traditional wooden fishing canoes operating alongside the industrial port.',
    source: 'USAID in Africa, Wikimedia Commons (Public Domain)',
    mediaId: 'tema-fishing-port-usaid-wide-01',
  },
  {
    id: 'ghacem',
    name: 'GHACEM Industrial Corridor',
    category: 'industry',
    categoryLabel: 'Industry',
    fact: 'Cement works and freight rail spurs in Tema’s heavy industrial area.',
    source: 'OpenStreetMap way 666646527 / Kweku Pozybhle Directs, Pexels',
    mediaId: 'tema-descent-industrial-ghacem-01',
  },
  {
    id: 'gpha-tower',
    name: 'GPHA Tower & Central Tema',
    category: 'civic-markets',
    categoryLabel: 'Civic & Markets',
    fact: 'Headquarters tower of the Ghana Ports and Harbours Authority framed by tree-lined avenues and adjacent logistics corridors.',
    source: 'Kweku Pozybhle Directs, Pexels',
    mediaId: 'tema-descent-cityscape-gpha-01',
  },
  {
    id: 'harbour-market',
    name: 'Tema Harbour Fish Market',
    category: 'civic-markets',
    categoryLabel: 'Civic & Markets',
    fact: 'Active harbourfront fish market where the morning catch of fish, shrimp, and crabs is sorted and sold in metal basins.',
    source: 'Angela L. Rak, Wikimedia Commons (CC BY-SA 4.0)',
    mediaId: 'tema-harbour-market-sellers-01',
  },
];

const FILTERS: ReadonlyArray<{ id: LandmarkCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'maritime', label: 'Maritime' },
  { id: 'infrastructure', label: 'Infrastructure' },
  { id: 'wetland', label: 'Wetland' },
  { id: 'industry', label: 'Industry' },
  { id: 'civic-markets', label: 'Civic & Markets' },
];

export default function LandmarksPage() {
  const [filter, setFilter] = useState<LandmarkCategory>('all');

  const visible = useMemo(
    () =>
      LANDMARKS.filter(
        (landmark) => filter === 'all' || landmark.category === filter,
      ),
    [filter],
  );

  return (
    <MeridianShell title="Landmarks" surface="dark">
      <section className="mx-auto max-w-[1440px] px-5 pt-28 sm:px-8 sm:pt-32">
        <div className="flex flex-col gap-6 border-b border-[#F4EFE6]/12 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-ed text-[10px] uppercase tracking-[0.24em] text-[#D4A359]">
              Field Monograph · 10 Documented Sites
            </p>
            <h1 className="font-serif-ed mt-4 text-5xl leading-[0.95] text-[#F4EFE6] sm:text-7xl">
              Places that <span className="italic text-[#D4A359]">anchor</span> the city
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#F4EFE6]/65 sm:text-base">
              Ten verified landmarks backed by 2K–5.6K local photography, spanning Tema’s deep-water
              shipping berths, historic motorway, Ramsar lagoon, and working markets.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 rounded-full bg-[#D4A359] px-5 py-2.5 font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#0D0C0A] transition-colors hover:bg-[#F4EFE6]"
            >
              Open Atlas <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-[#F4EFE6]/20 px-5 py-2.5 font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#F4EFE6] transition-colors hover:border-[#D4A359] hover:text-[#D4A359]"
            >
              Archive Plates <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filter landmarks">
          {FILTERS.map((item) => {
            const count =
              item.id === 'all'
                ? LANDMARKS.length
                : LANDMARKS.filter((l) => l.category === item.id).length;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={filter === item.id}
                className={`cursor-pointer rounded-full border px-4 py-1.5 font-mono-ed text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  filter === item.id
                    ? 'border-[#D4A359] bg-[#D4A359] text-[#0D0C0A]'
                    : 'border-[#F4EFE6]/16 text-[#F4EFE6]/65 hover:border-[#F4EFE6]/45 hover:text-[#F4EFE6]'
                }`}
              >
                {item.label} <span className="opacity-70">({count})</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Alternating Magazine Spreads */}
      <section className="mx-auto mt-14 max-w-[1440px] space-y-16 px-5 pb-24 sm:space-y-24 sm:px-8">
        {visible.map((landmark, idx) => {
          const asset = getMediaById(landmark.mediaId);
          const flipped = idx % 2 === 1;
          return (
            <article
              key={landmark.id}
              className="grid items-center gap-8 border-t border-[#F4EFE6]/10 pt-10 lg:grid-cols-12 lg:gap-12"
            >
              <div
                className={`overflow-hidden rounded-2xl border border-[#F4EFE6]/10 bg-[#161411] lg:col-span-7 ${
                  flipped ? 'lg:order-2' : ''
                }`}
              >
                {asset ? (
                  <img
                    src={asset.path}
                    alt={asset.alt}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />
                ) : (
                  <div className="aspect-[16/10] w-full bg-[#161411]" />
                )}
              </div>

              <div className={`flex flex-col justify-center lg:col-span-5 ${flipped ? 'lg:order-1' : ''}`}>
                <div className="flex items-center gap-3 font-mono-ed text-[10px] uppercase tracking-[0.22em]">
                  <span className="text-[#D4A359]">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="h-px w-8 bg-[#F4EFE6]/25" />
                  <span className="text-[#F4EFE6]/60">{landmark.categoryLabel}</span>
                </div>

                <h2 className="font-serif-ed mt-5 text-4xl leading-[1.02] text-[#F4EFE6] sm:text-5xl">
                  {landmark.name}
                </h2>

                <p className="mt-5 text-sm leading-relaxed text-[#F4EFE6]/72 sm:text-base">
                  {landmark.fact}
                </p>

                {asset && (
                  <p className="mt-4 font-mono-ed text-[10px] uppercase tracking-[0.16em] text-[#F4EFE6]/45">
                    Plate · {asset.dimensions.width}×{asset.dimensions.height}px
                  </p>
                )}

                <p className="mt-6 border-t border-[#F4EFE6]/10 pt-4 font-mono-ed text-[9px] uppercase tracking-[0.18em] text-[#F4EFE6]/50">
                  Source · {landmark.source}
                </p>
              </div>
            </article>
          );
        })}
      </section>
    </MeridianShell>
  );
}
