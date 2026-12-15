import { Link, useParams } from 'react-router-dom';
import { PageFrame } from '@/components/layout/PageFrame';
import { DocumentaryImage } from '@/components/common/DocumentaryImage';
import { EditorialLabel, InfoPanel } from '@/components/ui';
import { getCommunityBySlug } from '@/data/communities/communities.registry';
import { getMediaById } from '@/data/media/media.registry';
import { buildCommunityRoute } from '@/config/routes.config';

export default function CommunityDetailPage() {
  const { communitySlug = '' } = useParams();
  const community = getCommunityBySlug(communitySlug);

  if (!community) {
    return (
      <PageFrame title="Community not found">
        <section className="mx-auto max-w-3xl px-5 py-24 sm:px-10">
          <EditorialLabel prefix="line">404</EditorialLabel>
          <h1 className="type-chapter mt-5">No such community</h1>
          <p className="type-body mt-4 text-[#7892A8]">
            Tema's planned communities are numbered 1 to 26.
          </p>
          <Link to="/communities" className="mt-6 inline-block text-[#19D8F2] hover:underline">
            Back to all communities →
          </Link>
        </section>
      </PageFrame>
    );
  }

  const { coordinates } = community;
  const prev = community.number > 1 ? community.number - 1 : null;
  const next = community.number < 26 ? community.number + 1 : null;
  const photos = community.mediaAssetIds.map(getMediaById).filter(Boolean);

  return (
    <PageFrame title={community.name}>
      <section className="mx-auto max-w-[1480px] px-5 pt-16 sm:px-10">
        <EditorialLabel prefix="line">
          Planned community {String(community.number).padStart(2, '0')} of 26
        </EditorialLabel>
        <h1 className="type-display mt-5">{community.name}</h1>
      </section>

      <section className="mx-auto mt-12 grid max-w-[1480px] gap-6 px-5 sm:px-10 lg:grid-cols-2">
        <InfoPanel
          eyebrow="Location"
          title={coordinates ? 'Where it sits on the map' : 'Location not yet verified'}
          verificationStatus={coordinates?.verificationStatus ?? 'pending_verification'}
          accentTop
          footer={coordinates ? coordinates.accuracyNote : undefined}
        >
          {community.geographicalSummary ? (
            <p>{community.geographicalSummary.value}</p>
          ) : (
            <p>
              OpenStreetMap has no reliable label point for {community.name}
              {coordinates ? ', so only an approximate area hint is shown.' : '.'} We will add a
              location once a citable source confirms it.
            </p>
          )}
          {coordinates && (
            <p className="mt-3 font-mono text-xs text-[#EAF4FA]/80">
              {coordinates.latitude.toFixed(5)}°N, {Math.abs(coordinates.longitude).toFixed(5)}°
              {coordinates.longitude < 0 ? 'W' : 'E'}
            </p>
          )}
          <Link
            to="/explore"
            className="mt-4 inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-[#19D8F2] hover:underline"
          >
            Open the map →
          </Link>
        </InfoPanel>

        <InfoPanel
          eyebrow="Administration"
          title="Municipal assembly"
          verificationStatus={community.municipality.status}
        >
          <p>{community.municipality.editorialNote}</p>
        </InfoPanel>

        {community.neighbouringCommunityNumbers.length > 0 && (
          <InfoPanel
            eyebrow="Nearby"
            title="Closest communities"
            footer="Ranked by distance between OpenStreetMap label points"
          >
            <ul className="flex flex-wrap gap-2">
              {community.neighbouringCommunityNumbers.map((n) => (
                <li key={n}>
                  <Link
                    to={buildCommunityRoute(n)}
                    className="inline-block border border-[#7892A8]/35 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#EAF4FA] hover:border-[#19D8F2] hover:text-[#19D8F2]"
                  >
                    Community {n}
                  </Link>
                </li>
              ))}
            </ul>
          </InfoPanel>
        )}

        <InfoPanel eyebrow="Photography" title="Documentary photographs">
          {photos.length > 0 ? (
            <div className="grid gap-4">
              {photos.map((asset) => (
                <DocumentaryImage
                  key={asset!.id}
                  asset={asset}
                  treatment="architectural-frame"
                  showAttributionBar
                />
              ))}
            </div>
          ) : (
            <p>{community.photographyGapNote}</p>
          )}
        </InfoPanel>
      </section>

      {community.sources.length > 0 && (
        <section className="mx-auto mt-12 max-w-[1480px] px-5 sm:px-10">
          <EditorialLabel accent="steel">Sources</EditorialLabel>
          <ul className="mt-3 space-y-2 text-sm text-[#7892A8]">
            {community.sources.map((source) => (
              <li key={source.id}>
                {source.url ? (
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#EAF4FA]/85 underline decoration-[#7892A8]/50 underline-offset-4 hover:text-[#19D8F2]"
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
        </section>
      )}

      <nav
        aria-label="Community navigation"
        className="mx-auto mt-16 flex max-w-[1480px] items-center justify-between border-t border-[#7892A8]/18 px-5 pt-6 font-mono text-[11px] uppercase tracking-[0.2em] sm:px-10"
      >
        {prev ? (
          <Link to={buildCommunityRoute(prev)} className="text-[#EAF4FA] hover:text-[#19D8F2]">
            ← Community {prev}
          </Link>
        ) : (
          <span />
        )}
        <Link to="/communities" className="text-[#7892A8] hover:text-[#19D8F2]">
          All 26
        </Link>
        {next ? (
          <Link to={buildCommunityRoute(next)} className="text-[#EAF4FA] hover:text-[#19D8F2]">
            Community {next} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </PageFrame>
  );
}
