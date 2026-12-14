import { useMemo } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { COMMUNITIES_26 } from '../data/communities26';
import { COMMUNITY_COMMISSION_BRIEFS } from '../data/commissioningPlan';
import { MEDIA_ARCHIVE, type ArchivePhoto } from '../data/mediaArchive';
import { getNeighbouringCommunities } from '../lib/imagePreload';
import { useRouter } from '../lib/router';
import { CommunityMiniMap } from '../components/communities/CommunityMiniMap';

interface CommunityDetailPageProps {
  communityId: string;
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
  onOpenAssetDatabase: () => void;
}

export function CommunityDetailPage({
  communityId,
  onInspectPhoto,
  onOpenAssetDatabase,
}: CommunityDetailPageProps) {
  const { navigate } = useRouter();

  const index = COMMUNITIES_26.findIndex((c) => c.id === communityId);
  const community = COMMUNITIES_26[index >= 0 ? index : 0];
  const prevCommunity =
    COMMUNITIES_26[(index - 1 + COMMUNITIES_26.length) % COMMUNITIES_26.length];
  const nextCommunity = COMMUNITIES_26[(index + 1) % COMMUNITIES_26.length];

  const photos = useMemo(
    () =>
      community.photoIds
        .map((id) => MEDIA_ARCHIVE[id])
        .filter((p): p is ArchivePhoto => Boolean(p)),
    [community],
  );

  const neighbours = useMemo(() => getNeighbouringCommunities(community, 4), [community]);
  const commissionBrief = useMemo(
    () => COMMUNITY_COMMISSION_BRIEFS.find((b) => b.communityNumber === community.number),
    [community.number],
  );

  const leadPhoto = photos[0];

  return (
    <article className="min-h-screen w-full bg-[#080B10] text-[#F4F1E9]">
      {/* FULL-BLEED CINEMATIC COMMUNITY HERO */}
      <header className="relative flex min-h-[78vh] w-full items-end overflow-hidden bg-[#080B10] pb-14 pt-28 sm:min-h-[84vh] sm:pb-20">
        {leadPhoto && (
          <img
            src={leadPhoto.src}
            alt={leadPhoto.alt}
            className={`${
              leadPhoto.medium === 'aerial-plate' ? 'cinema-plate-aerial' : 'cinema-plate'
            } absolute inset-0 h-full w-full object-cover opacity-72`}
          />
        )}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B10] via-[#102A3A]/52 to-[#080B10]/70"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1480px] px-6 sm:px-12">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-3 font-mono-spatial text-[10px] uppercase tracking-[0.26em] text-[#A5ADB5]">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="transition-colors hover:text-[#C7A66A]"
            >
              Home
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => navigate('/communities')}
              className="transition-colors hover:text-[#C7A66A]"
            >
              26 Communities
            </button>
            <span>/</span>
            <span className="text-[#C7A66A]">{community.shortName}</span>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 font-mono-spatial text-[10px] uppercase tracking-[0.3em]">
                <span className="border border-[#C7A66A]/65 bg-[#080B10]/75 px-3 py-1 text-[#C7A66A]">
                  {community.municipality}
                </span>
                <span className="border border-[#176080]/70 bg-[#102A3A]/75 px-3 py-1 text-[#F4F1E9]">
                  {community.sector}
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-4 sm:gap-6">
                <span className="font-display text-4xl font-bold text-[#C7A66A] sm:text-6xl">
                  {String(community.number).padStart(2, '0')}
                </span>
                <h1 className="font-display text-[clamp(2.4rem,6.5vw,5.8rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#F4F1E9]">
                  {community.name}
                </h1>
              </div>

              <p className="font-editorial mt-4 max-w-2xl text-xl italic leading-snug text-[#F4F1E9]/88 sm:text-2xl">
                {community.geographicalPosition}
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
              <p className="inline-flex items-center gap-2 font-mono-spatial text-[11px] uppercase tracking-[0.22em] text-[#C7A66A]">
                <MapPin className="h-3.5 w-3.5" />
                <span>{community.dms}</span>
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate(`/explore?focus=${community.id}`)}
                  className="inline-flex items-center gap-2 border border-[#C7A66A] bg-[#C7A66A] px-5 py-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-[#080B10] transition-colors hover:bg-transparent hover:text-[#F4F1E9]"
                >
                  <Compass className="h-3.5 w-3.5" />
                  <span>Fly in 3D Explorer</span>
                </button>
                {leadPhoto && (
                  <button
                    type="button"
                    onClick={() => onInspectPhoto(leadPhoto, photos)}
                    className="border border-[#F4F1E9]/28 bg-[#080B10]/65 px-5 py-2.5 font-display text-[10px] font-medium uppercase tracking-[0.22em] text-[#F4F1E9] backdrop-blur-md transition-colors hover:border-[#C7A66A] hover:text-[#C7A66A]"
                  >
                    Inspect Lead Plate ↗
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* WARM IVORY ARCHITECTURAL DOSSIER */}
      <section className="w-full bg-[#F4F1E9] py-20 text-[#080B10] sm:py-28">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-12">
          <div className="grid gap-12 border-b border-[#080B10]/14 pb-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#176080]">
                GEOGRAPHICAL MONOGRAPH · {community.shortName}
              </p>
              <p className="mt-5 text-lg leading-[1.8] text-[#080B10] sm:text-xl">
                {community.geographicalDescription}
              </p>
              <p className="mt-6 text-sm leading-[1.9] text-[#4E5963]">
                {community.historicalBackground}
              </p>
            </div>

            <div className="space-y-6 border-l border-[#080B10]/14 pl-0 lg:col-span-5 lg:pl-10">
              <div>
                <p className="font-mono-spatial text-[10px] uppercase tracking-[0.26em] text-[#176080]">
                  Administrative Distinction
                </p>
                <p className="mt-2 font-editorial text-xl text-[#080B10]">
                  {community.municipality}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4E5963]">
                  {community.municipalityNote}
                </p>
              </div>

              <div className="border-t border-[#080B10]/12 pt-5">
                <p className="font-mono-spatial text-[10px] uppercase tracking-[0.26em] text-[#176080]">
                  Residential & Commercial Character
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#080B10]/82">
                  {community.residentialAndCommercial}
                </p>
              </div>
            </div>
          </div>

          {/* Structured Urban Specifications Grid */}
          <div className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {[
              { label: 'Important Roads & Junctions', items: community.roadsAndJunctions },
              { label: 'Verified Landmarks', items: community.landmarks },
              { label: 'Schools & Institutions', items: community.schoolsAndInstitutions },
              { label: 'Markets & Shopping', items: community.marketsAndShopping },
              { label: 'Recreational Spaces', items: community.recreationalSpaces },
              { label: 'Verified Facts & Context', items: community.interestingFacts },
            ].map((group) => (
              <div key={group.label} className="border-t border-[#080B10]/18 pt-5">
                <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-[#176080]">
                  {group.label}
                </p>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#080B10]/82">
                  {group.items.map((item) => (
                    <li key={item} className="border-l-2 border-[#C7A66A] pl-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE 3D SATELLITE CAMERA & PHOTOGRAPHIC COLLECTION */}
      <section className="w-full bg-[#080B10] py-20 text-[#F4F1E9] sm:py-28">
        <div className="mx-auto max-w-[1480px] space-y-20 px-6 sm:px-12">
          {/* Embedded Live 3D Map */}
          <div>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#C7A66A]">
                  LIVE 3D AERIAL VIEW · {community.dms}
                </p>
                <h2 className="font-display mt-2 text-2xl font-bold uppercase tracking-[-0.02em] text-[#F4F1E9] sm:text-4xl">
                  Spatial Footprint of{' '}
                  <span className="font-editorial font-normal italic normal-case text-[#C7A66A]">
                    {community.name}
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/explore?focus=${community.id}`)}
                className="inline-flex items-center gap-2 font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C7A66A] transition-colors hover:text-[#F4F1E9]"
              >
                <span>Open in Full 3D City Explorer</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <CommunityMiniMap lat={community.lat} lng={community.lng} name={community.name} />
          </div>

          {/* Dedicated Unique Photographic Collection */}
          <div>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#F4F1E9]/12 pb-6">
              <div>
                <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#C7A66A]">
                  VERIFIED PHOTOGRAPHIC COLLECTION · {photos.length}{' '}
                  {photos.length === 1 ? 'UNIQUE PLATE' : 'UNIQUE PLATES'}
                </p>
                <h2 className="font-display mt-2 text-2xl font-bold uppercase tracking-[-0.02em] text-[#F4F1E9] sm:text-4xl">
                  {community.name} in{' '}
                  <span className="font-editorial font-normal italic normal-case text-[#C7A66A]">
                    Frames
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/gallery?community=${community.number}`)}
                className="border border-[#F4F1E9]/22 px-4 py-2 font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#F4F1E9] transition-colors hover:border-[#C7A66A] hover:text-[#C7A66A]"
              >
                View in Archive Gallery →
              </button>
            </div>

            <div
              className={`grid gap-8 ${
                photos.length === 1 ? 'max-w-4xl grid-cols-1' : 'md:grid-cols-2'
              }`}
            >
              {photos.map((photo) => (
                <figure key={photo.id} className="group">
                  <button
                    type="button"
                    onClick={() => onInspectPhoto(photo, photos)}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-[#102A3A] text-left"
                    data-cursor="VIEW"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className={`${
                        photo.medium === 'aerial-plate' ? 'cinema-plate-aerial' : 'cinema-plate'
                      } h-full w-full object-cover group-hover:scale-[1.04]`}
                    />
                  </button>
                  <figcaption className="mt-4 flex flex-col justify-between gap-2 border-b border-[#F4F1E9]/10 pb-4 sm:flex-row sm:items-end">
                    <div>
                      <p className="font-editorial text-xl text-[#F4F1E9]">{photo.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#A5ADB5]">{photo.caption}</p>
                    </div>
                    <div className="shrink-0 text-left font-mono-spatial text-[9px] uppercase tracking-[0.18em] text-[#C7A66A] sm:text-right">
                      <p>{photo.credit}</p>
                      <p className="text-[#A5ADB5]">
                        {photo.resolution} · {photo.license}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>

            {/* Honest Coverage Status & Field Commissioning Brief */}
            <div className="mt-10 border border-[#176080]/45 bg-[#102A3A]/40 p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div className="max-w-3xl">
                  <p className="font-mono-spatial text-[10px] uppercase tracking-[0.3em] text-[#C7A66A]">
                    PHOTOGRAPHIC PROVENANCE & GAP TRANSPARENCY
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#F4F1E9]/85">
                    {community.photographyNote}
                  </p>
                  {commissionBrief && (
                    <p className="mt-2 text-xs leading-relaxed text-[#A5ADB5]">
                      <strong className="font-medium text-[#C7A66A]">
                        Commissioning Priority ({commissionBrief.commissionPriority}):
                      </strong>{' '}
                      {commissionBrief.recommendedShots}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onOpenAssetDatabase}
                  className="shrink-0 self-start border border-[#C7A66A]/65 px-4 py-2.5 font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#C7A66A] transition-colors hover:bg-[#C7A66A] hover:text-[#080B10] lg:self-center"
                >
                  Open Commissioning Registry
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE NEIGHBOURING TEMA COMMUNITIES (TRUE HAVERSINE GEOGRAPHY) */}
      <section className="bg-deep-ocean-surface w-full border-t border-[#176080]/35 py-20 text-[#F4F1E9] sm:py-28">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#F4F1E9]/14 pb-8">
            <div>
              <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#C7A66A]">
                CONTINUE TRAVELLING ACROSS TEMA · GEOGRAPHICALLY NEAREST PRECINCTS
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold uppercase tracking-[-0.02em] text-[#F4F1E9] sm:text-4xl">
                Neighbouring{' '}
                <span className="font-editorial font-normal italic normal-case text-[#C7A66A]">
                  Communities
                </span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/communities')}
              className="font-display text-[11px] font-medium uppercase tracking-[0.22em] text-[#C7A66A] hover:text-[#F4F1E9]"
            >
              All 26 Communities →
            </button>
          </div>

          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {neighbours.map(({ community: nb, distanceKm, bearingLabel }) => {
              const nbLead = MEDIA_ARCHIVE[nb.photoIds[0]];
              return (
                <button
                  key={nb.id}
                  type="button"
                  onClick={() => navigate(`/communities/${nb.id}`)}
                  className="group flex flex-col border border-[#F4F1E9]/14 bg-[#080B10]/70 text-left transition-colors hover:border-[#C7A66A]/65"
                  data-cursor="OPEN"
                >
                  {nbLead && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#102A3A]">
                      <img
                        src={nbLead.src}
                        alt={nbLead.alt}
                        loading="lazy"
                        className="cinema-plate-aerial h-full w-full object-cover group-hover:scale-105"
                      />
                      <span className="absolute right-2.5 top-2.5 bg-[#080B10]/85 px-2 py-0.5 font-mono-spatial text-[9px] uppercase tracking-[0.18em] text-[#C7A66A]">
                        {distanceKm} km {bearingLabel}
                      </span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="font-mono-spatial text-[9px] uppercase tracking-[0.24em] text-[#A5ADB5]">
                        {nb.shortName} · {nb.municipality.replace(' Assembly', '')}
                      </p>
                      <h3 className="font-editorial mt-1.5 text-2xl text-[#F4F1E9] transition-colors group-hover:text-[#C7A66A]">
                        {nb.name}
                      </h3>
                    </div>
                    <span className="mt-4 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C7A66A]">
                      Visit {nb.shortName} →
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sequential Previous / Next Community Strip */}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F1E9]/14 pt-8">
            <button
              type="button"
              onClick={() => navigate(`/communities/${prevCommunity.id}`)}
              className="inline-flex items-center gap-3 font-display text-xs font-medium uppercase tracking-[0.2em] text-[#F4F1E9] transition-colors hover:text-[#C7A66A]"
            >
              <ArrowLeft className="h-4 w-4 text-[#C7A66A]" />
              <span>
                {prevCommunity.shortName} · {prevCommunity.name}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate(`/communities/${nextCommunity.id}`)}
              className="inline-flex items-center gap-3 font-display text-xs font-medium uppercase tracking-[0.2em] text-[#F4F1E9] transition-colors hover:text-[#C7A66A]"
            >
              <span>
                {nextCommunity.shortName} · {nextCommunity.name}
              </span>
              <ArrowRight className="h-4 w-4 text-[#C7A66A]" />
            </button>
          </div>
        </div>
      </section>
    </article>
  );
}
