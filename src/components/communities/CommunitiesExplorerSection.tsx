import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Compass, Grid, List, Search } from 'lucide-react';
import {
  COMMUNITIES_26,
  type CommunityRecord,
  type MunicipalityType,
} from '../../data/communities26';
import { MEDIA_ARCHIVE, type ArchivePhoto } from '../../data/mediaArchive';

interface CommunitiesExplorerSectionProps {
  isStandalonePage?: boolean;
  onOpenCommunityPage: (communityId: string) => void;
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
  onFlyMain3DMap: (community: CommunityRecord) => void;
  onOpenFullDirectoryPage?: () => void;
}

const MUNICIPALITY_FILTERS: Array<{ label: string; value: 'ALL' | MunicipalityType }> = [
  { label: 'All 26', value: 'ALL' },
  { label: 'Tema Metropolitan (TMA)', value: 'Tema Metropolitan Assembly' },
  { label: 'Tema West (TWMA)', value: 'Tema West Municipal Assembly' },
  { label: 'Kpone-Katamanso (KKMA)', value: 'Kpone-Katamanso Municipal Assembly' },
];

export function CommunitiesExplorerSection({
  isStandalonePage = false,
  onOpenCommunityPage,
  onInspectPhoto,
  onFlyMain3DMap,
  onOpenFullDirectoryPage,
}: CommunitiesExplorerSectionProps) {
  const [muniFilter, setMuniFilter] = useState<'ALL' | MunicipalityType>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'index' | 'contact-sheet'>(
    isStandalonePage ? 'contact-sheet' : 'index',
  );
  const [hoveredCommunity, setHoveredCommunity] = useState<CommunityRecord | null>(null);

  const previewRef = useRef<HTMLDivElement | null>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const pointerPos = useRef({ x: 0, y: 0, rot: 0 });

  const filteredCommunities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COMMUNITIES_26.filter((c) => {
      if (muniFilter !== 'ALL' && c.municipality !== muniFilter) return false;
      if (!q) return true;
      const haystack = [
        c.name,
        c.shortName,
        String(c.number),
        c.municipality,
        c.sector,
        c.geographicalPosition,
        ...c.landmarks,
        ...c.schoolsAndInstitutions,
        ...c.roadsAndJunctions,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [muniFilter, searchQuery]);

  const hoveredPhoto = useMemo(() => {
    if (!hoveredCommunity) return null;
    const id = hoveredCommunity.photoIds[0];
    return id ? MEDIA_ARCHIVE[id] ?? null : null;
  }, [hoveredCommunity]);

  useEffect(() => {
    if (viewMode !== 'index') return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    let rafId = 0;
    const tick = () => {
      const dx = pointerTarget.current.x - pointerPos.current.x;
      const dy = pointerTarget.current.y - pointerPos.current.y;
      pointerPos.current.x += dx * 0.14;
      pointerPos.current.y += dy * 0.14;
      const targetRot = Math.max(-5.5, Math.min(5.5, dx * 0.08));
      pointerPos.current.rot += (targetRot - pointerPos.current.rot) * 0.14;

      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${pointerPos.current.x + 28}px, ${
          pointerPos.current.y - 125
        }px, 0) rotate(${pointerPos.current.rot.toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [viewMode]);

  return (
    <section
      id="communities-directory"
      className={`relative w-full bg-[#F4F1E9] text-[#080B10] ${
        isStandalonePage ? 'pb-28 pt-12 sm:pb-36 sm:pt-16' : 'py-24 sm:py-36'
      }`}
      onMouseMove={(e) => {
        pointerTarget.current.x = e.clientX;
        pointerTarget.current.y = e.clientY;
      }}
    >
      <div className="mx-auto max-w-[1480px] px-6 sm:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#080B10]/14 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#176080]">
              THE COMPLETE 26-COMMUNITY ATLAS · ZERO OMITTED PRECINCTS
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.4rem,6vw,5.4rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#080B10]">
              Communities{' '}
              <span className="font-editorial font-normal italic normal-case text-[#176080]">
                01 through 26
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4E5963] sm:text-base">
              Every planned community carries its own dedicated page, unique verified aerial or
              ground photography, geographical landmarks, municipal status, and links to
              neighbouring Tema communities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            {!isStandalonePage && onOpenFullDirectoryPage && (
              <button
                type="button"
                onClick={onOpenFullDirectoryPage}
                className="inline-flex items-center gap-2 border border-[#102A3A] bg-[#102A3A] px-4 py-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F4F1E9] transition-colors hover:bg-[#176080]"
              >
                <span>Open Dedicated Directory</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
            <div className="inline-flex border border-[#080B10]/20">
              <button
                type="button"
                onClick={() => setViewMode('index')}
                className={`inline-flex items-center gap-2 px-4 py-2 font-mono-spatial text-[10px] uppercase tracking-[0.2em] transition-colors ${
                  viewMode === 'index'
                    ? 'bg-[#080B10] text-[#F4F1E9]'
                    : 'text-[#080B10]/70 hover:text-[#080B10]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>Index</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('contact-sheet')}
                className={`inline-flex items-center gap-2 border-l border-[#080B10]/20 px-4 py-2 font-mono-spatial text-[10px] uppercase tracking-[0.2em] transition-colors ${
                  viewMode === 'contact-sheet'
                    ? 'bg-[#080B10] text-[#F4F1E9]'
                    : 'text-[#080B10]/70 hover:text-[#080B10]'
                }`}
              >
                <Grid className="h-3.5 w-3.5" />
                <span>Visual Grid</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="mt-8 flex flex-col justify-between gap-5 pb-8 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            {MUNICIPALITY_FILTERS.map((f) => {
              const active = muniFilter === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setMuniFilter(f.value)}
                  className={`pb-1 font-display text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                    active
                      ? 'border-b-2 border-[#176080] text-[#080B10]'
                      : 'text-[#4E5963] hover:text-[#080B10]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#4E5963]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search community, school, landmark..."
              aria-label="Search Tema communities"
              className="w-full border border-[#080B10]/22 bg-transparent py-2.5 pl-10 pr-4 text-xs text-[#080B10] placeholder:text-[#4E5963] focus:border-[#176080] focus:outline-none"
            />
          </div>
        </div>

        {/* MODE 1: ARCHITECTURAL INDEX WITH FLOATING HOVER PLATE */}
        {viewMode === 'index' ? (
          <div
            className="border-t border-[#080B10]/15"
            onMouseLeave={() => setHoveredCommunity(null)}
          >
            {filteredCommunities.map((comm) => {
              const thumb = MEDIA_ARCHIVE[comm.photoIds[0]];
              return (
                <div
                  key={comm.id}
                  onMouseEnter={() => setHoveredCommunity(comm)}
                  className="group grid grid-cols-12 items-center gap-4 border-b border-[#080B10]/12 py-5 transition-colors hover:bg-[#102A3A]/[0.05] sm:py-6"
                >
                  <button
                    type="button"
                    onClick={() => onOpenCommunityPage(comm.id)}
                    className="col-span-10 grid grid-cols-10 items-center gap-4 text-left sm:col-span-10"
                    data-cursor="OPEN"
                  >
                    <span className="col-span-2 font-display text-lg font-bold tracking-tight text-[#176080] sm:col-span-1 sm:text-xl">
                      {String(comm.number).padStart(2, '0')}
                    </span>

                    <div className="col-span-8 sm:col-span-4">
                      <p className="font-editorial text-2xl font-normal text-[#080B10] transition-transform duration-300 group-hover:translate-x-1.5 sm:text-3xl">
                        {comm.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#4E5963] sm:hidden">
                        {comm.municipality}
                      </p>
                    </div>

                    <div className="hidden sm:col-span-3 sm:block">
                      <p className="font-mono-spatial text-[10px] uppercase tracking-[0.18em] text-[#4E5963]">
                        {comm.municipality
                          .replace(' Assembly', '')
                          .replace(' Municipal', '')
                          .replace(' Metropolitan', ' Metro')}
                      </p>
                      <p className="mt-0.5 font-mono-spatial text-[9px] text-[#4E5963]/80">
                        {comm.dms}
                      </p>
                    </div>

                    <p className="hidden truncate text-xs text-[#4E5963] md:col-span-2 md:block">
                      {comm.landmarks[0] ?? comm.geographicalPosition}
                    </p>
                  </button>

                  <div className="col-span-2 flex items-center justify-end gap-3">
                    {thumb && (
                      <button
                        type="button"
                        onClick={() => onInspectPhoto(thumb, [thumb])}
                        className="hidden h-9 w-14 overflow-hidden bg-[#102A3A] xl:block"
                        title={`Inspect ${comm.name} lead plate`}
                      >
                        <img
                          src={thumb.src}
                          alt={thumb.alt}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onFlyMain3DMap(comm)}
                      aria-label={`Locate ${comm.name} on 3D map`}
                      className="hidden p-1.5 text-[#4E5963] transition-colors hover:text-[#176080] sm:inline-flex"
                      title="Locate in 3D Explorer"
                    >
                      <Compass className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenCommunityPage(comm.id)}
                      className="inline-flex items-center gap-1 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-[#102A3A] transition-colors group-hover:text-[#176080]"
                    >
                      <span className="hidden sm:inline">Page</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* MODE 2: VISUAL CONTACT SHEET GRID — UNIQUE IMAGE PER COMMUNITY */
          <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCommunities.map((comm) => {
              const lead = MEDIA_ARCHIVE[comm.photoIds[0]];
              return (
                <article
                  key={comm.id}
                  className="group flex flex-col justify-between border-b border-[#080B10]/14 pb-6"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onOpenCommunityPage(comm.id)}
                      className="relative block aspect-[16/10] w-full overflow-hidden bg-[#102A3A] text-left"
                      data-cursor="OPEN"
                    >
                      {lead && (
                        <img
                          src={lead.src}
                          alt={lead.alt}
                          loading="lazy"
                          className={`${
                            lead.medium === 'aerial-plate'
                              ? 'cinema-plate-aerial'
                              : 'cinema-plate'
                          } h-full w-full object-cover group-hover:scale-[1.06]`}
                        />
                      )}
                      <span className="absolute left-3 top-3 bg-[#080B10]/85 px-2.5 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C7A66A] backdrop-blur-sm">
                        {comm.shortName}
                      </span>
                      <span className="absolute bottom-3 right-3 bg-[#080B10]/82 px-2 py-0.5 font-mono-spatial text-[9px] uppercase tracking-[0.18em] text-[#F4F1E9]">
                        {comm.photoIds.length}{' '}
                        {comm.photoIds.length === 1 ? 'Plate' : 'Plates'}
                      </span>
                    </button>

                    <div className="mt-4 flex items-center justify-between gap-2 font-mono-spatial text-[9px] uppercase tracking-[0.2em] text-[#176080]">
                      <span>{comm.municipality.replace(' Assembly', '')}</span>
                      <span className="text-[#4E5963]">{comm.dms}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenCommunityPage(comm.id)}
                      className="mt-1.5 block text-left"
                    >
                      <h3 className="font-editorial text-2xl text-[#080B10] transition-colors group-hover:text-[#176080]">
                        {comm.name}
                      </h3>
                    </button>

                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4E5963]">
                      {comm.geographicalDescription}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenCommunityPage(comm.id)}
                      className="inline-flex items-center gap-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-[#080B10] transition-colors hover:text-[#176080]"
                    >
                      <span>Explore Community</span>
                      <span>→</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onFlyMain3DMap(comm)}
                      className="inline-flex items-center gap-1.5 font-mono-spatial text-[10px] uppercase tracking-[0.18em] text-[#4E5963] transition-colors hover:text-[#176080]"
                    >
                      <Compass className="h-3.5 w-3.5" />
                      <span>3D Map</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {filteredCommunities.length === 0 && (
          <div className="py-16 text-center">
            <p className="font-editorial text-2xl text-[#4E5963]">
              No Tema community matches “{searchQuery}”.
            </p>
          </div>
        )}
      </div>

      {/* Desktop Spring-Interpolated Floating Aerial Plate Preview (Index Mode) */}
      {viewMode === 'index' && (
        <div
          ref={previewRef}
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 z-30 hidden w-[360px] overflow-hidden border border-[#C7A66A]/65 bg-[#080B10] shadow-2xl transition-opacity duration-300 lg:block ${
            hoveredPhoto ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {hoveredPhoto && hoveredCommunity && (
            <>
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={hoveredPhoto.src}
                  alt={hoveredPhoto.alt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#F4F1E9]/12 px-3.5 py-2.5">
                <span className="font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C7A66A]">
                  {hoveredCommunity.shortName} · {hoveredCommunity.name}
                </span>
                <span className="font-mono-spatial text-[9px] text-[#A5ADB5]">
                  {hoveredCommunity.photoIds.length} Plates
                </span>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}
