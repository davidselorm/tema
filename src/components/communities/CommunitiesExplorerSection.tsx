import { useEffect, useMemo, useState } from 'react';
import {
  Building2,
  Camera,
  ChevronLeft,
  ChevronRight,
  Compass,
  GraduationCap,
  Landmark,
  MapPin,
  Maximize2,
  Navigation,
  Route,
  Search,
  ShoppingBag,
  Trees,
  X,
} from 'lucide-react';
import {
  COMMUNITIES_26,
  type CommunityRecord,
  type CommunitySector,
  type MunicipalityType,
} from '../../data/communities26';
import { MEDIA_ARCHIVE, type ArchivePhoto } from '../../data/mediaArchive';
import { CommunityMiniMap } from './CommunityMiniMap';

interface CommunitiesExplorerSectionProps {
  selectedCommunityId: string | null;
  onSelectCommunityId: (id: string | null) => void;
  onInspectPhoto: (photo: ArchivePhoto) => void;
  onFlyMain3DMap: (community: CommunityRecord) => void;
}

const SECTORS: ('All' | CommunitySector)[] = [
  'All',
  'Core Metropolis (1–12)',
  'Tema West Corridor (13–20)',
  'Northern & Eastern Expansion (21–26)',
];

const MUNICIPALITIES: ('All' | MunicipalityType)[] = [
  'All',
  'Tema Metropolitan Assembly',
  'Tema West Municipal Assembly',
  'Kpone-Katamanso Municipal Assembly',
];

function getMunicipalityBadgeClass(m: MunicipalityType): string {
  if (m === 'Tema Metropolitan Assembly') {
    return 'border-[#54D6E8]/40 bg-[#54D6E8]/10 text-[#54D6E8]';
  }
  if (m === 'Tema West Municipal Assembly') {
    return 'border-[#7CC6FE]/40 bg-[#7CC6FE]/10 text-[#7CC6FE]';
  }
  return 'border-[#E5A94C]/45 bg-[#E5A94C]/10 text-[#E5A94C]';
}

export function CommunitiesExplorerSection({
  selectedCommunityId,
  onSelectCommunityId,
  onInspectPhoto,
  onFlyMain3DMap,
}: CommunitiesExplorerSectionProps) {
  const [sectorFilter, setSectorFilter] = useState<'All' | CommunitySector>('All');
  const [muniFilter, setMuniFilter] = useState<'All' | MunicipalityType>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMMUNITIES_26.filter((c) => {
      if (sectorFilter !== 'All' && c.sector !== sectorFilter) return false;
      if (muniFilter !== 'All' && c.municipality !== muniFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        String(c.number) === q ||
        c.municipality.toLowerCase().includes(q) ||
        c.geographicalDescription.toLowerCase().includes(q) ||
        c.landmarks.some((l) => l.toLowerCase().includes(q)) ||
        c.schoolsAndInstitutions.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [sectorFilter, muniFilter, query]);

  const activeCommunity = useMemo(
    () => COMMUNITIES_26.find((c) => c.id === selectedCommunityId) ?? null,
    [selectedCommunityId],
  );

  // Keyboard navigation inside the dedicated Community Dossier (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (!activeCommunity) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSelectCommunityId(null);
      } else if (e.key === 'ArrowRight') {
        const nextNum = activeCommunity.number === 26 ? 1 : activeCommunity.number + 1;
        onSelectCommunityId(`community-${nextNum}`);
      } else if (e.key === 'ArrowLeft') {
        const prevNum = activeCommunity.number === 1 ? 26 : activeCommunity.number - 1;
        onSelectCommunityId(`community-${prevNum}`);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeCommunity, onSelectCommunityId]);

  const stepCommunity = (dir: -1 | 1) => {
    if (!activeCommunity) return;
    const nextNum = ((activeCommunity.number - 1 + dir + 26) % 26) + 1;
    onSelectCommunityId(`community-${nextNum}`);
  };

  return (
    <section
      id="communities-26"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-10 lg:px-16 bg-gradient-to-b from-[#080D12]/80 via-[#080D12]/94 to-[#080D12]/96"
    >
      <div className="max-w-[1540px] w-full mx-auto">
        {/* Header */}
        <div className="border-t border-[#F5F4EF]/15 pt-6 mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="font-mono-telemetry text-[11px] tracking-[0.28em] text-[#54D6E8] uppercase mb-3">
              COMPLETE METROPOLITAN DIRECTORY · COMMUNITIES 01 — 26
            </div>
            <h2 className="font-display text-3xl sm:text-5xl xl:text-6xl font-extrabold tracking-[-0.03em] text-[#F5F4EF]">
              ALL 26 PLANNED COMMUNITIES
            </h2>
            <p className="text-sm sm:text-base text-[#929DA6] mt-3 leading-relaxed">
              Every single numbered community in Greater Tema — from Community 1 on the Greenwich
              Meridian to Community 26 in Kpone. Select any community to launch its dedicated
              dossier with live interactive 3D satellite imagery, verified roads, landmarks,
              schools, administrative status, and field photography archive.
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#929DA6] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search community, school, road..."
              className="w-full pl-10 pr-4 py-3 bg-[#101C27]/85 border border-[#F5F4EF]/15 text-sm text-[#F5F4EF] placeholder:text-[#929DA6] focus:outline-none focus:border-[#54D6E8] transition-colors"
            />
          </div>
        </div>

        {/* Filter Bar: Geographical Sector & Administrative Municipality */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#F5F4EF]/10">
          <div className="flex flex-wrap gap-2">
            {SECTORS.map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setSectorFilter(sec)}
                className={`px-3.5 py-2 font-mono-telemetry text-[10px] tracking-[0.15em] uppercase border transition-colors cursor-pointer ${
                  sectorFilter === sec
                    ? 'bg-[#54D6E8] text-[#080D12] border-[#54D6E8] font-semibold'
                    : 'bg-[#101C27]/60 text-[#CBD5DC] border-[#F5F4EF]/12 hover:border-[#F5F4EF]/35'
                }`}
              >
                {sec}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {MUNICIPALITIES.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMuniFilter(m)}
                className={`px-3 py-1.5 font-mono-telemetry text-[9px] tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                  muniFilter === m
                    ? 'border-[#54D6E8] bg-[#54D6E8]/15 text-[#54D6E8]'
                    : 'border-[#F5F4EF]/10 text-[#929DA6] hover:text-[#F5F4EF]'
                }`}
              >
                {m === 'All'
                  ? 'All Assemblies'
                  : m.replace(' Assembly', '').replace(' Metropolitan', ' Metro')}
              </button>
            ))}
          </div>
        </div>

        {/* 26-Community Architectural Directory Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-[#F5F4EF]/10 border border-[#F5F4EF]/12">
          {filtered.map((c) => {
            const leadPhoto = c.photoIds[0] ? MEDIA_ARCHIVE[c.photoIds[0]] : null;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectCommunityId(c.id)}
                className="group text-left bg-[#0A1118] hover:bg-[#101C27] transition-colors p-5 sm:p-6 flex flex-col justify-between min-h-[250px] cursor-pointer relative overflow-hidden"
              >
                {/* Subtle preview thumbnail strip if authentic ground photography exists */}
                {leadPhoto && (
                  <div className="mb-4 -mx-5 sm:-mx-6 -mt-5 sm:-mt-6 h-32 overflow-hidden relative border-b border-[#F5F4EF]/10">
                    <img
                      src={leadPhoto.src}
                      alt={leadPhoto.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1118] via-transparent to-transparent" />
                    <span className="absolute bottom-2 right-2.5 px-2 py-0.5 bg-[#080D12]/80 font-mono-telemetry text-[9px] tracking-[0.16em] text-[#54D6E8]">
                      {c.photoIds.length} PHOTO{c.photoIds.length > 1 ? 'S' : ''} + 3D AERIAL
                    </span>
                  </div>
                )}

                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#F5F4EF]/20 group-hover:text-[#54D6E8] transition-colors leading-none">
                      {String(c.number).padStart(2, '0')}
                    </span>
                    <span
                      className={`px-2 py-0.5 border font-mono-telemetry text-[8.5px] tracking-[0.14em] uppercase ${getMunicipalityBadgeClass(
                        c.municipality,
                      )}`}
                    >
                      {c.municipality === 'Tema Metropolitan Assembly'
                        ? 'TMA'
                        : c.municipality === 'Tema West Municipal Assembly'
                          ? 'TEMA WEST'
                          : 'KPONE-KATAMANSO'}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#F5F4EF] group-hover:text-[#54D6E8] transition-colors">
                    {c.name}
                  </h3>

                  <p className="text-xs text-[#929DA6] mt-2 leading-relaxed line-clamp-3">
                    {c.geographicalDescription}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#F5F4EF]/8 flex items-center justify-between gap-2 font-mono-telemetry text-[9px] tracking-[0.15em]">
                  <span className="text-[#929DA6] truncate">{c.dms}</span>
                  <span className="text-[#54D6E8] shrink-0 group-hover:translate-x-0.5 transition-transform">
                    EXPLORE →
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="py-16 text-center border border-[#F5F4EF]/10 bg-[#0A1118] text-sm text-[#929DA6]">
            No communities matched “{query}”. Clear your search or filter to view all 26
            planned communities.
          </div>
        )}
      </div>

      {/* DEDICATED FULL-VIEWPORT COMMUNITY DOSSIER MODAL (Seamless C1 <-> C26 Navigation) */}
      {activeCommunity && (
        <div
          className="fixed inset-0 z-50 bg-[#080D12]/94 backdrop-blur-xl overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCommunity.name} Dossier`}
          data-lenis-prevent
        >
          {/* Sticky Dossier Top Bar with Seamless Prev/Next Community Stepping */}
          <div className="sticky top-0 z-20 bg-[#080D12]/92 backdrop-blur-lg border-b border-[#F5F4EF]/12 px-5 sm:px-10 py-4">
            <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => stepCommunity(-1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#F5F4EF]/18 text-[#F5F4EF] hover:border-[#54D6E8] hover:text-[#54D6E8] font-mono-telemetry text-[10px] tracking-[0.14em] cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>C{activeCommunity.number === 1 ? 26 : activeCommunity.number - 1}</span>
                </button>
                <span className="font-mono-telemetry text-[11px] tracking-[0.22em] text-[#54D6E8]">
                  COMMUNITY {String(activeCommunity.number).padStart(2, '0')} / 26
                </span>
                <button
                  type="button"
                  onClick={() => stepCommunity(1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#F5F4EF]/18 text-[#F5F4EF] hover:border-[#54D6E8] hover:text-[#54D6E8] font-mono-telemetry text-[10px] tracking-[0.14em] cursor-pointer"
                >
                  <span>C{activeCommunity.number === 26 ? 1 : activeCommunity.number + 1}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onSelectCommunityId(null);
                    onFlyMain3DMap(activeCommunity);
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#54D6E8] text-[#080D12] font-mono-telemetry text-[10px] font-semibold tracking-[0.16em] uppercase hover:bg-[#7ae2f0] cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">View on Main 3D Map</span>
                  <span className="sm:hidden">3D Map</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectCommunityId(null)}
                  className="p-2 border border-[#F5F4EF]/20 text-[#F5F4EF] hover:border-[#54D6E8] cursor-pointer"
                  aria-label="Close community dossier"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Community Dossier Content */}
          <div className="max-w-6xl mx-auto px-5 sm:px-10 py-8 sm:py-12 space-y-10">
            {/* Title & Administrative Status */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#F5F4EF]/12 pb-8">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <span
                    className={`px-2.5 py-1 border font-mono-telemetry text-[10px] tracking-[0.16em] uppercase ${getMunicipalityBadgeClass(
                      activeCommunity.municipality,
                    )}`}
                  >
                    {activeCommunity.municipality}
                  </span>
                  <span className="px-2.5 py-1 border border-[#F5F4EF]/15 font-mono-telemetry text-[10px] tracking-[0.16em] text-[#929DA6] uppercase">
                    {activeCommunity.sector}
                  </span>
                </div>

                <h2 className="font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] text-[#F5F4EF]">
                  {activeCommunity.name}
                </h2>
                <p className="text-sm sm:text-base text-[#54D6E8] mt-2">
                  {activeCommunity.geographicalPosition}
                </p>
              </div>

              <div className="font-mono-telemetry text-xs text-[#929DA6] lg:text-right space-y-1">
                <div className="flex items-center lg:justify-end gap-2 text-[#F5F4EF]">
                  <Compass className="w-4 h-4 text-[#54D6E8]" />
                  <span>{activeCommunity.dms}</span>
                </div>
                <p className="text-[11px] max-w-sm leading-relaxed">
                  {activeCommunity.municipalityNote}
                </p>
              </div>
            </div>

            {/* Live Interactive 3D Satellite Aerial View of THIS Community */}
            <div className="space-y-2">
              <CommunityMiniMap
                lat={activeCommunity.lat}
                lng={activeCommunity.lng}
                name={activeCommunity.name}
              />
              <p className="font-mono-telemetry text-[10px] tracking-[0.14em] text-[#929DA6]">
                INTERACTIVE HIGH-RESOLUTION SATELLITE & REAL OPENSTREETMAP 3D BUILDINGS — DRAG TO
                PAN, SCROLL TO ZOOM, OR TOGGLE 3D VECTOR MODE.
              </p>
            </div>

            {/* Geographical & Historical Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <h3 className="font-mono-telemetry text-[11px] tracking-[0.22em] text-[#54D6E8] uppercase mb-2">
                    GEOGRAPHICAL OVERVIEW
                  </h3>
                  <p className="text-base text-[#F5F4EF]/92 leading-relaxed">
                    {activeCommunity.geographicalDescription}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono-telemetry text-[11px] tracking-[0.22em] text-[#54D6E8] uppercase mb-2">
                    RESIDENTIAL & COMMERCIAL CHARACTER
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#CBD5DC] leading-relaxed">
                    {activeCommunity.residentialAndCommercial}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono-telemetry text-[11px] tracking-[0.22em] text-[#E5A94C] uppercase mb-2">
                    HISTORICAL BACKGROUND
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#CBD5DC] leading-relaxed">
                    {activeCommunity.historicalBackground}
                  </p>
                </div>
              </div>

              {/* Verified Facts Box */}
              <div className="lg:col-span-5 glass-editorial p-6 space-y-4">
                <div className="font-mono-telemetry text-[10px] tracking-[0.22em] text-[#54D6E8] uppercase">
                  VERIFIED HIGHLIGHTS & FACTS
                </div>
                <ul className="space-y-3 text-sm text-[#F5F4EF]/90 leading-relaxed">
                  {activeCommunity.interestingFacts.map((fact, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#54D6E8] mt-2 shrink-0" />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Detailed Civic Matrix: Roads, Landmarks, Schools, Markets, Recreation */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 border-t border-[#F5F4EF]/12 pt-8">
              <div className="glass-subtle p-5 space-y-2.5">
                <div className="flex items-center gap-2 font-mono-telemetry text-[10px] tracking-[0.2em] text-[#54D6E8] uppercase">
                  <Route className="w-3.5 h-3.5" />
                  <span>Roads & Junctions</span>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#CBD5DC] leading-relaxed">
                  {activeCommunity.roadsAndJunctions.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="glass-subtle p-5 space-y-2.5">
                <div className="flex items-center gap-2 font-mono-telemetry text-[10px] tracking-[0.2em] text-[#54D6E8] uppercase">
                  <Landmark className="w-3.5 h-3.5" />
                  <span>Notable Landmarks</span>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#CBD5DC] leading-relaxed">
                  {activeCommunity.landmarks.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="glass-subtle p-5 space-y-2.5">
                <div className="flex items-center gap-2 font-mono-telemetry text-[10px] tracking-[0.2em] text-[#7CC6FE] uppercase">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Schools & Institutions</span>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#CBD5DC] leading-relaxed">
                  {activeCommunity.schoolsAndInstitutions.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="glass-subtle p-5 space-y-2.5">
                <div className="flex items-center gap-2 font-mono-telemetry text-[10px] tracking-[0.2em] text-[#E5A94C] uppercase">
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Markets & Shopping</span>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#CBD5DC] leading-relaxed">
                  {activeCommunity.marketsAndShopping.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="glass-subtle p-5 space-y-2.5">
                <div className="flex items-center gap-2 font-mono-telemetry text-[10px] tracking-[0.2em] text-[#5AE6B5] uppercase">
                  <Trees className="w-3.5 h-3.5" />
                  <span>Recreational Spaces</span>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#CBD5DC] leading-relaxed">
                  {activeCommunity.recreationalSpaces.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="glass-subtle p-5 space-y-2.5">
                <div className="flex items-center gap-2 font-mono-telemetry text-[10px] tracking-[0.2em] text-[#929DA6] uppercase">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Administrative Note</span>
                </div>
                <p className="text-xs sm:text-sm text-[#CBD5DC] leading-relaxed">
                  {activeCommunity.municipalityNote}
                </p>
              </div>
            </div>

            {/* Community Photographic Archive & Honest Transparency Note */}
            <div className="border-t border-[#F5F4EF]/12 pt-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-mono-telemetry text-[11px] tracking-[0.22em] text-[#54D6E8] uppercase">
                  <Camera className="w-4 h-4" />
                  <span>VERIFIED PHOTOGRAPHIC ARCHIVE · {activeCommunity.name}</span>
                </div>
                <span className="font-mono-telemetry text-[10px] tracking-[0.14em] text-[#929DA6]">
                  {activeCommunity.photoIds.length} VERIFIED GROUND PHOTO
                  {activeCommunity.photoIds.length === 1 ? '' : 'S'} + LIVE 3D SATELLITE AERIAL
                </span>
              </div>

              {activeCommunity.photoIds.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {activeCommunity.photoIds.map((pid) => {
                    const photo = MEDIA_ARCHIVE[pid];
                    if (!photo) return null;
                    return (
                      <figure key={photo.id} className="group">
                        <div className="relative aspect-[16/10] overflow-hidden border border-[#F5F4EF]/15 bg-[#101C27]">
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <button
                            type="button"
                            onClick={() => onInspectPhoto(photo)}
                            aria-label={`Inspect ${photo.title}`}
                            className="absolute top-2.5 right-2.5 p-2 bg-[#080D12]/80 border border-[#F5F4EF]/20 text-[#F5F4EF] hover:text-[#54D6E8] cursor-pointer"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <figcaption className="mt-2 text-xs text-[#CBD5DC] leading-snug">
                          {photo.caption}
                          <span className="block font-mono-telemetry text-[9px] text-[#929DA6] mt-1">
                            {photo.credit} · {photo.license} · {photo.resolution}
                          </span>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              )}

              {/* Honest Photography Completeness Disclosure (Never fabricating evidence!) */}
              <div className="p-4 border-l-2 border-[#E5A94C] bg-[#E5A94C]/8 text-xs sm:text-sm text-[#CBD5DC] leading-relaxed">
                <strong className="font-mono-telemetry text-[10px] tracking-[0.18em] text-[#E5A94C] uppercase block mb-1">
                  FIELD PHOTOGRAPHY ARCHIVE STATUS
                </strong>
                {activeCommunity.photographyNote}
              </div>
            </div>

            {/* Bottom Community Strip for Instant Direct Switching (1 -> 26) */}
            <div className="border-t border-[#F5F4EF]/12 pt-6 pb-8">
              <div className="font-mono-telemetry text-[10px] tracking-[0.2em] text-[#929DA6] uppercase mb-3 flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#54D6E8]" />
                <span>JUMP DIRECTLY TO ANY COMMUNITY (01 — 26)</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {COMMUNITIES_26.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectCommunityId(item.id)}
                    className={`w-10 h-9 font-mono-telemetry text-xs border transition-colors cursor-pointer ${
                      item.id === activeCommunity.id
                        ? 'bg-[#54D6E8] text-[#080D12] border-[#54D6E8] font-bold'
                        : 'bg-[#101C27]/70 text-[#CBD5DC] border-[#F5F4EF]/12 hover:border-[#54D6E8]/60 hover:text-[#F5F4EF]'
                    }`}
                  >
                    {String(item.number).padStart(2, '0')}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
