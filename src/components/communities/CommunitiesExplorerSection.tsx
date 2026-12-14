import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Grid,
  List,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import {
  COMMUNITIES_26,
  type CommunityRecord,
  type MunicipalityType,
} from '../../data/communities26';
import { MEDIA_ARCHIVE, type ArchivePhoto } from '../../data/mediaArchive';
import { CommunityMiniMap } from './CommunityMiniMap';

interface CommunitiesExplorerSectionProps {
  selectedCommunityId: string | null;
  onSelectCommunityId: (id: string | null) => void;
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
  onFlyMain3DMap: (community: CommunityRecord) => void;
}

const MUNICIPALITY_FILTERS: Array<{ label: string; value: 'ALL' | MunicipalityType }> = [
  { label: 'All 26', value: 'ALL' },
  { label: 'Tema Metropolitan (TMA)', value: 'Tema Metropolitan Assembly' },
  { label: 'Tema West (TWMA)', value: 'Tema West Municipal Assembly' },
  { label: 'Kpone-Katamanso (KKMA)', value: 'Kpone-Katamanso Municipal Assembly' },
];

export function CommunitiesExplorerSection({
  selectedCommunityId,
  onSelectCommunityId,
  onInspectPhoto,
  onFlyMain3DMap,
}: CommunitiesExplorerSectionProps) {
  const [muniFilter, setMuniFilter] = useState<'ALL' | MunicipalityType>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'index' | 'contact-sheet'>('index');
  const [hoveredCommunity, setHoveredCommunity] = useState<CommunityRecord | null>(null);

  // Spring-interpolated cursor-following preview card for the Editorial Index
  const previewRef = useRef<HTMLDivElement | null>(null);
  const pointerTarget = useRef({ x: 0, y: 0, vx: 0 });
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

  const activeCommunity = useMemo(
    () => COMMUNITIES_26.find((c) => c.id === selectedCommunityId) ?? null,
    [selectedCommunityId],
  );

  const activeIndex = activeCommunity
    ? COMMUNITIES_26.findIndex((c) => c.id === activeCommunity.id)
    : -1;

  const activePhotos = useMemo(() => {
    if (!activeCommunity) return [];
    return activeCommunity.photoIds
      .map((id) => MEDIA_ARCHIVE[id])
      .filter((p): p is ArchivePhoto => Boolean(p));
  }, [activeCommunity]);

  const hoveredPhoto = useMemo(() => {
    if (!hoveredCommunity) return null;
    const id = hoveredCommunity.photoIds[0];
    return id ? MEDIA_ARCHIVE[id] ?? null : null;
  }, [hoveredCommunity]);

  // Smooth spring animation loop for the floating hover aerial preview (desktop index mode)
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
      const targetRot = Math.max(-6, Math.min(6, dx * 0.08));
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

  // Keyboard traversal inside the Community Monograph drawer
  useEffect(() => {
    if (!activeCommunity) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSelectCommunityId(null);
      } else if (e.key === 'ArrowRight') {
        const next = COMMUNITIES_26[(activeIndex + 1) % COMMUNITIES_26.length];
        onSelectCommunityId(next.id);
      } else if (e.key === 'ArrowLeft') {
        const prev =
          COMMUNITIES_26[(activeIndex - 1 + COMMUNITIES_26.length) % COMMUNITIES_26.length];
        onSelectCommunityId(prev.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeCommunity, activeIndex, onSelectCommunityId]);

  const stepCommunity = (dir: -1 | 1) => {
    if (activeIndex < 0) return;
    const next =
      COMMUNITIES_26[(activeIndex + dir + COMMUNITIES_26.length) % COMMUNITIES_26.length];
    onSelectCommunityId(next.id);
  };

  return (
    <section
      id="communities-directory"
      className="relative w-full bg-[#F2EDE3] py-24 text-[#10100F] sm:py-32"
      onMouseMove={(e) => {
        pointerTarget.current.x = e.clientX;
        pointerTarget.current.y = e.clientY;
      }}
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#10100F]/15 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#976F34]">
              COMPLETE ARCHITECTURAL ATLAS · 01 THROUGH 26
            </p>
            <h2 className="font-editorial mt-3 text-[clamp(2.8rem,6.5vw,5.6rem)] font-light leading-[0.94] text-[#10100F]">
              Every Single <span className="italic text-[#976F34]">Community.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#10100F]/72 sm:text-base">
              All twenty-six original planned communities of Greater Tema — individually captured
              in sub-meter aerial photography, accurately positioned across TMA, Tema West
              (constituted March 2018 via L.I. 2317), and Kpone-Katamanso, and openable into full
              interactive monographs.
            </p>
          </div>

          {/* Search & View Toggle */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#666158]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search community, school, road..."
                aria-label="Search Tema 26 communities"
                className="w-full border border-[#10100F]/20 bg-transparent py-2.5 pl-10 pr-4 text-xs text-[#10100F] placeholder:text-[#666158] focus:border-[#976F34] focus:outline-none sm:w-64"
              />
            </div>

            <div className="inline-flex border border-[#10100F]/20">
              <button
                type="button"
                onClick={() => setViewMode('index')}
                className={`inline-flex items-center gap-2 px-3.5 py-2.5 font-mono-spatial text-[10px] uppercase tracking-[0.2em] transition-colors ${
                  viewMode === 'index'
                    ? 'bg-[#10100F] text-[#F2EDE3]'
                    : 'text-[#666158] hover:text-[#10100F]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>Index</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('contact-sheet')}
                className={`inline-flex items-center gap-2 border-l border-[#10100F]/20 px-3.5 py-2.5 font-mono-spatial text-[10px] uppercase tracking-[0.2em] transition-colors ${
                  viewMode === 'contact-sheet'
                    ? 'bg-[#10100F] text-[#F2EDE3]'
                    : 'text-[#666158] hover:text-[#10100F]'
                }`}
              >
                <Grid className="h-3.5 w-3.5" />
                <span>Aerial Grid</span>
              </button>
            </div>
          </div>
        </div>

        {/* Municipality Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#10100F]/12 pb-6">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5">
            {MUNICIPALITY_FILTERS.map((f) => {
              const active = muniFilter === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setMuniFilter(f.value)}
                  className={`pb-1 font-mono-spatial text-[10px] uppercase tracking-[0.22em] transition-colors ${
                    active
                      ? 'border-b border-[#976F34] text-[#10100F]'
                      : 'text-[#666158] hover:text-[#10100F]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
          <span className="font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#666158]">
            Showing {filteredCommunities.length} / 26 Communities
          </span>
        </div>

        {/* VIEW 1: LOCOMOTIVE-STYLE EDITORIAL INDEX WITH FLOATING AERIAL PREVIEW */}
        {viewMode === 'index' ? (
          <div
            className="mt-2 divide-y divide-[#10100F]/12 border-b border-[#10100F]/12"
            onMouseLeave={() => setHoveredCommunity(null)}
          >
            {filteredCommunities.map((comm) => {
              const leadPhoto = MEDIA_ARCHIVE[comm.photoIds[0]];
              return (
                <button
                  key={comm.id}
                  type="button"
                  onMouseEnter={() => setHoveredCommunity(comm)}
                  onClick={() => onSelectCommunityId(comm.id)}
                  className="group grid w-full grid-cols-12 items-center gap-4 py-5 text-left transition-colors hover:bg-[#10100F]/[0.035] sm:py-6"
                  data-cursor="OPEN"
                >
                  {/* Number */}
                  <span className="col-span-2 font-mono-spatial text-xs text-[#976F34] sm:col-span-1">
                    {String(comm.number).padStart(2, '0')}
                  </span>

                  {/* Community Name */}
                  <div className="col-span-10 sm:col-span-4">
                    <h3 className="font-editorial text-2xl font-light text-[#10100F] transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl">
                      {comm.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#666158] sm:hidden">
                      {comm.municipality}
                    </p>
                  </div>

                  {/* Municipality */}
                  <div className="hidden sm:col-span-3 sm:block">
                    <span className="font-mono-spatial text-[10px] uppercase tracking-[0.16em] text-[#666158]">
                      {comm.municipality.replace(' Municipal Assembly', '').replace(' Metropolitan Assembly', ' Metro (TMA)')}
                    </span>
                  </div>

                  {/* Key Landmark / Character */}
                  <div className="hidden lg:col-span-3 lg:block">
                    <p className="truncate text-xs text-[#10100F]/72">
                      {comm.landmarks[0] ?? comm.geographicalPosition}
                    </p>
                  </div>

                  {/* Mobile thumbnail + Desktop Arrow */}
                  <div className="hidden items-center justify-end gap-3 sm:col-span-4 sm:flex lg:col-span-1">
                    {leadPhoto && (
                      <img
                        src={leadPhoto.src}
                        alt=""
                        loading="lazy"
                        className="h-9 w-14 object-cover opacity-80 lg:hidden"
                      />
                    )}
                    <span className="font-mono-spatial text-xs text-[#976F34] transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          /* VIEW 2: ALL-26 AERIAL CONTACT SHEET (Every single part of Tema visible at once!) */
          <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCommunities.map((comm) => {
              const leadPhoto = MEDIA_ARCHIVE[comm.photoIds[0]];
              return (
                <article
                  key={comm.id}
                  onClick={() => onSelectCommunityId(comm.id)}
                  className="group cursor-pointer"
                  data-cursor="OPEN"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#10100F]">
                    {leadPhoto && (
                      <img
                        src={leadPhoto.src}
                        alt={leadPhoto.alt}
                        loading="lazy"
                        className="cinema-plate-aerial h-full w-full object-cover group-hover:scale-[1.06]"
                      />
                    )}
                    <span className="pointer-events-none absolute left-3 top-3 bg-[#07080A]/80 px-2 py-0.5 font-mono-spatial text-[10px] tracking-[0.2em] text-[#F3EFE6]">
                      {comm.shortName}
                    </span>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-3 border-b border-[#10100F]/12 pb-3">
                    <div>
                      <h3 className="font-editorial text-xl font-light text-[#10100F] group-hover:text-[#976F34]">
                        {comm.name}
                      </h3>
                      <p className="mt-0.5 font-mono-spatial text-[9px] uppercase tracking-[0.16em] text-[#666158]">
                        {comm.municipality.replace(' Assembly', '')}
                      </p>
                    </div>
                    <span className="font-mono-spatial text-[10px] text-[#976F34]">
                      {comm.photoIds.length} {comm.photoIds.length === 1 ? 'Plate' : 'Plates'}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {filteredCommunities.length === 0 && (
          <div className="py-16 text-center">
            <p className="font-editorial text-2xl text-[#666158]">
              No communities match “{searchQuery}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setMuniFilter('ALL');
              }}
              className="mt-4 border-b border-[#976F34] pb-1 font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#10100F]"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>

      {/* Floating Spring-Physics Hover Preview Card (Desktop Editorial Index) */}
      {viewMode === 'index' && (
        <div
          ref={previewRef}
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 z-30 hidden w-[360px] overflow-hidden border border-[#10100F]/20 bg-[#07080A] shadow-[0_28px_70px_rgba(0,0,0,0.35)] transition-opacity duration-300 lg:block ${
            hoveredCommunity && hoveredPhoto ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ willChange: 'transform, opacity' }}
        >
          {hoveredPhoto && hoveredCommunity && (
            <>
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={hoveredPhoto.src}
                  alt=""
                  className="cinema-plate-aerial h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-4 py-3 text-[#F3EFE6]">
                <div>
                  <p className="font-mono-spatial text-[9px] uppercase tracking-[0.22em] text-[#C8A26A]">
                    {hoveredCommunity.shortName} · {hoveredCommunity.dms}
                  </p>
                  <p className="font-editorial text-lg font-light">{hoveredCommunity.name}</p>
                </div>
                <span className="font-mono-spatial text-[9px] uppercase tracking-[0.18em] text-[#8F8C84]">
                  Esri Aerial
                </span>
              </div>
            </>
          )}
        </div>
      )}

      {/* FULL-SCREEN COMMUNITY MONOGRAPH DRAWER (1 ↔ 26 Seamless Exploration) */}
      {activeCommunity && (
        <div
          className="fixed inset-0 z-[80] overflow-y-auto bg-[#07080A] text-[#F3EFE6]"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCommunity.name} Monograph`}
          data-lenis-prevent
        >
          {/* Sticky Top Monograph Bar */}
          <div className="sticky top-0 z-20 border-b border-[#F3EFE6]/12 bg-[#07080A]/92 px-5 py-4 backdrop-blur-md sm:px-10">
            <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="font-mono-spatial text-[11px] uppercase tracking-[0.28em] text-[#C8A26A]">
                  {String(activeCommunity.number).padStart(2, '0')} / 26
                </span>
                <span className="hidden h-3 w-[1px] bg-[#F3EFE6]/20 sm:inline-block" />
                <span className="hidden font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#8F8C84] sm:inline-block">
                  {activeCommunity.municipality}
                </span>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => stepCommunity(-1)}
                  className="inline-flex items-center gap-1.5 border border-[#F3EFE6]/18 px-3 py-1.5 font-mono-spatial text-[10px] uppercase tracking-[0.2em] text-[#F3EFE6]/80 transition-colors hover:border-[#C8A26A] hover:text-[#C8A26A]"
                  aria-label="Previous Community"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepCommunity(1)}
                  className="inline-flex items-center gap-1.5 border border-[#F3EFE6]/18 px-3 py-1.5 font-mono-spatial text-[10px] uppercase tracking-[0.2em] text-[#F3EFE6]/80 transition-colors hover:border-[#C8A26A] hover:text-[#C8A26A]"
                  aria-label="Next Community"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectCommunityId(null)}
                  className="ml-2 inline-flex items-center gap-1.5 bg-[#F3EFE6] px-3.5 py-1.5 font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#07080A] transition-colors hover:bg-[#C8A26A]"
                >
                  <span>Close</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Monograph Body */}
          <div className="mx-auto max-w-[1440px] px-6 py-10 sm:px-12 sm:py-14">
            {/* Hero Title & Coordinates */}
            <div className="grid gap-8 border-b border-[#F3EFE6]/12 pb-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#C8A26A]">
                  {activeCommunity.sector} · {activeCommunity.dms}
                </p>
                <h2 className="font-editorial mt-3 text-[clamp(3rem,7vw,6.2rem)] font-light leading-[0.94] text-[#F3EFE6]">
                  {activeCommunity.name}
                </h2>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#F3EFE6]/80 sm:text-lg">
                  {activeCommunity.geographicalDescription}
                </p>
              </div>

              <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
                <p className="text-xs leading-relaxed text-[#8F8C84] lg:text-right">
                  {activeCommunity.municipalityNote}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const target = activeCommunity;
                    onSelectCommunityId(null);
                    onFlyMain3DMap(target);
                  }}
                  className="inline-flex items-center gap-2 border border-[#C8A26A]/65 px-4 py-2.5 font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#C8A26A] transition-colors hover:bg-[#C8A26A] hover:text-[#07080A]"
                >
                  <Compass className="h-3.5 w-3.5" />
                  <span>Fly Main 3D Map to {activeCommunity.shortName}</span>
                </button>
              </div>
            </div>

            {/* Dual Visual Stage: High-Res Verified Photography + Live Interactive 3D Aerial Map */}
            <div className="mt-10 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                {activePhotos[0] && (
                  <button
                    type="button"
                    onClick={() => onInspectPhoto(activePhotos[0], activePhotos)}
                    className="group relative block aspect-[16/10] w-full overflow-hidden border border-[#F3EFE6]/12 bg-[#101114] text-left"
                    data-cursor="VIEW"
                  >
                    <img
                      src={activePhotos[0].src}
                      alt={activePhotos[0].alt}
                      className="cinema-plate-aerial h-full w-full object-cover group-hover:scale-[1.03]"
                    />
                  </button>
                )}

                {activePhotos.length > 1 && (
                  <div className="mt-4 grid grid-cols-3 gap-4">
                    {activePhotos.slice(1).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => onInspectPhoto(p, activePhotos)}
                        className="group relative aspect-[16/10] overflow-hidden border border-[#F3EFE6]/12 bg-[#101114]"
                        data-cursor="VIEW"
                      >
                        <img
                          src={p.src}
                          alt={p.alt}
                          className="cinema-plate h-full w-full object-cover group-hover:scale-[1.06]"
                        />
                      </button>
                    ))}
                  </div>
                )}

                <p className="mt-3 font-mono-spatial text-[10px] leading-relaxed text-[#8F8C84]">
                  <span className="uppercase tracking-[0.2em] text-[#C8A26A]">Archive Note: </span>
                  {activeCommunity.photographyNote}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="mb-3 flex items-center justify-between font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#8F8C84]">
                  <span className="inline-flex items-center gap-1.5 text-[#C8A26A]">
                    <MapPin className="h-3.5 w-3.5" /> Interactive 3D Satellite View
                  </span>
                  <span>Drag / Orbit</span>
                </div>
                <CommunityMiniMap
                  lat={activeCommunity.lat}
                  lng={activeCommunity.lng}
                  name={activeCommunity.name}
                />
                <p className="mt-3 text-xs leading-relaxed text-[#8F8C84]">
                  <strong className="font-normal text-[#F3EFE6]">Geographical Position:</strong>{' '}
                  {activeCommunity.geographicalPosition}
                </p>
              </div>
            </div>

            {/* Complete Verified Dossier Grid */}
            <div className="mt-12 grid gap-10 border-t border-[#F3EFE6]/12 pt-10 md:grid-cols-2 lg:grid-cols-3">
              <div>
                <h3 className="font-mono-spatial text-[10px] uppercase tracking-[0.28em] text-[#C8A26A]">
                  Roads & Junctions
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#F3EFE6]/80">
                  {activeCommunity.roadsAndJunctions.map((r) => (
                    <li key={r} className="border-l border-[#F3EFE6]/15 pl-3">
                      {r}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono-spatial text-[10px] uppercase tracking-[0.28em] text-[#C8A26A]">
                  Notable Landmarks
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#F3EFE6]/80">
                  {activeCommunity.landmarks.map((l) => (
                    <li key={l} className="border-l border-[#F3EFE6]/15 pl-3">
                      {l}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono-spatial text-[10px] uppercase tracking-[0.28em] text-[#C8A26A]">
                  Schools & Institutions
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#F3EFE6]/80">
                  {activeCommunity.schoolsAndInstitutions.map((s) => (
                    <li key={s} className="border-l border-[#F3EFE6]/15 pl-3">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono-spatial text-[10px] uppercase tracking-[0.28em] text-[#C8A26A]">
                  Residential & Commercial Fabric
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#F3EFE6]/78">
                  {activeCommunity.residentialAndCommercial}
                </p>
              </div>

              <div>
                <h3 className="font-mono-spatial text-[10px] uppercase tracking-[0.28em] text-[#C8A26A]">
                  Markets & Recreation
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-[#F3EFE6]/80">
                  {[...activeCommunity.marketsAndShopping, ...activeCommunity.recreationalSpaces].map(
                    (item) => (
                      <li key={item} className="border-l border-[#F3EFE6]/15 pl-3">
                        {item}
                      </li>
                    ),
                  )}
                </ul>
              </div>

              <div>
                <h3 className="font-mono-spatial text-[10px] uppercase tracking-[0.28em] text-[#C8A26A]">
                  History & Facts
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#F3EFE6]/78">
                  {activeCommunity.historicalBackground}
                </p>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#C8A26A]/90">
                  {activeCommunity.interestingFacts.map((fact) => (
                    <li key={fact}>· {fact}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom 1 → 26 Quick Switcher Bar */}
            <div className="mt-14 border-t border-[#F3EFE6]/12 pt-8">
              <p className="font-mono-spatial text-[10px] uppercase tracking-[0.28em] text-[#8F8C84]">
                Jump Directly to Any Community (01 — 26)
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {COMMUNITIES_26.map((c) => {
                  const isSel = c.id === activeCommunity.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onSelectCommunityId(c.id)}
                      className={`h-9 w-11 font-mono-spatial text-xs transition-colors ${
                        isSel
                          ? 'bg-[#C8A26A] font-medium text-[#07080A]'
                          : 'border border-[#F3EFE6]/15 text-[#F3EFE6]/75 hover:border-[#C8A26A] hover:text-[#C8A26A]'
                      }`}
                    >
                      {String(c.number).padStart(2, '0')}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
