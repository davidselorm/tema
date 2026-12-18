import { useMemo, useRef, useEffect, useState } from 'react';
import { ChevronLeft, Compass, MapPin, Search, X } from 'lucide-react';
import { COMMUNITIES_REGISTRY } from '@/data/communities/communities.registry';
import { GEO_LOCATIONS_REGISTRY } from '@/data/geography/locations.registry';
import { formatMeridianOffset, type AtlasSelection } from './atlasConfig';

type DirectoryTab = 'all' | 'districts' | 'landmarks';
type StatusFilter = 'all' | 'verified' | 'pending';

interface AtlasDirectoryProps {
  isLight: boolean;
  isOpen: boolean;
  onClose: () => void;
  selection: AtlasSelection;
  onSelectCommunity: (communityNumber: number) => void;
  onSelectLandmark: (landmarkId: string) => void;
}

export function AtlasDirectory({
  isLight,
  isOpen,
  onClose,
  selection,
  onSelectCommunity,
  onSelectLandmark,
}: AtlasDirectoryProps) {
  const [tab, setTab] = useState<DirectoryTab>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Press "/" to focus search
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredLandmarks = useMemo(() => {
    if (tab === 'districts') return [];
    const q = query.trim().toLowerCase();
    return GEO_LOCATIONS_REGISTRY.filter((loc) => {
      const isVerified = loc.coordinates?.verificationStatus === 'verified';
      if (statusFilter === 'verified' && !isVerified) return false;
      if (statusFilter === 'pending' && isVerified) return false;
      if (!q) return true;
      return (
        loc.name.toLowerCase().includes(q) ||
        (loc.municipalityDistinctionNote ?? '').toLowerCase().includes(q)
      );
    });
  }, [tab, statusFilter, query]);

  const filteredCommunities = useMemo(() => {
    if (tab === 'landmarks') return [];
    const q = query.trim().toLowerCase();
    return COMMUNITIES_REGISTRY.filter((c) => {
      const isVerified = c.coordinates?.verificationStatus === 'verified';
      if (statusFilter === 'verified' && !isVerified) return false;
      if (statusFilter === 'pending' && isVerified) return false;
      if (!q) return true;
      return c.name.toLowerCase().includes(q) || String(c.number).includes(q);
    });
  }, [tab, statusFilter, query]);

  if (!isOpen) return null;

  const panelSurface = isLight
    ? 'border-[#141210]/14 bg-[#F4EFE6]/90 text-[#141210]'
    : 'border-[#F4EFE6]/14 bg-[#0D0C0A]/88 text-[#F4EFE6]';

  const subtleText = isLight ? 'text-[#6E675C]' : 'text-[#F4EFE6]/55';
  const divider = isLight ? 'border-[#141210]/10' : 'border-[#F4EFE6]/10';
  const accentText = isLight ? 'text-[#C85A32]' : 'text-[#D4A359]';
  const activeRow = isLight ? 'bg-[#C85A32]/14 text-[#141210]' : 'bg-[#D4A359]/18 text-[#F4EFE6]';
  const hoverRow = isLight ? 'hover:bg-[#141210]/5' : 'hover:bg-[#F4EFE6]/6';

  return (
    <aside
      aria-label="Tema Atlas Directory"
      className={`absolute bottom-14 left-3 right-3 top-16 z-20 flex flex-col overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-xl transition-colors sm:bottom-12 sm:left-4 sm:right-auto sm:top-4 sm:w-[348px] ${panelSurface}`}
    >
      {/* Header */}
      <div className={`border-b p-4 ${divider}`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full ${
                isLight ? 'bg-[#141210] text-[#F4EFE6]' : 'bg-[#D4A359] text-[#0D0C0A]'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
            </span>
            <div>
              <h1 className="font-display-ed text-xs font-bold uppercase tracking-[0.22em]">
                Tema Atlas
              </h1>
              <p className={`font-mono-ed text-[9px] uppercase tracking-[0.16em] ${accentText}`}>
                Meridian 0° · Greater Tema
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Collapse directory panel"
            className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border transition-colors ${divider} ${hoverRow}`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>

        {/* Search Input */}
        <label className="relative mt-3.5 flex items-center">
          <Search className={`pointer-events-none absolute left-3 h-3.5 w-3.5 ${subtleText}`} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search district or landmark…"
            aria-label="Search Tema Atlas"
            className={`w-full rounded-xl border py-2 pl-9 pr-10 font-mono-ed text-[11px] focus:outline-none ${
              isLight
                ? 'border-[#141210]/14 bg-[#E7DFD1]/55 text-[#141210] placeholder:text-[#6E675C]/70 focus:border-[#C85A32]'
                : 'border-[#F4EFE6]/12 bg-[#161411] text-[#F4EFE6] placeholder:text-[#F4EFE6]/40 focus:border-[#D4A359]'
            }`}
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className={`absolute right-2.5 cursor-pointer p-0.5 ${subtleText}`}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd
              className={`pointer-events-none absolute right-2.5 hidden rounded border px-1.5 py-0.5 font-mono-ed text-[9px] sm:inline ${divider} ${subtleText}`}
            >
              /
            </kbd>
          )}
        </label>

        {/* Primary Tabs */}
        <div
          className={`mt-3 grid grid-cols-3 rounded-xl border p-0.5 ${
            isLight ? 'border-[#141210]/10 bg-[#E7DFD1]/60' : 'border-[#F4EFE6]/10 bg-[#161411]'
          }`}
        >
          {(
            [
              { id: 'all', label: `All (${COMMUNITIES_REGISTRY.length + GEO_LOCATIONS_REGISTRY.length})` },
              { id: 'districts', label: `Districts (${COMMUNITIES_REGISTRY.length})` },
              { id: 'landmarks', label: `Sites (${GEO_LOCATIONS_REGISTRY.length})` },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`cursor-pointer rounded-lg py-1.5 font-mono-ed text-[9px] uppercase tracking-[0.14em] transition-colors ${
                tab === item.id
                  ? isLight
                    ? 'bg-[#141210] text-[#F4EFE6]'
                    : 'bg-[#F4EFE6] text-[#0D0C0A]'
                  : `${subtleText}`
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Status Filter Pills */}
        <div className="mt-2.5 flex items-center gap-1.5">
          {(
            [
              { id: 'all', label: 'All status' },
              { id: 'verified', label: 'Verified' },
              { id: 'pending', label: 'Approx / Pending' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setStatusFilter(f.id)}
              className={`cursor-pointer rounded-full border px-2.5 py-0.5 font-mono-ed text-[9px] uppercase tracking-[0.14em] transition-colors ${
                statusFilter === f.id
                  ? isLight
                    ? 'border-[#C85A32] bg-[#C85A32]/12 text-[#C85A32]'
                    : 'border-[#D4A359] bg-[#D4A359]/15 text-[#D4A359]'
                  : `${divider} ${subtleText}`
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results List */}
      <div className="atlas-scroll flex-1 overflow-y-auto px-2 py-2">
        {filteredLandmarks.length === 0 && filteredCommunities.length === 0 ? (
          <div className="px-4 py-12 text-center">
            <p className={`font-mono-ed text-[10px] uppercase tracking-[0.18em] ${subtleText}`}>
              No matching places
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setTab('all');
                setStatusFilter('all');
              }}
              className={`mt-3 cursor-pointer font-mono-ed text-[10px] uppercase tracking-[0.18em] underline ${accentText}`}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Landmarks Group */}
            {filteredLandmarks.length > 0 && (
              <div>
                <p
                  className={`px-2.5 pb-1.5 font-mono-ed text-[9px] uppercase tracking-[0.2em] ${accentText}`}
                >
                  Key Landmarks · {filteredLandmarks.length}
                </p>
                <ul className="space-y-0.5">
                  {filteredLandmarks.map((loc) => {
                    const isSelected =
                      selection?.kind === 'landmark' && selection.item.id === loc.id;
                    return (
                      <li key={loc.id}>
                        <button
                          type="button"
                          onClick={() => onSelectLandmark(loc.id)}
                          className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors ${
                            isSelected ? activeRow : hoverRow
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <MapPin className={`h-3.5 w-3.5 shrink-0 ${accentText}`} />
                            <div className="min-w-0">
                              <p className="truncate text-xs font-medium">{loc.name}</p>
                              {loc.coordinates && (
                                <p className={`font-mono-ed text-[9px] ${subtleText}`}>
                                  {formatMeridianOffset(
                                    loc.coordinates.latitude,
                                    loc.coordinates.longitude,
                                  )}
                                </p>
                              )}
                            </div>
                          </div>
                          <span
                            className={`shrink-0 font-mono-ed text-[8px] uppercase tracking-[0.16em] ${
                              loc.verificationStatus === 'verified' ? accentText : subtleText
                            }`}
                          >
                            {loc.verificationStatus === 'verified' ? 'Verified' : 'Approx'}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {/* Communities Group */}
            {filteredCommunities.length > 0 && (
              <div>
                <p
                  className={`px-2.5 pb-1.5 font-mono-ed text-[9px] uppercase tracking-[0.2em] ${subtleText}`}
                >
                  Planned Districts · {filteredCommunities.length}
                </p>
                <ul className="space-y-0.5">
                  {filteredCommunities.map((community) => {
                    const isSelected =
                      selection?.kind === 'community' &&
                      selection.item.number === community.number;
                    const verified = community.coordinates?.verificationStatus === 'verified';
                    return (
                      <li key={community.slug}>
                        <button
                          type="button"
                          onClick={() => onSelectCommunity(community.number)}
                          className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors ${
                            isSelected ? activeRow : hoverRow
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border font-mono-ed text-[10px] ${divider}`}
                            >
                              {String(community.number).padStart(2, '0')}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-xs font-medium">{community.name}</p>
                              <p className={`font-mono-ed text-[9px] ${subtleText}`}>
                                {community.coordinates
                                  ? formatMeridianOffset(
                                      community.coordinates.latitude,
                                      community.coordinates.longitude,
                                    )
                                  : 'Location pending'}
                              </p>
                            </div>
                          </div>
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full ${
                              verified
                                ? isLight
                                  ? 'bg-[#141210]'
                                  : 'bg-[#F4EFE6]'
                                : community.coordinates
                                  ? 'bg-[#D4A359]'
                                  : 'bg-[#C85A32]/65'
                            }`}
                            title={
                              verified
                                ? 'Verified OSM node'
                                : community.coordinates
                                  ? 'Approximate hint'
                                  : 'Pending verification'
                            }
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
