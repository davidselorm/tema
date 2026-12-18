import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageFrame } from '@/components/layout/PageFrame';
import { DocumentaryImage } from '@/components/common/DocumentaryImage';
import { EditorialLabel } from '@/components/ui';
import { getMediaById } from '@/data/media/media.registry';

type LandmarkCategory = 'all' | 'maritime' | 'wetland' | 'industry' | 'civic-markets';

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
    name: 'Port of Tema',
    category: 'maritime',
    categoryLabel: 'Maritime',
    fact: 'Deep-water harbour opened in 1962, serving Ghana and landlocked neighbours.',
    source: 'Ghana Ports and Harbours Authority',
    mediaId: 'tema-descent-harbour-cranes-01',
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
    id: 'sakumono',
    name: 'Sakumono Ramsar Site',
    category: 'wetland',
    categoryLabel: 'Wetland',
    fact: 'Ramsar-listed coastal lagoon wetland beside the Tema West coastline.',
    source: 'Photograph: Wikimedia Commons (Sakumo Ramsar site)',
    mediaId: 'tema-opening-aerial-01',
  },
  {
    id: 'fishing-harbour',
    name: 'Tema Fishing Harbour',
    category: 'maritime',
    categoryLabel: 'Maritime',
    fact: 'Home to hundreds of traditional wooden fishing canoes beside the industrial port.',
    source: 'Photograph: Pexels contributor 8613981',
    mediaId: 'tema-descent-fishing-boats-aerial-01',
  },
  {
    id: 'ghacem',
    name: 'GHACEM Industrial Corridor',
    category: 'industry',
    categoryLabel: 'Industry',
    fact: 'Cement works and freight rail spurs in Tema’s heavy industrial area.',
    source: 'Photograph: Kweku Pozybhle Directs, Pexels',
    mediaId: 'tema-descent-industrial-ghacem-01',
  },
  {
    id: 'gpha-tower',
    name: 'GPHA Tower & Central Tema',
    category: 'civic-markets',
    categoryLabel: 'Civic & Markets',
    fact: 'Headquarters tower of the Ghana Ports and Harbours Authority framed by tree-lined avenues and adjacent logistics corridors.',
    source: 'Photograph: Kweku Pozybhle Directs, Pexels',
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
          The <span className="type-editorial normal-case italic">Landmarks</span>
        </h1>
        <p className="type-body-lead mt-6 max-w-2xl text-[#7892A8]">
          {LANDMARKS.length} documented landmarks backed by confirmed photography. More are added as
          each place is verified against a citable source.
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

      <section className="mx-auto mt-12 grid max-w-[1480px] gap-10 px-5 sm:px-10 md:grid-cols-2">
        {visible.map((landmark) => (
          <article key={landmark.id}>
            <DocumentaryImage
              asset={getMediaById(landmark.mediaId)}
              treatment="architectural-frame"
              frameClassName="aspect-[3/2]"
              showAttributionBar
            />
            <div className="mt-5 flex items-baseline justify-between gap-3">
              <h2 className="font-display text-2xl font-bold uppercase tracking-tight">
                {landmark.name}
              </h2>
              <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.2em] text-[#19D8F2]">
                {landmark.categoryLabel}
              </span>
            </div>
            <p className="type-body mt-2 text-[#7892A8]">{landmark.fact}</p>
            <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[#7892A8]">
              Source · {landmark.source}
            </p>
          </article>
        ))}
      </section>
    </PageFrame>
  );
}
