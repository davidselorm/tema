import { PageFrame } from '@/components/layout/PageFrame';
import { DocumentaryImage } from '@/components/common/DocumentaryImage';
import { EditorialLabel } from '@/components/ui';
import { getMediaById } from '@/data/media/media.registry';

interface Landmark {
  id: string;
  name: string;
  fact: string;
  source: string;
  mediaId: string;
}

/** Only facts already documented in the project's narrative data with a named source. */
const LANDMARKS: readonly Landmark[] = [
  {
    id: 'port',
    name: 'Port of Tema',
    fact: 'Deep-water harbour opened in 1962, serving Ghana and landlocked neighbours.',
    source: 'Ghana Ports and Harbours Authority',
    mediaId: 'tema-descent-harbour-cranes-01',
  },
  {
    id: 'sakumono',
    name: 'Sakumono Ramsar Site',
    fact: 'Ramsar-listed coastal lagoon wetland beside the Tema West coastline.',
    source: 'Photograph: Wikimedia Commons (Sakumo Ramser site)',
    mediaId: 'tema-opening-aerial-01',
  },
  {
    id: 'fishing-harbour',
    name: 'Tema Fishing Harbour',
    fact: 'Home to hundreds of traditional wooden fishing canoes beside the industrial port.',
    source: 'Photograph: Pexels contributor 8613981',
    mediaId: 'tema-descent-fishing-boats-aerial-01',
  },
  {
    id: 'ghacem',
    name: 'GHACEM Industrial Corridor',
    fact: 'Cement works and freight rail spurs in Tema’s heavy industrial area.',
    source: 'Photograph: Kweku Pozybhle Directs, Pexels',
    mediaId: 'tema-descent-industrial-ghacem-01',
  },
];

export default function LandmarksPage() {
  return (
    <PageFrame title="Landmarks">
      <section className="mx-auto max-w-[1480px] px-5 pt-16 sm:px-10">
        <EditorialLabel prefix="line">Places that define Tema</EditorialLabel>
        <h1 className="type-chapter mt-5">
          The <span className="type-editorial normal-case italic">Landmarks</span>
        </h1>
        <p className="type-body-lead mt-6 max-w-2xl text-[#7892A8]">
          A first selection with confirmed photography. More landmarks are added as each one is
          verified against a source.
        </p>
      </section>

      <section className="mx-auto mt-12 grid max-w-[1480px] gap-10 px-5 sm:px-10 md:grid-cols-2">
        {LANDMARKS.map((landmark) => (
          <article key={landmark.id}>
            <DocumentaryImage
              asset={getMediaById(landmark.mediaId)}
              treatment="architectural-frame"
              frameClassName="aspect-[3/2]"
              showAttributionBar
            />
            <h2 className="mt-5 font-display text-2xl font-bold uppercase tracking-tight">
              {landmark.name}
            </h2>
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
