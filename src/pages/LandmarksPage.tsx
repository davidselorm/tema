import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageFrame } from '@/components/layout/PageFrame';
import { DocumentaryImage } from '@/components/common/DocumentaryImage';
import { EditorialLabel } from '@/components/ui';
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
    <PageFrame title="Landmarks">
      <section className="mx-auto max-w-[1480px] px-5 pt-16 sm:px-10">
        <EditorialLabel prefix="line">Places that define Tema</EditorialLabel>
        <h1 className="type-chapter mt-5">
          The <span className="type-editorial normal-case italic text-[#19D8F2]">Landmarks</span>
        </h1>
        <p className="type-body-lead mt-6 max-w-2xl text-[#7892A8]">
          {LANDMARKS.length} documented landmarks backed by verified 2K–5.6K local photography. More
          are added as each place is confirmed against a citable source.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter landmarks">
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
                  className={`cursor-pointer border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                    filter === item.id
                      ? 'border-[#19D8F2] bg-[#19D8F2]/10 text-[#19D8F2]'
                      : 'border-[#7892A8]/25 text-[#7892A8] hover:border-[#7892A8]/60 hover:text-[#EAF4FA]'
                  }`}
                >
                  {item.label} <span className="opacity-70">({count})</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-5 font-mono text-[10px] uppercase tracking-[0.22em]">
            <Link to="/explore" className="text-[#19D8F2] hover:underline">
              Explore map →
            </Link>
            <Link to="/gallery" className="text-[#7892A8] hover:text-[#EAF4FA]">
              Full gallery →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-12 grid max-w-[1480px] gap-10 px-5 pb-12 sm:px-10 md:grid-cols-2">
        {visible.map((landmark, idx) => (
          <article
            key={landmark.id}
            className={`group overflow-hidden border border-[#7892A8]/16 bg-[#081522]/35 transition-colors hover:border-[#19D8F2]/45 ${
              idx === 0 && filter === 'all' ? 'md:col-span-2' : ''
            }`}
          >
            <div className="overflow-hidden">
              <DocumentaryImage
                asset={getMediaById(landmark.mediaId)}
                treatment="architectural-frame"
                frameClassName={`${
                  idx === 0 && filter === 'all' ? 'aspect-[21/9]' : 'aspect-[3/2]'
                } transition-transform duration-700 group-hover:scale-105`}
                showAttributionBar
              />
            </div>
            <div className="p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-[#EAF4FA] transition-colors group-hover:text-[#19D8F2]">
                  {landmark.name}
                </h2>
                <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.2em] text-[#19D8F2]">
                  {landmark.categoryLabel}
                </span>
              </div>
              <p className="type-body mt-2 text-[#7892A8]">{landmark.fact}</p>
              <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[#7892A8]/85">
                Source · {landmark.source}
              </p>
            </div>
          </article>
        ))}
      </section>
    </PageFrame>
  );
}
