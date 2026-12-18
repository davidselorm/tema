import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { DocumentaryImage } from '@/components/common/DocumentaryImage';
import { EditorialLabel } from '@/components/ui';
import { COMMUNITIES_REGISTRY } from '@/data/communities/communities.registry';
import { GEO_LOCATIONS_REGISTRY } from '@/data/geography/locations.registry';
import { MEDIA_MANIFEST, getMediaById } from '@/data/media/media.registry';

interface JourneyCard {
  to: string;
  label: string;
  title: string;
  blurb: string;
  mediaId: string;
  spanClass?: string;
  aspectClass?: string;
}

const CARDS: readonly JourneyCard[] = [
  {
    to: '/explore',
    label: '01 · Interactive Map',
    title: 'Explore the city',
    blurb:
      'Navigate Tema’s planned communities and sourced landmarks across a live dark-mode MapLibre canvas.',
    mediaId: 'tema-port-vessel-entry-5k-01',
    spanClass: 'lg:col-span-7',
    aspectClass: 'aspect-[16/9]',
  },
  {
    to: '/communities',
    label: '02 · Planned Grid',
    title: 'The 26 communities',
    blurb:
      'Search and filter every numbered community from Doxiadis’s masterplan with transparent verification status.',
    mediaId: 'tema-descent-cityscape-gpha-01',
    spanClass: 'lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    to: '/landmarks',
    label: '03 · Icons & Corridors',
    title: 'Harbour, motorway, wetland',
    blurb: 'Ten sourced landmarks spanning maritime trade, coastal wetlands, motorway corridors, and industry.',
    mediaId: 'tema-accra-motorway-mist-01',
    spanClass: 'lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    to: '/gallery',
    label: '04 · Exhibition',
    title: 'Documentary photography',
    blurb:
      'Genuine photographs of Tema, each credited, licensed, and browsable in fullscreen with keyboard controls.',
    mediaId: 'tema-fishing-port-usaid-wide-01',
    spanClass: 'lg:col-span-7',
    aspectClass: 'aspect-[16/9]',
  },
];

/**
 * Redesigned editorial closing showcase of the homepage:
 * bridges the narrative descent into the live map, community directory, landmarks, and gallery.
 */
export function JourneyContinues() {
  const verifiedNodes = COMMUNITIES_REGISTRY.filter(
    (c) => c.coordinates?.verificationStatus === 'verified',
  ).length;

  return (
    <section
      id="continue-the-journey"
      className="relative overflow-hidden border-t border-[#7892A8]/18 bg-[#040911] px-5 py-24 sm:px-10 sm:py-32"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[960px] -translate-x-1/2 rounded-full bg-[#19D8F2]/6 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1480px]">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <EditorialLabel prefix="line">Continue the journey</EditorialLabel>
            <h2 className="type-chapter mt-5 max-w-3xl">
              Now see it{' '}
              <span className="type-editorial normal-case italic text-[#19D8F2]">up close.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#7892A8]">
            Every map point, landmark fact, and documentary frame below is sourced, credited, and
            separated cleanly from pending research.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-px border border-[#7892A8]/16 bg-[#7892A8]/16 sm:grid-cols-4">
          <div className="bg-[#050B14] px-6 py-5">
            <div className="font-mono text-3xl font-bold text-[#EAF4FA]">
              {COMMUNITIES_REGISTRY.length}
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7892A8]">
              Planned Communities
            </div>
          </div>
          <div className="bg-[#050B14] px-6 py-5">
            <div className="font-mono text-3xl font-bold text-[#19D8F2]">{verifiedNodes}</div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7892A8]">
              Verified OSM Nodes
            </div>
          </div>
          <div className="bg-[#050B14] px-6 py-5">
            <div className="font-mono text-3xl font-bold text-[#EAF4FA]">
              {MEDIA_MANIFEST.assets.length}
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7892A8]">
              Authentic Plates
            </div>
          </div>
          <div className="bg-[#050B14] px-6 py-5">
            <div className="font-mono text-3xl font-bold text-[#F59E0B]">
              {GEO_LOCATIONS_REGISTRY.length}
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7892A8]">
              Mapped Landmarks
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {CARDS.map((card) => (
            <Link
              key={card.to}
              to={card.to}
              className={`group relative flex flex-col overflow-hidden border border-[#7892A8]/18 bg-[#081522]/45 transition-all duration-500 hover:border-[#19D8F2]/55 hover:bg-[#081522]/85 ${card.spanClass ?? ''}`}
            >
              <div className="relative overflow-hidden">
                <DocumentaryImage
                  asset={getMediaById(card.mediaId)}
                  treatment="architectural-frame"
                  frameClassName={`${card.aspectClass ?? 'aspect-[16/10]'} transition-transform duration-700 group-hover:scale-105`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050B14]/85 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 border border-[#EAF4FA]/20 bg-[#050B14]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#19D8F2] backdrop-blur-md">
                  {card.label}
                </span>
              </div>

              <div className="flex flex-1 items-end justify-between gap-4 p-6 sm:p-8">
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#EAF4FA] transition-colors group-hover:text-[#19D8F2] sm:text-3xl">
                    {card.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#7892A8]">
                    {card.blurb}
                  </p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#7892A8]/30 text-[#EAF4FA] transition-all duration-300 group-hover:border-[#19D8F2] group-hover:bg-[#19D8F2] group-hover:text-[#050B14]">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
