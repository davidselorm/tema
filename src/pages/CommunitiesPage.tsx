import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { PageFrame } from '@/components/layout/PageFrame';
import { EditorialLabel } from '@/components/ui';
import { COMMUNITIES_REGISTRY } from '@/data/communities/communities.registry';
import { buildCommunityRoute } from '@/config/routes.config';

type StatusFilter = 'all' | 'verified' | 'approximate' | 'pending';

export default function CommunitiesPage() {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const counts = useMemo(() => {
    let verified = 0;
    let approximate = 0;
    let pending = 0;
    for (const c of COMMUNITIES_REGISTRY) {
      if (c.coordinates?.verificationStatus === 'verified') verified += 1;
      else if (c.coordinates) approximate += 1;
      else pending += 1;
    }
    return { all: COMMUNITIES_REGISTRY.length, verified, approximate, pending };
  }, []);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return COMMUNITIES_REGISTRY.filter((community) => {
      const isVerified = community.coordinates?.verificationStatus === 'verified';
      const isApprox = Boolean(community.coordinates) && !isVerified;
      const isPending = !community.coordinates;

      if (statusFilter === 'verified' && !isVerified) return false;
      if (statusFilter === 'approximate' && !isApprox) return false;
      if (statusFilter === 'pending' && !isPending) return false;

      if (!trimmed) return true;
      return (
        community.name.toLowerCase().includes(trimmed) ||
        String(community.number).includes(trimmed)
      );
    });
  }, [query, statusFilter]);

  const filterButtons: ReadonlyArray<{ id: StatusFilter; label: string; count: number }> = [
    { id: 'all', label: 'All', count: counts.all },
    { id: 'verified', label: 'Location verified', count: counts.verified },
    { id: 'approximate', label: 'Approximate', count: counts.approximate },
    { id: 'pending', label: 'Location pending', count: counts.pending },
  ];

  return (
    <PageFrame title="The 26 Communities">
      <section className="mx-auto max-w-[1480px] px-5 pt-16 sm:px-10">
        <EditorialLabel prefix="line">Planned by Doxiadis · Built from 1952</EditorialLabel>
        <h1 className="type-chapter mt-5">
          The 26 <span className="type-editorial normal-case italic">Communities</span>
        </h1>
        <p className="type-body-lead mt-6 max-w-2xl text-[#7892A8]">
          Tema was laid out as numbered residential communities. Each profile below shows only what
          has been verified against a cited source — {counts.verified} of 26 currently have a
          confirmed OpenStreetMap label node, and the rest are marked clearly rather than guessed.
        </p>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by location status">
            {filterButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setStatusFilter(btn.id)}
                aria-pressed={statusFilter === btn.id}
                className={`cursor-pointer border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                  statusFilter === btn.id
                    ? 'border-[#19D8F2] bg-[#19D8F2]/10 text-[#19D8F2]'
                    : 'border-[#7892A8]/25 text-[#7892A8] hover:border-[#7892A8]/60 hover:text-[#EAF4FA]'
                }`}
              >
                {btn.label} <span className="opacity-70">({btn.count})</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <label className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#7892A8]" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search number or name…"
                aria-label="Search communities"
                className="w-56 border border-[#7892A8]/25 bg-[#081522]/60 py-2 pl-9 pr-3 font-mono text-[11px] text-[#EAF4FA] placeholder:text-[#7892A8]/70 focus:border-[#19D8F2] focus:outline-none sm:w-64"
              />
            </label>

            <Link
              to="/explore"
              className="shrink-0 font-mono text-[10px] uppercase tracking-[0.22em] text-[#19D8F2] hover:underline"
            >
              View map →
            </Link>
          </div>
        </div>
      </section>

      {filtered.length === 0 ? (
        <section className="mx-auto mt-14 max-w-[1480px] px-5 sm:px-10">
          <div className="border border-[#7892A8]/20 bg-[#081522]/40 p-10 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7892A8]">
              No communities match “{query}”
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setStatusFilter('all');
              }}
              className="mt-4 cursor-pointer font-mono text-[10px] uppercase tracking-[0.22em] text-[#19D8F2] hover:underline"
            >
              Reset filters
            </button>
          </div>
        </section>
      ) : (
        <section className="mx-auto mt-12 grid max-w-[1480px] gap-px bg-[#7892A8]/14 px-5 sm:grid-cols-2 sm:px-10 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((community) => {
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
      )}
    </PageFrame>
  );
}
