import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, LayoutGrid, List, Search } from 'lucide-react';
import { MeridianShell } from '@/components/meridian/MeridianShell';
import { COMMUNITIES_REGISTRY } from '@/data/communities/communities.registry';
import { buildCommunityRoute } from '@/config/routes.config';

type StatusFilter = 'all' | 'verified' | 'approximate' | 'pending';
type ViewMode = 'grid' | 'table';

export default function CommunitiesPage() {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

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
    { id: 'pending', label: 'Pending', count: counts.pending },
  ];

  return (
    <MeridianShell title="Districts" surface="light">
      <section className="mx-auto max-w-[1440px] px-5 pt-28 sm:px-8 sm:pt-32">
        <div className="flex flex-col gap-6 border-b border-[#141210]/12 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-ed text-[10px] uppercase tracking-[0.24em] text-[#C85A32]">
              1960 Master Plan · Doxiadis Associates
            </p>
            <h1 className="font-serif-ed mt-4 text-5xl leading-[0.95] text-[#141210] sm:text-7xl">
              The 26 <span className="italic text-[#6E675C]">Districts</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#141210]/70 sm:text-base">
              Tema was laid out as numbered residential communities. Each dossier lists only what
              has been confirmed against a cited source — {counts.verified} of 26 carry a verified
              OpenStreetMap label node, while the remainder are transparently flagged rather than
              guessed.
            </p>
          </div>

          <Link
            to="/explore"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#141210] px-5 py-2.5 font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#F4EFE6] transition-colors hover:bg-[#C85A32]"
          >
            Open on Atlas <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Controls Bar */}
        <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by verification status">
            {filterButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setStatusFilter(btn.id)}
                aria-pressed={statusFilter === btn.id}
                className={`cursor-pointer rounded-full border px-4 py-1.5 font-mono-ed text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  statusFilter === btn.id
                    ? 'border-[#141210] bg-[#141210] text-[#F4EFE6]'
                    : 'border-[#141210]/18 bg-transparent text-[#6E675C] hover:border-[#141210]/50 hover:text-[#141210]'
                }`}
              >
                {btn.label} <span className="opacity-65">({btn.count})</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <label className="relative flex flex-1 items-center sm:flex-initial">
              <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#6E675C]" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search number or name…"
                aria-label="Search districts"
                className="w-full rounded-full border border-[#141210]/18 bg-[#E7DFD1]/50 py-1.5 pl-9 pr-3 font-mono-ed text-[11px] text-[#141210] placeholder:text-[#6E675C]/70 focus:border-[#C85A32] focus:outline-none sm:w-64"
              />
            </label>

            <div className="flex items-center rounded-full border border-[#141210]/16 bg-[#E7DFD1]/45 p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Card view"
                aria-pressed={viewMode === 'grid'}
                className={`cursor-pointer rounded-full p-2 transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#141210] text-[#F4EFE6]'
                    : 'text-[#6E675C] hover:text-[#141210]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-label="Table view"
                aria-pressed={viewMode === 'table'}
                className={`cursor-pointer rounded-full p-2 transition-colors ${
                  viewMode === 'table'
                    ? 'bg-[#141210] text-[#F4EFE6]'
                    : 'text-[#6E675C] hover:text-[#141210]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {filtered.length === 0 ? (
        <section className="mx-auto mt-12 max-w-[1440px] px-5 pb-20 sm:px-8">
          <div className="rounded-2xl border border-[#141210]/12 bg-[#E7DFD1]/40 p-12 text-center">
            <p className="font-mono-ed text-xs uppercase tracking-[0.2em] text-[#6E675C]">
              No districts match “{query}”
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setStatusFilter('all');
              }}
              className="mt-4 cursor-pointer font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#C85A32] hover:underline"
            >
              Reset filters
            </button>
          </div>
        </section>
      ) : viewMode === 'grid' ? (
        <section className="mx-auto mt-10 max-w-[1440px] px-5 pb-20 sm:px-8">
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#141210]/12 bg-[#141210]/12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((community) => {
              const verified = community.coordinates?.verificationStatus === 'verified';
              const approx = Boolean(community.coordinates) && !verified;
              return (
                <Link
                  key={community.slug}
                  to={buildCommunityRoute(community.number)}
                  className="group flex min-h-[190px] flex-col justify-between bg-[#F4EFE6] p-6 transition-colors hover:bg-[#E7DFD1]"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono-ed text-[10px] uppercase tracking-[0.22em] text-[#6E675C]">
                      {String(community.number).padStart(2, '0')} / 26
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#141210]/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#C85A32]" />
                  </div>

                  <div>
                    <h2 className="font-serif-ed text-3xl leading-none text-[#141210] transition-colors group-hover:text-[#C85A32]">
                      {community.name}
                    </h2>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span
                        className={`font-mono-ed text-[9px] uppercase tracking-[0.18em] ${
                          verified
                            ? 'text-[#141210]'
                            : approx
                              ? 'text-[#6E675C]'
                              : 'text-[#C85A32]'
                        }`}
                      >
                        {verified
                          ? '● Verified node'
                          : approx
                            ? '◐ Approximate'
                            : '○ Pending'}
                      </span>
                      {community.coordinates && (
                        <span className="font-mono-ed text-[9px] text-[#6E675C]">
                          {community.coordinates.latitude.toFixed(3)}°N
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      ) : (
        <section className="mx-auto mt-10 max-w-[1440px] px-5 pb-20 sm:px-8">
          <div className="overflow-x-auto rounded-2xl border border-[#141210]/12 bg-[#F4EFE6]">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#141210]/12 font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#6E675C]">
                  <th className="px-6 py-4 font-medium">No.</th>
                  <th className="px-6 py-4 font-medium">District</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Coordinates</th>
                  <th className="px-6 py-4 font-medium text-right">Dossier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#141210]/8 text-sm">
                {filtered.map((community) => {
                  const verified = community.coordinates?.verificationStatus === 'verified';
                  const approx = Boolean(community.coordinates) && !verified;
                  return (
                    <tr
                      key={community.slug}
                      className="transition-colors hover:bg-[#E7DFD1]/65"
                    >
                      <td className="px-6 py-4 font-mono-ed text-xs text-[#6E675C]">
                        {String(community.number).padStart(2, '0')}
                      </td>
                      <td className="px-6 py-4 font-serif-ed text-2xl text-[#141210]">
                        {community.name}
                      </td>
                      <td className="px-6 py-4 font-mono-ed text-[10px] uppercase tracking-[0.16em]">
                        <span
                          className={
                            verified
                              ? 'text-[#141210]'
                              : approx
                                ? 'text-[#6E675C]'
                                : 'text-[#C85A32]'
                          }
                        >
                          {verified
                            ? 'Verified'
                            : approx
                              ? 'Approximate'
                              : 'Pending'}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-mono-ed text-xs text-[#6E675C]">
                        {community.coordinates
                          ? `${community.coordinates.latitude.toFixed(5)}°N, ${Math.abs(community.coordinates.longitude).toFixed(5)}°${community.coordinates.longitude < 0 ? 'W' : 'E'}`
                          : '—'}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          to={buildCommunityRoute(community.number)}
                          className="inline-flex items-center gap-1 font-mono-ed text-[10px] uppercase tracking-[0.18em] text-[#C85A32] hover:underline"
                        >
                          Open <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </MeridianShell>
  );
}
