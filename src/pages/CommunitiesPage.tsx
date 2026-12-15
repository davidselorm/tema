import { Link } from 'react-router-dom';
import { PageFrame } from '@/components/layout/PageFrame';
import { EditorialLabel } from '@/components/ui';
import { COMMUNITIES_REGISTRY } from '@/data/communities/communities.registry';
import { buildCommunityRoute } from '@/config/routes.config';

export default function CommunitiesPage() {
  const mappedCount = COMMUNITIES_REGISTRY.filter((c) => c.coordinates).length;

  return (
    <PageFrame title="The 26 Communities">
      <section className="mx-auto max-w-[1480px] px-5 pt-16 sm:px-10">
        <EditorialLabel prefix="line">Planned by Doxiadis · Built from 1952</EditorialLabel>
        <h1 className="type-chapter mt-5">
          The 26 <span className="type-editorial normal-case italic">Communities</span>
        </h1>
        <p className="type-body-lead mt-6 max-w-2xl text-[#7892A8]">
          Tema was laid out as numbered residential communities. Each profile below shows only what
          has been verified against a cited source — {mappedCount} of 26 currently have a confirmed
          map location, and the rest are marked as pending rather than guessed.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-[#19D8F2] hover:underline"
        >
          View on the map →
        </Link>
      </section>

      <section className="mx-auto mt-14 grid max-w-[1480px] gap-px bg-[#7892A8]/14 px-5 sm:grid-cols-2 sm:px-10 lg:grid-cols-3 xl:grid-cols-4">
        {COMMUNITIES_REGISTRY.map((community) => {
          const verified = community.coordinates?.verificationStatus === 'verified';
          return (
            <Link
              key={community.slug}
              to={buildCommunityRoute(community.number)}
              className="group flex min-h-[170px] flex-col justify-between bg-[#050B14] p-6 transition-colors hover:bg-[#081522]"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7892A8]">
                {String(community.number).padStart(2, '0')} / 26
              </span>
              <div>
                <h2 className="font-display text-2xl font-bold uppercase tracking-tight transition-colors group-hover:text-[#19D8F2]">
                  {community.name}
                </h2>
                <p
                  className={`mt-2 font-mono text-[9px] uppercase tracking-[0.2em] ${
                    verified ? 'text-[#19D8F2]' : 'text-[#7892A8]'
                  }`}
                >
                  {verified
                    ? 'Location verified'
                    : community.coordinates
                      ? 'Approximate location'
                      : 'Location pending'}
                </p>
              </div>
            </Link>
          );
        })}
      </section>
    </PageFrame>
  );
}
