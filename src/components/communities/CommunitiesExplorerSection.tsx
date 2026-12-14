import { useEffect, useMemo, useState } from 'react';
import {
  COMMUNITIES_26,
  type CommunityRecord,
  type CommunitySector,
} from '../../data/communities26';
import { MEDIA_ARCHIVE, type ArchivePhoto } from '../../data/mediaArchive';
import { CommunityMiniMap } from './CommunityMiniMap';

interface CommunitiesExplorerSectionProps {
  selectedCommunityId: string | null;
  onSelectCommunityId: (id: string | null) => void;
  onInspectPhoto: (photo: ArchivePhoto) => void;
  onFlyMain3DMap: (community: CommunityRecord) => void;
}

const SECTORS: { id: 'All' | CommunitySector; label: string }[] = [
  { id: 'All', label: 'All 26' },
  { id: 'Core Metropolis (1–12)', label: 'Core 01–12' },
  { id: 'Tema West Corridor (13–20)', label: 'Tema West 13–20' },
  { id: 'Northern & Eastern Expansion (21–26)', label: 'North & East 21–26' },
];

export function CommunitiesExplorerSection({
  selectedCommunityId,
  onSelectCommunityId,
  onInspectPhoto,
  onFlyMain3DMap,
}: CommunitiesExplorerSectionProps) {
  const [sectorFilter, setSectorFilter] = useState<'All' | CommunitySector>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMMUNITIES_26.filter((c) => {
      if (sectorFilter !== 'All' && c.sector !== sectorFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        String(c.number) === q ||
        c.municipality.toLowerCase().includes(q) ||
        c.landmarks.some((l) => l.toLowerCase().includes(q)) ||
        c.schoolsAndInstitutions.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [sectorFilter, query]);

  const activeCommunity = useMemo(
    () => COMMUNITIES_26.find((c) => c.id === selectedCommunityId) ?? null,
    [selectedCommunityId],
  );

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
      className="relative w-full bg-[#0A0A0B] py-28 sm:py-40 hairline-t"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        {/* Quiet Editorial Index Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C8A26A] mb-4">
              Architectural Index · 01 — 26
            </p>
            <h2 className="font-editorial font-light text-[clamp(2.8rem,6.5vw,5.6rem)] leading-[0.95] tracking-[-0.02em] text-[#F4F0E8]">
              The Twenty-Six <span className="italic text-[#C8A26A]">Communities</span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <p className="text-sm sm:text-base text-[#8E8B84] leading-[1.8]">
              Every numbered community conceived under the Tema Development Corporation master
              plan — clearly distinguished across Tema Metropolitan Assembly, Tema West
              Municipal Assembly (established 2018), and Kpone-Katamanso. Select any row to open
              its full monograph.
            </p>
          </div>
        </div>

        {/* Minimal Underline Filter Bar & Clean Inline Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 hairline-b mb-2">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {SECTORS.map((sec) => {
              const active = sectorFilter === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setSectorFilter(sec.id)}
                  className={`pb-2 text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer border-b ${
                    active
                      ? 'text-[#F4F0E8] border-[#C8A26A]'
                      : 'text-[#8E8B84] border-transparent hover:text-[#F4F0E8]'
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
          </div>

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by community, school, or road..."
            aria-label="Filter the 26 communities"
            className="w-full md:w-72 pb-2 bg-transparent border-b border-[#F4F0E8]/20 text-sm text-[#F4F0E8] placeholder:text-[#5E5C57] focus:outline-none focus:border-[#C8A26A] transition-colors"
          />
        </div>

        {/* Locomotive-Style Architectural Editorial Row List (Zero Boxy Card Walls) */}
        <div className="divide-y divide-[#F4F0E8]/10">
          {filtered.map((c) => {
            const leadPhoto = c.photoIds[0] ? MEDIA_ARCHIVE[c.photoIds[0]] : null;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectCommunityId(c.id)}
                className="group w-full py-6 sm:py-7 grid grid-cols-12 gap-4 sm:gap-6 items-center text-left transition-colors hover:bg-[#111113]/65 px-2 sm:px-4 -mx-2 sm:-mx-4 cursor-pointer"
              >
                {/* Numeral */}
                <div className="col-span-2 sm:col-span-1 font-editorial text-2xl sm:text-3xl font-light text-[#5E5C57] group-hover:text-[#C8A26A] transition-colors">
                  {String(c.number).padStart(2, '0')}
                </div>

                {/* Community Name */}
                <div className="col-span-10 sm:col-span-4 lg:col-span-3">
                  <div className="font-editorial text-2xl sm:text-3xl font-light text-[#F4F0E8] group-hover:text-[#C8A26A] transition-colors">
                    {c.name}
                  </div>
                  <div className="text-[11px] text-[#5E5C57] mt-0.5 sm:hidden">
                    {c.municipality}
                  </div>
                </div>

                {/* Municipality */}
                <div className="hidden sm:block sm:col-span-3 lg:col-span-3 text-xs text-[#8E8B84]">
                  {c.municipality.replace(' Assembly', '')}
                </div>

                {/* Brief Geographic Note */}
                <div className="hidden lg:block lg:col-span-3 text-xs text-[#5E5C57] truncate pr-4">
                  {c.geographicalPosition}
                </div>

                {/* Subtle Preview Thumb + Action */}
                <div className="hidden sm:flex sm:col-span-4 lg:col-span-2 items-center justify-end gap-4">
                  {leadPhoto && (
                    <div className="w-16 h-10 overflow-hidden bg-[#141416] opacity-75 group-hover:opacity-100 transition-opacity shrink-0">
                      <img
                        src={leadPhoto.src}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#8E8B84] group-hover:text-[#F4F0E8] transition-colors shrink-0">
                    Explore →
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <p className="py-16 text-center text-sm text-[#8E8B84]">
            No communities matched “{query}”.
          </p>
        )}
      </div>

      {/* DEDICATED FULL-SCREEN QUIET-LUXURY COMMUNITY MONOGRAPH (Seamless 01 <-> 26 Stepping) */}
      {activeCommunity && (
        <div
          className="fixed inset-0 z-50 bg-[#0A0A0B]/98 backdrop-blur-xl overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCommunity.name} Monograph`}
          data-lenis-prevent
        >
          {/* Minimal Sticky Top Bar */}
          <div className="sticky top-0 z-20 bg-[#0A0A0B]/92 backdrop-blur-md hairline-b px-6 sm:px-12 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => stepCommunity(-1)}
                className="text-[11px] uppercase tracking-[0.2em] text-[#8E8B84] hover:text-[#F4F0E8] cursor-pointer"
              >
                ← Prev
              </button>
              <span className="text-[11px] tracking-[0.24em] text-[#C8A26A]">
                {String(activeCommunity.number).padStart(2, '0')} / 26
              </span>
              <button
                type="button"
                onClick={() => stepCommunity(1)}
                className="text-[11px] uppercase tracking-[0.2em] text-[#8E8B84] hover:text-[#F4F0E8] cursor-pointer"
              >
                Next →
              </button>
            </div>

            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => {
                  onSelectCommunityId(null);
                  onFlyMain3DMap(activeCommunity);
                }}
                className="hidden sm:inline text-[11px] uppercase tracking-[0.2em] text-[#C8A26A] hover:text-[#F4F0E8] cursor-pointer"
              >
                Locate on 3D Map
              </button>
              <button
                type="button"
                onClick={() => onSelectCommunityId(null)}
                className="text-[11px] uppercase tracking-[0.2em] text-[#F4F0E8]/80 hover:text-[#C8A26A] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>

          <div className="max-w-5xl mx-auto px-6 sm:px-12 py-12 sm:py-16 space-y-14">
            {/* Monograph Header */}
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C8A26A]">
                {activeCommunity.municipality} · {activeCommunity.dms}
              </p>
              <h2 className="font-editorial font-light text-5xl sm:text-7xl text-[#F4F0E8] leading-[0.95]">
                {activeCommunity.name}
              </h2>
              <p className="font-editorial italic text-xl sm:text-2xl text-[#8E8B84] font-light">
                {activeCommunity.geographicalPosition}
              </p>
            </div>

            {/* Live High-Res Interactive 3D Satellite Aerial View of This Community */}
            <div className="space-y-3">
              <CommunityMiniMap
                lat={activeCommunity.lat}
                lng={activeCommunity.lng}
                name={activeCommunity.name}
              />
              <p className="text-xs text-[#5E5C57]">
                Live high-resolution aerial satellite view & real OpenStreetMap 3D buildings of{' '}
                {activeCommunity.name}. Drag to explore or rotate.
              </p>
            </div>

            {/* Editorial Two-Column Narrative */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pt-4 hairline-t">
              <div className="md:col-span-7 space-y-6 text-sm sm:text-[15px] text-[#F4F0E8]/82 leading-[1.9]">
                <p>{activeCommunity.geographicalDescription}</p>
                <p className="text-[#8E8B84]">{activeCommunity.residentialAndCommercial}</p>
                <p className="text-[#8E8B84]">{activeCommunity.historicalBackground}</p>
              </div>

              <div className="md:col-span-5 space-y-6">
                <div className="pb-5 hairline-b">
                  <div className="text-[10px] uppercase tracking-[0.24em] text-[#C8A26A] mb-2">
                    Administrative Status
                  </div>
                  <p className="text-xs sm:text-sm text-[#8E8B84] leading-relaxed">
                    {activeCommunity.municipalityNote}
                  </p>
                </div>

                <div>
                  <div className="text-[10px] uppercase tracking-[0.24em] text-[#C8A26A] mb-3">
                    Verified Notes
                  </div>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-[#F4F0E8]/85 leading-relaxed">
                    {activeCommunity.interestingFacts.map((fact, idx) => (
                      <li key={idx}>— {fact}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Clean Civic Ledger (No Cluttered Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 pt-10 hairline-t">
              {[
                { label: 'Roads & Junctions', items: activeCommunity.roadsAndJunctions },
                { label: 'Notable Landmarks', items: activeCommunity.landmarks },
                { label: 'Schools & Institutions', items: activeCommunity.schoolsAndInstitutions },
                { label: 'Markets & Shopping', items: activeCommunity.marketsAndShopping },
                { label: 'Recreational Spaces', items: activeCommunity.recreationalSpaces },
              ].map((group) => (
                <div key={group.label}>
                  <h3 className="text-[10px] uppercase tracking-[0.24em] text-[#C8A26A] mb-3">
                    {group.label}
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#8E8B84] leading-relaxed">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Untouched Community Photographic Archive */}
            <div className="pt-10 hairline-t space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-editorial text-3xl font-light text-[#F4F0E8]">
                  Photographic Archive
                </h3>
                <span className="text-[11px] text-[#5E5C57]">
                  {activeCommunity.photoIds.length} verified ground photograph
                  {activeCommunity.photoIds.length === 1 ? '' : 's'}
                </span>
              </div>

              {activeCommunity.photoIds.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {activeCommunity.photoIds.map((pid) => {
                    const photo = MEDIA_ARCHIVE[pid];
                    if (!photo) return null;
                    return (
                      <figure key={photo.id} className="group">
                        <button
                          type="button"
                          onClick={() => onInspectPhoto(photo)}
                          className="block w-full aspect-[16/10] overflow-hidden bg-[#141416] cursor-zoom-in"
                        >
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </button>
                        <figcaption className="mt-2.5 text-xs text-[#8E8B84] leading-relaxed">
                          {photo.caption}{' '}
                          <span className="text-[#5E5C57]">
                            ({photo.credit} · {photo.license})
                          </span>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              )}

              <p className="text-xs text-[#8E8B84] italic leading-relaxed">
                {activeCommunity.photographyNote}
              </p>
            </div>

            {/* Quiet Bottom Index Strip to Jump Between All 26 Communities */}
            <div className="pt-8 pb-6 hairline-t">
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {COMMUNITIES_26.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectCommunityId(item.id)}
                    className={`font-editorial text-lg transition-colors cursor-pointer ${
                      item.id === activeCommunity.id
                        ? 'text-[#C8A26A] italic underline underline-offset-4'
                        : 'text-[#5E5C57] hover:text-[#F4F0E8]'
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
