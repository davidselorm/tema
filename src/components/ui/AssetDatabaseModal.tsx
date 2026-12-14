import { useEffect, useMemo, useState } from 'react';
import { Download, ExternalLink, Search, X } from 'lucide-react';
import {
  ALL_ARCHIVE_PHOTOS,
  type ArchivePhoto,
} from '../../data/mediaArchive';
import {
  COMMERCIAL_AND_PRESS_LEADS,
  COMMUNITY_COMMISSION_BRIEFS,
  NINE_SOURCE_RESEARCH_AUDIT,
  VERIFIED_GHANAIAN_STUDIOS,
} from '../../data/commissioningPlan';

interface AssetDatabaseModalProps {
  open: boolean;
  onClose: () => void;
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
}

export function AssetDatabaseModal({
  open,
  onClose,
  onInspectPhoto,
}: AssetDatabaseModalProps) {
  const [tab, setTab] = useState<'database' | 'sources' | 'commissioning'>('database');
  const [query, setQuery] = useState('');
  const [mediumFilter, setMediumFilter] = useState<'ALL' | ArchivePhoto['medium']>('ALL');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const filteredAssets = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ARCHIVE_PHOTOS.filter((p) => {
      if (mediumFilter !== 'ALL' && p.medium !== mediumFilter) return false;
      if (!q) return true;
      const hay = [
        p.title,
        p.locationLabel,
        p.credit,
        p.sourcePlatform,
        p.license,
        p.src,
        p.communityNumber ? `community ${p.communityNumber} c${p.communityNumber}` : 'wider tema',
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, mediumFilter]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[85] overflow-y-auto bg-[#07080A]/98 text-[#F3EFE6] backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label="Tema Visual Asset Database and Photography Commissioning Registry"
      data-lenis-prevent
    >
      {/* Sticky Header */}
      <div className="sticky top-0 z-20 border-b border-[#F3EFE6]/12 bg-[#07080A]/95 px-5 py-5 backdrop-blur-md sm:px-10">
        <div className="mx-auto flex max-w-[1520px] flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#C8A26A]">
              VERIFIED VISUAL ASSET DATABASE · {ALL_ARCHIVE_PHOTOS.length} PLATES · 9 SOURCES AUDITED
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-light text-[#F3EFE6] sm:text-3xl">
              Photography Archive, Licences & Local Commissioning Registry
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/data/tema-image-asset-database.json"
              download="tema-image-asset-database.json"
              className="inline-flex items-center gap-2 border border-[#C8A26A]/60 px-3.5 py-2 font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#C8A26A] transition-colors hover:bg-[#C8A26A] hover:text-[#07080A]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export JSON</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 bg-[#F3EFE6] px-3.5 py-2 font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#07080A] transition-colors hover:bg-[#C8A26A]"
            >
              <span>Close</span>
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Tab Strip */}
        <div className="mx-auto mt-5 flex max-w-[1520px] flex-wrap gap-6">
          {[
            { id: 'database', label: `01 · Verified Asset Database (${ALL_ARCHIVE_PHOTOS.length})` },
            { id: 'sources', label: '02 · 9-Source Research Audit' },
            { id: 'commissioning', label: '03 · 26-Community Gaps & Local Commissioning' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`pb-2 font-mono-spatial text-[10px] uppercase tracking-[0.24em] transition-colors ${
                tab === t.id
                  ? 'border-b border-[#C8A26A] text-[#F3EFE6]'
                  : 'text-[#8F8C84] hover:text-[#F3EFE6]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-[1520px] px-5 py-8 sm:px-10 sm:py-12">
        {tab === 'database' && (
          <div>
            {/* Search & Medium Filters */}
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="relative w-full md:w-80">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8F8C84]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter by title, community (e.g. C17), creator, licence..."
                  className="w-full border border-[#F3EFE6]/18 bg-transparent py-2.5 pl-10 pr-4 text-xs text-[#F3EFE6] placeholder:text-[#8F8C84] focus:border-[#C8A26A] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 font-mono-spatial text-[10px] uppercase tracking-[0.2em]">
                {(['ALL', 'drone', 'ground', 'aerial-plate', 'orbital', 'archival'] as const).map(
                  (m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMediumFilter(m)}
                      className={`border px-3 py-1.5 transition-colors ${
                        mediumFilter === m
                          ? 'border-[#C8A26A] bg-[#C8A26A]/15 text-[#C8A26A]'
                          : 'border-[#F3EFE6]/15 text-[#8F8C84] hover:text-[#F3EFE6]'
                      }`}
                    >
                      {m === 'ALL' ? `All (${ALL_ARCHIVE_PHOTOS.length})` : m}
                    </button>
                  ),
                )}
              </div>
            </div>

            {/* Structured Asset Table */}
            <div className="overflow-x-auto border border-[#F3EFE6]/12">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="border-b border-[#F3EFE6]/15 bg-[#101114] font-mono-spatial text-[9px] uppercase tracking-[0.22em] text-[#C8A26A]">
                  <tr>
                    <th className="p-3">Plate</th>
                    <th className="p-3">Title & Asset Path</th>
                    <th className="p-3">Location / Comm.</th>
                    <th className="p-3">Creator & Source</th>
                    <th className="p-3">Resolution</th>
                    <th className="p-3">Licence & Attribution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3EFE6]/10">
                  {filteredAssets.map((p) => (
                    <tr key={p.id} className="align-top transition-colors hover:bg-[#F3EFE6]/[0.025]">
                      <td className="w-28 p-3">
                        <button
                          type="button"
                          onClick={() => onInspectPhoto(p, filteredAssets)}
                          className="group block aspect-[16/10] w-24 overflow-hidden bg-[#101114]"
                          aria-label={`Inspect ${p.title}`}
                        >
                          <img
                            src={p.src}
                            alt={p.alt}
                            loading="lazy"
                            className="h-full w-full object-cover group-hover:scale-105"
                          />
                        </button>
                      </td>
                      <td className="p-3">
                        <p className="font-editorial text-base text-[#F3EFE6]">{p.title}</p>
                        <p className="mt-1 font-mono-spatial text-[10px] text-[#8F8C84]">{p.src}</p>
                        <span className="mt-1.5 inline-block border border-[#C8A26A]/35 px-1.5 py-0.5 font-mono-spatial text-[9px] uppercase tracking-[0.16em] text-[#C8A26A]">
                          QA Tier {p.qaTier} · {p.medium}
                        </span>
                      </td>
                      <td className="p-3">
                        <p className="text-[#F3EFE6]/85">{p.locationLabel}</p>
                        <p className="mt-1 font-mono-spatial text-[10px] text-[#C8A26A]">
                          {p.communityNumber
                            ? `Community ${String(p.communityNumber).padStart(2, '0')}`
                            : 'Wider Tema / Maritime'}
                        </p>
                      </td>
                      <td className="p-3">
                        <p className="text-[#F3EFE6]/85">{p.credit}</p>
                        <a
                          href={p.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1 inline-flex items-center gap-1 font-mono-spatial text-[10px] text-[#C8A26A] hover:underline"
                        >
                          <span>{p.sourcePlatform}</span>
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      </td>
                      <td className="p-3 font-mono-spatial text-[10px] text-[#8F8C84]">
                        {p.width} × {p.height}
                      </td>
                      <td className="max-w-xs p-3">
                        <p className="font-mono-spatial text-[10px] uppercase tracking-[0.14em] text-[#F3EFE6]/90">
                          {p.license}
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#8F8C84]">
                          {p.attributionRequirement}
                        </p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'sources' && (
          <div className="space-y-12">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {NINE_SOURCE_RESEARCH_AUDIT.map((s) => (
                <div
                  key={s.source}
                  className="flex flex-col justify-between border border-[#F3EFE6]/12 bg-[#101114]/60 p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono-spatial text-[9px] uppercase tracking-[0.24em]">
                      <span className="text-[#C8A26A]">{s.category}</span>
                      <span className="text-[#8F8C84]">Adopted: {s.verifiedUsableAdopted}</span>
                    </div>
                    <h3 className="font-editorial mt-2 text-2xl font-light text-[#F3EFE6]">
                      {s.source}
                    </h3>
                    <p className="mt-3 font-mono-spatial text-[10px] text-[#F3EFE6]/80">
                      {s.candidatesEvaluated}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#8F8C84]">
                      {s.licensingNotes}
                    </p>
                  </div>
                  <a
                    href={s.referenceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 font-mono-spatial text-[10px] uppercase tracking-[0.2em] text-[#C8A26A] hover:underline"
                  >
                    <span>Source Portal</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              ))}
            </div>

            <div className="border-t border-[#F3EFE6]/12 pt-10">
              <p className="font-mono-spatial text-[10px] uppercase tracking-[0.3em] text-[#C8A26A]">
                COMMERCIAL & OFFICIAL INSTITUTIONAL LICENSING LEADS (NEVER SCRAPED WITHOUT PERMISSION)
              </p>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {COMMERCIAL_AND_PRESS_LEADS.map((lead) => (
                  <div key={lead.collection} className="border border-[#F3EFE6]/12 p-5">
                    <p className="font-mono-spatial text-[9px] uppercase tracking-[0.22em] text-[#C8A26A]">
                      {lead.licenseType}
                    </p>
                    <h4 className="font-editorial mt-1.5 text-xl text-[#F3EFE6]">
                      {lead.collection}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#8F8C84]">
                      {lead.subjectsCovered}
                    </p>
                    <div className="mt-3 flex items-center justify-between font-mono-spatial text-[10px]">
                      <span className="text-[#F3EFE6]/70">Rights: {lead.rightsHolder}</span>
                      <a
                        href={lead.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[#C8A26A] hover:underline"
                      >
                        Visit <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'commissioning' && (
          <div className="space-y-12">
            {/* Recommended Ghanaian Studios */}
            <div>
              <p className="font-mono-spatial text-[10px] uppercase tracking-[0.3em] text-[#C8A26A]">
                RECOMMENDED GHANAIAN PHOTOGRAPHY STUDIOS & LICENSED 4K DRONE OPERATORS
              </p>
              <p className="mt-2 max-w-3xl text-sm text-[#8F8C84]">
                Because open-licensed street and architectural photography inside individual Tema
                residential communities remains scarce online, commissioning Ghanaian architectural
                photographers and CAA-licensed drone pilots is the authentic, legally sound path to
                complete ground-level coverage across all 26 communities.
              </p>
              <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {VERIFIED_GHANAIAN_STUDIOS.map((st) => (
                  <div key={st.name} className="border border-[#F3EFE6]/12 bg-[#101114]/60 p-5">
                    <h4 className="font-editorial text-xl text-[#F3EFE6]">{st.name}</h4>
                    <p className="mt-1 font-mono-spatial text-[9px] uppercase tracking-[0.2em] text-[#C8A26A]">
                      {st.specialty}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#8F8C84]">
                      {st.temaRelevance}
                    </p>
                    <a
                      href={st.website}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 font-mono-spatial text-[10px] uppercase tracking-[0.2em] text-[#C8A26A] hover:underline"
                    >
                      <span>Portfolio</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* 26-Community Gap Audit Table */}
            <div className="border-t border-[#F3EFE6]/12 pt-10">
              <p className="font-mono-spatial text-[10px] uppercase tracking-[0.3em] text-[#C8A26A]">
                COMMUNITY-BY-COMMUNITY PHOTOGRAPHY COVERAGE & FIELD SHOOT BRIEF (01 — 26)
              </p>
              <div className="mt-6 overflow-x-auto border border-[#F3EFE6]/12">
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="border-b border-[#F3EFE6]/15 bg-[#101114] font-mono-spatial text-[9px] uppercase tracking-[0.22em] text-[#C8A26A]">
                    <tr>
                      <th className="p-3">#</th>
                      <th className="p-3">Community</th>
                      <th className="p-3">Verified Aerials</th>
                      <th className="p-3">Verified Ground</th>
                      <th className="p-3">Priority</th>
                      <th className="p-3">Recommended Local Commission Shot List</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3EFE6]/10">
                    {COMMUNITY_COMMISSION_BRIEFS.map((b) => (
                      <tr key={b.communityNumber} className="hover:bg-[#F3EFE6]/[0.02]">
                        <td className="p-3 font-mono-spatial text-[#C8A26A]">
                          {String(b.communityNumber).padStart(2, '0')}
                        </td>
                        <td className="p-3 font-editorial text-base text-[#F3EFE6]">
                          {b.communityName}
                        </td>
                        <td className="p-3 font-mono-spatial text-[#F3EFE6]/80">
                          {b.aerialPlatesVerified}
                        </td>
                        <td className="p-3 font-mono-spatial text-[#F3EFE6]/80">
                          {b.groundPhotosVerified}
                        </td>
                        <td className="p-3">
                          <span
                            className={`inline-block border px-2 py-0.5 font-mono-spatial text-[9px] uppercase tracking-[0.18em] ${
                              b.commissionPriority === 'High'
                                ? 'border-[#C8A26A]/60 text-[#C8A26A]'
                                : b.commissionPriority === 'Medium'
                                  ? 'border-[#F3EFE6]/30 text-[#F3EFE6]/80'
                                  : 'border-[#8F8C84]/30 text-[#8F8C84]'
                            }`}
                          >
                            {b.commissionPriority}
                          </span>
                        </td>
                        <td className="p-3 text-[#8F8C84]">{b.recommendedShots}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
