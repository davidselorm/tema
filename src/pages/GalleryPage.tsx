import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  ALL_ARCHIVE_PHOTOS,
  MEDIA_ARCHIVE,
  type ArchivePhoto,
  type GalleryTheme,
} from '../data/mediaArchive';
import { COMMUNITIES_26 } from '../data/communities26';
import { useRouter } from '../lib/router';

interface GalleryPageProps {
  initialCommunity?: number;
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
  onOpenAssetDatabase: () => void;
}

const CATEGORIES: Array<{ label: string; value: 'ALL' | GalleryTheme }> = [
  { label: 'All Categories', value: 'ALL' },
  { label: 'Aerials', value: 'aerials' },
  { label: 'Maritime', value: 'maritime' },
  { label: 'Coastline', value: 'coast' },
  { label: 'Communities', value: 'communities' },
  { label: 'People', value: 'people' },
  { label: 'Heritage', value: 'heritage' },
  { label: 'Industry', value: 'industry' },
];

const MEDIUMS: Array<{ label: string; value: 'ALL' | ArchivePhoto['medium'] }> = [
  { label: 'All Mediums', value: 'ALL' },
  { label: 'Ground Photos', value: 'ground' },
  { label: 'Drone Photos', value: 'drone' },
  { label: 'Sub-Meter Aerials', value: 'aerial-plate' },
  { label: 'Orbital', value: 'orbital' },
  { label: 'Archival', value: 'archival' },
];

export function GalleryPage({
  initialCommunity,
  onInspectPhoto,
  onOpenAssetDatabase,
}: GalleryPageProps) {
  const { navigate } = useRouter();
  const [category, setCategory] = useState<'ALL' | GalleryTheme>('ALL');
  const [medium, setMedium] = useState<'ALL' | ArchivePhoto['medium']>('ALL');
  const [communityFilter, setCommunityFilter] = useState<'ALL' | 'WIDER' | number>(
    initialCommunity ?? 'ALL',
  );
  const [query, setQuery] = useState('');

  const filteredPhotos = useMemo(() => {
    const q = query.trim().toLowerCase();

    let list: ArchivePhoto[] = ALL_ARCHIVE_PHOTOS;
    if (typeof communityFilter === 'number') {
      const comm = COMMUNITIES_26.find((c) => c.number === communityFilter);
      list = comm
        ? comm.photoIds
            .map((id) => MEDIA_ARCHIVE[id])
            .filter((p): p is ArchivePhoto => Boolean(p))
        : [];
    } else if (communityFilter === 'WIDER') {
      list = ALL_ARCHIVE_PHOTOS.filter((p) => !p.communityNumber);
    }

    return list.filter((p) => {
      if (category !== 'ALL' && p.theme !== category) return false;
      if (medium !== 'ALL' && p.medium !== medium) return false;
      if (!q) return true;
      return [p.title, p.locationLabel, p.credit, p.sourcePlatform, p.license, p.caption]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [category, medium, communityFilter, query]);

  return (
    <div className="min-h-screen w-full bg-[#080B10] pb-28 pt-28 text-[#F4F1E9] sm:pt-36">
      <div className="mx-auto max-w-[1540px] px-6 sm:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#F4F1E9]/14 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.36em] text-[#C7A66A]">
              CURATED VISUAL ARCHIVE · {ALL_ARCHIVE_PHOTOS.length} AUTHENTIC TEMA PLATES
            </p>
            <h1 className="font-display mt-3 text-[clamp(2.5rem,6.5vw,5.6rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#F4F1E9]">
              Photographic{' '}
              <span className="font-editorial font-normal italic normal-case text-[#C7A66A]">
                Archive
              </span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#A5ADB5] sm:text-base">
              Browse verified Tema photography by community (C01–C26), theme, or medium. Every
              frame displays exact location telemetry, resolution, photographer credit, and legal
              licence provenance.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAssetDatabase}
            className="self-start border border-[#C7A66A] bg-[#C7A66A]/12 px-5 py-3 font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#C7A66A] transition-colors hover:bg-[#C7A66A] hover:text-[#080B10] lg:self-end"
          >
            Open 77-Plate Asset Database & Export JSON
          </button>
        </div>

        {/* Multi-Dimensional Filter Controls */}
        <div className="mt-8 space-y-5 border-b border-[#F4F1E9]/12 pb-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setCategory(c.value)}
                  className={`pb-1 font-display text-[10px] font-medium uppercase tracking-[0.2em] transition-colors ${
                    category === c.value
                      ? 'border-b border-[#C7A66A] text-[#F4F1E9]'
                      : 'text-[#A5ADB5] hover:text-[#F4F1E9]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#A5ADB5]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, photographer, location..."
                className="w-full border border-[#F4F1E9]/18 bg-[#102A3A]/35 py-2.5 pl-10 pr-4 text-xs text-[#F4F1E9] placeholder:text-[#A5ADB5] focus:border-[#C7A66A] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {MEDIUMS.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setMedium(m.value)}
                  className={`border px-3 py-1.5 font-mono-spatial text-[10px] uppercase tracking-[0.18em] transition-colors ${
                    medium === m.value
                      ? 'border-[#176080] bg-[#102A3A] text-[#F4F1E9]'
                      : 'border-[#F4F1E9]/14 text-[#A5ADB5] hover:text-[#F4F1E9]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <select
                value={String(communityFilter)}
                onChange={(e) => {
                  const v = e.target.value;
                  if (v === 'ALL' || v === 'WIDER') setCommunityFilter(v);
                  else setCommunityFilter(Number(v));
                }}
                aria-label="Filter gallery by community"
                className="border border-[#176080]/70 bg-[#102A3A] px-3 py-2 font-mono-spatial text-[10px] uppercase tracking-[0.18em] text-[#F4F1E9] focus:border-[#C7A66A] focus:outline-none"
              >
                <option value="ALL">All Communities & Wider Tema</option>
                <option value="WIDER">Wider Tema & Maritime Only</option>
                {COMMUNITIES_26.map((c) => (
                  <option key={c.id} value={c.number}>
                    {c.shortName} · {c.name} ({c.photoIds.length})
                  </option>
                ))}
              </select>
              <span className="font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#C7A66A]">
                {filteredPhotos.length} Plates
              </span>
            </div>
          </div>
        </div>

        {/* High-Craft Gallery Grid */}
        {filteredPhotos.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-editorial text-2xl text-[#A5ADB5]">
              No verified photographs match the current filter combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('ALL');
                setMedium('ALL');
                setCommunityFilter('ALL');
                setQuery('');
              }}
              className="mt-6 border border-[#C7A66A] px-5 py-2.5 font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#C7A66A] hover:bg-[#C7A66A] hover:text-[#080B10]"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-12 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPhotos.map((photo) => (
              <figure key={photo.id} className="group flex flex-col justify-between">
                <div>
                  <button
                    type="button"
                    onClick={() => onInspectPhoto(photo, filteredPhotos)}
                    className={`relative block w-full overflow-hidden bg-[#102A3A]/50 text-left ${
                      photo.orientation === 'portrait'
                        ? 'aspect-[4/5]'
                        : photo.orientation === 'wide'
                          ? 'aspect-[16/9]'
                          : 'aspect-[4/3]'
                    }`}
                    data-cursor="VIEW"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className={`${
                        photo.medium === 'aerial-plate' ? 'cinema-plate-aerial' : 'cinema-plate'
                      } h-full w-full object-cover group-hover:scale-[1.05]`}
                    />
                  </button>

                  <div className="mt-4 flex items-center justify-between gap-2 font-mono-spatial text-[9px] uppercase tracking-[0.2em]">
                    <span className="text-[#C7A66A]">{photo.locationLabel}</span>
                    <span className="text-[#A5ADB5]">{photo.resolution.split('(')[0].trim()}</span>
                  </div>

                  <h2 className="font-editorial mt-1.5 text-xl text-[#F4F1E9] transition-colors group-hover:text-[#C7A66A]">
                    {photo.title}
                  </h2>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#A5ADB5]">
                    {photo.caption}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#F4F1E9]/10 pt-3 font-mono-spatial text-[9px] uppercase tracking-[0.18em] text-[#A5ADB5]">
                  <span className="truncate pr-3">
                    {photo.credit} · {photo.license}
                  </span>
                  {photo.communityNumber ? (
                    <button
                      type="button"
                      onClick={() => navigate(`/communities/community-${photo.communityNumber}`)}
                      className="shrink-0 text-[#C7A66A] hover:underline"
                    >
                      C{String(photo.communityNumber).padStart(2, '0')} Page →
                    </button>
                  ) : (
                    <span className="shrink-0 text-[#176080]">{photo.medium}</span>
                  )}
                </div>
              </figure>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
