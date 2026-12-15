import { Link } from 'react-router-dom';
import { DocumentaryImage } from '@/components/common/DocumentaryImage';
import { EditorialLabel } from '@/components/ui';
import { getMediaById } from '@/data/media/media.registry';

interface JourneyCard {
  to: string;
  label: string;
  title: string;
  blurb: string;
  mediaId: string;
}

const CARDS: readonly JourneyCard[] = [
  {
    to: '/explore',
    label: '01 · Map',
    title: 'Explore the city',
    blurb: 'An interactive map of Tema’s planned communities, built only from sourced locations.',
    mediaId: 'tema-sakumo-ramsar-coast-road-01',
  },
  {
    to: '/communities',
    label: '02 · People & places',
    title: 'The 26 communities',
    blurb: 'Meet each numbered community, with verified details and clear gaps where research continues.',
    mediaId: 'tema-descent-cityscape-gpha-01',
  },
  {
    to: '/landmarks',
    label: '03 · Landmarks',
    title: 'Harbour, wetland, industry',
    blurb: 'The places that made Tema Ghana’s gateway.',
    mediaId: 'tema-descent-harbour-cranes-01',
  },
  {
    to: '/gallery',
    label: '04 · Gallery',
    title: 'Documentary photography',
    blurb: 'Genuine photographs of Tema, each credited and licensed.',
    mediaId: 'tema-fishermen-canoes-arrival-01',
  },
];

/**
 * Closing section of the home scroll: hands the visitor from the narrative into the explorable site.
 */
export function JourneyContinues() {
  return (
    <section
      id="continue-the-journey"
      className="relative border-t border-[#7892A8]/16 bg-[#050B14] px-5 py-24 sm:px-10"
    >
      <div className="mx-auto max-w-[1480px]">
        <EditorialLabel prefix="line">Continue the journey</EditorialLabel>
        <h2 className="type-chapter mt-5 max-w-3xl">
          Now see it{' '}
          <span className="type-editorial normal-case italic">up close.</span>
        </h2>

        <div className="mt-14 grid gap-px bg-[#7892A8]/14 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((card) => (
            <Link
              key={card.to}
              to={card.to}
              className="group flex flex-col bg-[#050B14] transition-colors hover:bg-[#081522]"
            >
              <DocumentaryImage
                asset={getMediaById(card.mediaId)}
                treatment="architectural-frame"
                frameClassName="aspect-[4/3]"
              />
              <div className="flex flex-1 flex-col p-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#19D8F2]">
                  {card.label}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold uppercase tracking-tight">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#7892A8]">{card.blurb}</p>
                <span className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#EAF4FA] transition-colors group-hover:text-[#19D8F2]">
                  Enter →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
