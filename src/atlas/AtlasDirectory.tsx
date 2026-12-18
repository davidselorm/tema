import { useEffect, useMemo, useRef, useState } from 'react';
import { Building2, ChevronLeft, Compass, MapPin, Search, X } from 'lucide-react';
import { COMMUNITIES_REGISTRY } from '@/data/communities/communities.registry';
import { GEO_LOCATIONS_REGISTRY } from '@/data/geography/locations.registry';
import { TEMA_POIS_REGISTRY, type PoiCategory } from '@/data/geography/pois.registry';
import { TEMA_TOWNS_REGISTRY } from '@/data/geography/towns.registry';
import {
  POI_CATEGORIES,
  POI_CATEGORY_MAP,
  formatMeridianOffset,
  type AtlasSelection,
} from './atlasConfig';

type DirectoryTab = 'places' | 'towns' | 'districts' | 'flagship';

interface AtlasDirectoryProps {
  isLight: boolean;
  isOpen: boolean;
  onClose: () => void;
  poiCategoryFilter: PoiCategory | 'all';
  onChangePoiCategory: (category: PoiCategory | 'all') => void;
  selection: AtlasSelection;
  onSelectTown: (townId: string) => void;
  onSelectCommunity: (communityNumber: number) => void;
  onSelectLandmark: (landmarkId: string) => void;
  onSelectPoi: (poiId: string) => void;
}

export function AtlasDirectory({
  isLight,
  isOpen,
  onClose,
  poiCategoryFilter,
  onChangePoiCategory,
  selection,
  onSelectTown,
  onSelectCommunity,
  onSelectLandmark,
  onSelectPoi,
}: AtlasDirectoryProps) {
  const [tab, setTab] = useState<DirectoryTab>('places');
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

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

  const trimmedQuery = query.trim().toLowerCase();

  const filteredTowns = useMemo(() => {
    if (tab !== 'towns' && !trimmedQuery) return [];
    return TEMA_TOWNS_REGISTRY.filter((town) => {
      if (!trimmedQuery) return true;
      return (
        town.name.toLowerCase().includes(trimmedQuery) ||
        town.municipality.toLowerCase().includes(trimmedQuery) ||
        town.summary.toLowerCase().includes(trimmedQuery)
      );
    });
  }, [tab, trimmedQuery]);

  const filteredPois = useMemo(() => {
    if (tab !== 'places' && !trimmedQuery) return [];
    return TEMA_POIS_REGISTRY.filter((poi) => {
      if (poiCategoryFilter !== 'all' && poi.category !== poiCategoryFilter) return false;
      if (!trimmedQuery) return true;
      return (
        poi.name.toLowerCase().includes(trimmedQuery) ||
        poi.area.toLowerCase().includes(trimmedQuery) ||
        POI_CATEGORY_MAP[poi.category].label.toLowerCase().includes(trimmedQuery)
      );
    });
  }, [tab, poiCategoryFilter, trimmedQuery]);

  const filteredLandmarks = useMemo(() => {
    if (tab !== 'flagship' && !trimmedQuery) return [];
    return GEO_LOCATIONS_REGISTRY.filter((loc) => {
      if (!trimmedQuery) return true;
      return (
        loc.name.toLowerCase().includes(trimmedQuery) ||
        (loc.municipalityDistinctionNote ?? '').toLowerCase().includes(trimmedQuery)
      );
    });
  }, [tab, trimmedQuery]);

  const filteredCommunities = useMemo(() => {
    if (tab !== 'districts' && !trimmedQuery) return [];
    return COMMUNITIES_REGISTRY.filter((c) => {
      if (!trimmedQuery) return true;
      return c.name.toLowerCase().includes(trimmedQuery) || String(c.number).includes(trimmedQuery);
    });
  }, [tab, trimmedQuery]);

  if (!isOpen) return null;

  const panelSurface = isLight
    ? 'border-[#141210]/14 bg-[#F4EFE6]/92 text-[#141210]'
    : 'border-[#F4EFE6]/14 bg-[#0D0C0A]/90 text-[#F4EFE6]';
  const subtleText = isLight ? 'text-[#6E675C]' : 'text-[#F4EFE6]/55';
  const divider = isLight ? 'border-[#141210]/10' : 'border-[#F4EFE6]/10';
  const accentText = isLight ? 'text-[#C85A32]' : 'text-[#D4A359]';
  const townAccent = isLight ? 'text-[#0F766E]' : 'text-[#2DD4BF]';
  const activeRow = isLight ? 'bg-[#C85A32]/14 text-[#141210]' : 'bg-[#D4A359]/18 text-[#F4EFE6]';
  const hoverRow = isLight ? 'hover:bg-[#141210]/5' : 'hover:bg-[#F4EFE6]/6';

  const totalCount =
    TEMA_POIS_REGISTRY.length +
    TEMA_TOWNS_REGISTRY.length +
    COMMUNITIES_REGISTRY.length +
    GEO_LOCATIONS_REGISTRY.length;

  return (
    <aside
      aria-label="Tema Atlas Directory"
      className={`absolute bottom-14 left-3 right-3 top-16 z-20 flex flex-col overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-xl transition-colors sm:bottom-12 sm:left-4 sm:right-auto sm:top-4 sm:w-[372px] ${panelSurface}`}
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
                {totalCount} Verified Locations · Greater Tema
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
            placeholder="Search towns, schools, courts, hospitals…"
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

        {/* Primary Tabs (4-way: Places, Towns, Districts, Key) */}
        <div
          className={`mt-3 grid grid-cols-4 rounded-xl border p-0.5 ${
            isLight ? 'border-[#141210]/10 bg-[#E7DFD1]/60' : 'border-[#F4EFE6]/10 bg-[#161411]'
          }`}
        >
          {(
            [
              { id: 'places', label: `Places (${TEMA_POIS_REGISTRY.length})` },
              { id: 'towns', label: `Towns (${TEMA_TOWNS_REGISTRY.length})` },
              { id: 'districts', label: `C1–26` },
              { id: 'flagship', label: `Key (${GEO_LOCATIONS_REGISTRY.length})` },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`cursor-pointer rounded-lg py-1.5 font-mono-ed text-[9px] uppercase tracking-[0.08em] transition-colors ${
                tab === item.id
                  ? isLight
                    ? 'bg-[#141210] text-[#F4EFE6]'
                    : 'bg-[#F4EFE6] text-[#0D0C0A]'
                  : subtleText
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Category Filter Chips (synced to map!) */}
        {(tab === 'places' || trimmedQuery.length > 0) && (
          <div className="mt-2.5 flex flex-wrap gap-1">
            <button
              type="button"
              onClick={() => onChangePoiCategory('all')}
              className={`cursor-pointer rounded-full border px-2.5 py-0.5 font-mono-ed text-[9px] uppercase tracking-[0.12em] transition-colors ${
                poiCategoryFilter === 'all'
                  ? isLight
                    ? 'border-[#141210] bg-[#141210] text-[#F4EFE6]'
                    : 'border-[#F4EFE6] bg-[#F4EFE6] text-[#0D0C0A]'
                  : `${divider} ${subtleText}`
              }`}
            >
              All
            </button>
            {POI_CATEGORIES.map((cat) => {
              const active = poiCategoryFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onChangePoiCategory(active ? 'all' : cat.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-ed text-[9px] uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? isLight
                        ? 'border-[#141210] bg-[#141210] text-[#F4EFE6]'
                        : 'border-[#F4EFE6] bg-[#F4EFE6] text-[#0D0C0A]'
                      : `${divider} ${subtleText}`
                  }`}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                  {cat.shortLabel}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Results List */}
      <div className="atlas-scroll flex-1 overflow-y-auto px-2 py-2">
        {filteredTowns.length === 0 &&
        filteredPois.length === 0 &&
        filteredLandmarks.length === 0 &&
        filteredCommunities.length === 0 ? (
          <div className="px-4 py-12 text-center">
            <p className={`font-mono-ed text-[10px] uppercase tracking-[0.18em] ${subtleText}`}>
              No matching places
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                onChangePoiCategory('all');
              }}
              className={`mt-3 cursor-pointer font-mono-ed text-[10px] uppercase tracking-[0.18em] underline ${accentText}`}
            >
              Reset search &amp; filters
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Greater Tema Towns & Enclaves */}
            {filteredTowns.length > 0 && (
              <div>
                <p
                  className={`px-2.5 pb-1.5 font-mono-ed text-[9px] uppercase tracking-[0.2em] ${townAccent}`}
                >
                  Greater Tema Towns &amp; Enclaves · {filteredTowns.length}
                </p>
                <ul className="space-y-0.5">
                  {filteredTowns.map((town) => {
                    const isSelected = selection?.kind === 'town' && selection.item.id === town.id;
                    return (
                      <li key={town.id}>
                        <button
                          type="button"
                          onClick={() => onSelectTown(town.id)}
                          className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors ${
                            isSelected ? activeRow : hoverRow
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <Building2 className={`h-3.5 w-3.5 shrink-0 ${townAccent}`} />
                            <div className="min-w-0">
                              <p className="truncate text-xs font-medium">{town.name}</p>
                              <p className={`truncate font-mono-ed text-[9px] ${subtleText}`}>
                                {town.municipality} ·{' '}
                                {formatMeridianOffset(
                                  town.coordinates.latitude,
                                  town.coordinates.longitude,
                                )}
                              </p>
                            </div>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {/* Flagship Landmarks */}
            {filteredLandmarks.length > 0 && (
              <div>
                <p
                  className={`px-2.5 pb-1.5 font-mono-ed text-[9px] uppercase tracking-[0.2em] ${accentText}`}
                >
                  Flagship Landmarks · {filteredLandmarks.length}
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
                          <span className={`shrink-0 font-mono-ed text-[8px] uppercase ${accentText}`}>
                            Photo
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {/* 219 Tema POIs */}
            {filteredPois.length > 0 && (
              <div>
                <p
                  className={`px-2.5 pb-1.5 font-mono-ed text-[9px] uppercase tracking-[0.2em] ${subtleText}`}
                >
                  {poiCategoryFilter === 'all'
                    ? `All Landmarks & Places · ${filteredPois.length}`
                    : `${POI_CATEGORY_MAP[poiCategoryFilter].label} · ${filteredPois.length}`}
                </p>
                <ul className="space-y-0.5">
                  {filteredPois.map((poi) => {
                    const isSelected = selection?.kind === 'poi' && selection.item.id === poi.id;
                    const meta = POI_CATEGORY_MAP[poi.category];
                    return (
                      <li key={poi.id}>
                        <button
                          type="button"
                          onClick={() => onSelectPoi(poi.id)}
                          className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors ${
                            isSelected ? activeRow : hoverRow
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{ backgroundColor: meta.color }}
                            />
                            <div className="min-w-0">
                              <p className="truncate text-xs font-medium">{poi.name}</p>
                              <p className={`truncate font-mono-ed text-[9px] ${subtleText}`}>
                                {poi.area} · {meta.shortLabel}
                              </p>
                            </div>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {/* 26 Planned Communities */}
            {filteredCommunities.length > 0 && (
              <div>
                <p
                  className={`px-2.5 pb-1.5 font-mono-ed text-[9px] uppercase tracking-[0.2em] ${subtleText}`}
                >
                  Planned Districts (C1–C26) · {filteredCommunities.length}
                </p>
                <ul className="space-y-0.5">
                  {filteredCommunities.map((community) => {
                    const isSelected =
                      selection?.kind === 'community' &&
                      selection.item.number === community.number;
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
                              {community.coordinates && (
                                <p className={`font-mono-ed text-[9px] ${subtleText}`}>
                                  {formatMeridianOffset(
                                    community.coordinates.latitude,
                                    community.coordinates.longitude,
                                  )}
                                </p>
                              )}
                            </div>
                          </div>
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
