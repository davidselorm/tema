import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { MeridianShell } from '@/components/meridian/MeridianShell';
import { getCommunityBySlug } from '@/data/communities/communities.registry';
import { getMediaById } from '@/data/media/media.registry';
import { buildCommunityRoute } from '@/config/routes.config';
import { formatVerificationBadge } from '@/utils/verification';

export default function CommunityDetailPage() {
  const { communitySlug = '' } = useParams();
  const community = getCommunityBySlug(communitySlug);

  if (!community) {
    return (
      <MeridianShell title="District not found" surface="light">
        <section className="mx-auto max-w-3xl px-5 pb-24 pt-36 sm:px-8">
          <p className="font-mono-ed text-[10px] uppercase tracking-[0.24em] text-[#C85A32]">
            404 · Index
          </p>
          <h1 className="font-serif-ed mt-4 text-5xl text-[#141210]">No such district</h1>
          <p className="mt-4 text-sm leading-relaxed text-[#6E675C]">
            Tema’s planned residential communities are numbered 1 through 26.
          </p>
          <Link
            to="/communities"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#141210] px-5 py-2.5 font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#F4EFE6] hover:bg-[#C85A32]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Districts
          </Link>
        </section>
      </MeridianShell>
    );
  }

  const { coordinates } = community;
  const prev = community.number > 1 ? community.number - 1 : null;
  const next = community.number < 26 ? community.number + 1 : null;
  const photos = community.mediaAssetIds.map(getMediaById).filter(Boolean);
  const badge = formatVerificationBadge(
    coordinates?.verificationStatus ?? 'pending_verification',
  );

  return (
    <MeridianShell title={community.name} surface="light">
      <section className="mx-auto max-w-[1440px] px-5 pt-28 sm:px-8 sm:pt-32">
        <Link
          to="/communities"
          className="inline-flex items-center gap-2 font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#6E675C] transition-colors hover:text-[#141210]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All 26 Districts
        </Link>

        <div className="mt-8 flex flex-col gap-6 border-b border-[#141210]/14 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-ed text-[10px] uppercase tracking-[0.24em] text-[#C85A32]">
              Dossier {String(community.number).padStart(2, '0')} of 26 · {badge}
            </p>
            <h1 className="font-serif-ed mt-3 text-6xl leading-[0.92] text-[#141210] sm:text-8xl">
              {community.name}
            </h1>
          </div>

          <span
            aria-hidden="true"
            className="font-serif-ed text-[7rem] leading-none text-[#141210]/10 sm:text-[9rem]"
          >
            {String(community.number).padStart(2, '0')}
          </span>
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-[1440px] gap-6 px-5 sm:px-8 lg:grid-cols-2">
        {/* Location Card */}
        <article className="flex flex-col justify-between rounded-2xl border border-[#141210]/12 bg-[#E7DFD1]/55 p-7">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono-ed text-[10px] uppercase tracking-[0.22em] text-[#6E675C]">
                <MapPin className="h-3.5 w-3.5 text-[#C85A32]" /> Coordinates
              </span>
              <span className="rounded-full border border-[#141210]/15 px-3 py-1 font-mono-ed text-[9px] uppercase tracking-[0.16em] text-[#141210]">
                {badge}
              </span>
            </div>

            <h2 className="font-serif-ed mt-5 text-3xl text-[#141210]">
              {coordinates ? 'Surveyed label point' : 'Location pending verification'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#141210]/72">
              {community.geographicalSummary?.value ??
                `OpenStreetMap has no reliable label point for ${community.name}${coordinates ? ', so only an approximate area hint is shown.' : '.'} A coordinate will be recorded once a citable source confirms it.`}
            </p>

            {coordinates && (
              <div className="mt-5 rounded-xl border border-[#141210]/10 bg-[#F4EFE6] p-4">
                <p className="font-mono-ed text-sm tracking-[0.06em] text-[#141210]">
                  {coordinates.latitude.toFixed(5)}°N, {Math.abs(coordinates.longitude).toFixed(5)}°
                  {coordinates.longitude < 0 ? 'W' : 'E'}
                </p>
                {coordinates.accuracyNote && (
                  <p className="mt-1.5 text-xs text-[#6E675C]">{coordinates.accuracyNote}</p>
                )}
              </div>
            )}
          </div>

          <Link
            to="/explore"
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#141210] px-5 py-2 font-mono-ed text-[10px] uppercase tracking-[0.18em] text-[#F4EFE6] transition-colors hover:bg-[#C85A32]"
          >
            View on Meridian Atlas <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </article>

        {/* Administration Card */}
        <article className="flex flex-col justify-between rounded-2xl border border-[#141210]/12 bg-[#F4EFE6] p-7">
          <div>
            <span className="font-mono-ed text-[10px] uppercase tracking-[0.22em] text-[#6E675C]">
              Administration
            </span>
            <h2 className="font-serif-ed mt-5 text-3xl text-[#141210]">Municipal Assembly</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#141210]/72">
              {community.municipality.editorialNote}
            </p>
          </div>
          <p className="mt-6 font-mono-ed text-[10px] uppercase tracking-[0.18em] text-[#C85A32]">
            Status · {formatVerificationBadge(community.municipality.status)}
          </p>
        </article>

        {/* Neighbours Card */}
        {community.neighbouringCommunityNumbers.length > 0 && (
          <article className="rounded-2xl border border-[#141210]/12 bg-[#F4EFE6] p-7">
            <span className="font-mono-ed text-[10px] uppercase tracking-[0.22em] text-[#6E675C]">
              Proximity
            </span>
            <h2 className="font-serif-ed mt-4 text-3xl text-[#141210]">Closest Districts</h2>
            <p className="mt-2 text-xs text-[#6E675C]">
              Ranked by straight-line distance between OpenStreetMap label points.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {community.neighbouringCommunityNumbers.map((n) => (
                <li key={n}>
                  <Link
                    to={buildCommunityRoute(n)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#141210]/18 px-4 py-1.5 font-mono-ed text-[10px] uppercase tracking-[0.16em] text-[#141210] transition-colors hover:border-[#C85A32] hover:bg-[#C85A32] hover:text-[#F4EFE6]"
                  >
                    Community {n}
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        )}

        {/* Photography Card */}
        <article className="rounded-2xl border border-[#141210]/12 bg-[#F4EFE6] p-7">
          <span className="font-mono-ed text-[10px] uppercase tracking-[0.22em] text-[#6E675C]">
            Archive Plates
          </span>
          <h2 className="font-serif-ed mt-4 text-3xl text-[#141210]">Documentary Photography</h2>
          {photos.length > 0 ? (
            <div className="mt-5 grid gap-4">
              {photos.map((asset) => (
                <figure
                  key={asset!.id}
                  className="overflow-hidden rounded-xl border border-[#141210]/10 bg-[#0D0C0A]"
                >
                  <img
                    src={asset!.path}
                    alt={asset!.alt}
                    className="aspect-[3/2] w-full object-cover"
                    loading="lazy"
                  />
                  <figcaption className="flex items-center justify-between gap-2 px-4 py-3 font-mono-ed text-[9px] uppercase tracking-[0.16em] text-[#F4EFE6]/70">
                    <span>{asset!.title}</span>
                    <span>{asset!.photographer}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-[#6E675C]">
              {community.photographyGapNote}
            </p>
          )}
        </article>
      </section>

      {/* Sources */}
      {community.sources.length > 0 && (
        <section className="mx-auto mt-10 max-w-[1440px] px-5 sm:px-8">
          <div className="rounded-2xl border border-[#141210]/12 bg-[#E7DFD1]/35 p-7">
            <span className="font-mono-ed text-[10px] uppercase tracking-[0.22em] text-[#6E675C]">
              Citations & Provenance
            </span>
            <ul className="mt-4 space-y-2 text-sm text-[#141210]/75">
              {community.sources.map((source) => (
                <li key={source.id}>
                  {source.url ? (
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-[#C85A32]/60 underline-offset-4 hover:text-[#C85A32]"
                    >
                      {source.title}
                    </a>
                  ) : (
                    source.title
                  )}{' '}
                  — {source.publisher}
                  {source.accessedDate ? `, accessed ${source.accessedDate}` : ''}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Prev / Next Navigation */}
      <nav
        aria-label="District navigation"
        className="mx-auto mt-14 flex max-w-[1440px] items-center justify-between border-t border-[#141210]/14 px-5 pb-20 pt-8 font-mono-ed text-[10px] uppercase tracking-[0.2em] sm:px-8"
      >
        {prev ? (
          <Link
            to={buildCommunityRoute(prev)}
            className="inline-flex items-center gap-2 text-[#141210] transition-colors hover:text-[#C85A32]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Community {prev}
          </Link>
        ) : (
          <span />
        )}
        <Link to="/communities" className="text-[#6E675C] hover:text-[#141210]">
          Index (26)
        </Link>
        {next ? (
          <Link
            to={buildCommunityRoute(next)}
            className="inline-flex items-center gap-2 text-[#141210] transition-colors hover:text-[#C85A32]"
          >
            Community {next} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </MeridianShell>
  );
}
