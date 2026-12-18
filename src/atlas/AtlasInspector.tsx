import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Navigation, X } from 'lucide-react';
import { getMediaById } from '@/data/media/media.registry';
import { formatVerificationBadge } from '@/utils/verification';
import {
  LANDMARK_MEDIA_MAP,
  POI_CATEGORY_MAP,
  formatMeridianOffset,
  type AtlasSelection,
} from './atlasConfig';

interface AtlasInspectorProps {
  isLight: boolean;
  selection: AtlasSelection;
  onClose: () => void;
  onSelectCommunity: (communityNumber: number) => void;
  onRecenterSelection: () => void;
}

export function AtlasInspector({
  isLight,
  selection,
  onClose,
  onSelectCommunity,
  onRecenterSelection,
}: AtlasInspectorProps) {
  const [copied, setCopied] = useState(false);

  if (!selection) return null;

  const coords = selection.item.coordinates;
  const mediaAsset =
    selection.kind === 'landmark'
      ? getMediaById(LANDMARK_MEDIA_MAP[selection.item.id] ?? '')
      : selection.kind === 'community' && selection.item.mediaAssetIds[0]
        ? getMediaById(selection.item.mediaAssetIds[0])
        : undefined;

  const poiMeta = selection.kind === 'poi' ? POI_CATEGORY_MAP[selection.item.category] : null;

  const coordString = coords
    ? `${coords.latitude.toFixed(5)}°N, ${Math.abs(coords.longitude).toFixed(5)}°${coords.longitude < 0 ? 'W' : 'E'}`
    : null;

  const copyCoords = async () => {
    if (!coords) return;
    try {
      await navigator.clipboard.writeText(`${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const panelSurface = isLight
    ? 'border-[#141210]/14 bg-[#F4EFE6]/92 text-[#141210]'
    : 'border-[#F4EFE6]/14 bg-[#0D0C0A]/90 text-[#F4EFE6]';
  const subtleText = isLight ? 'text-[#6E675C]' : 'text-[#F4EFE6]/60';
  const divider = isLight ? 'border-[#141210]/10' : 'border-[#F4EFE6]/10';
  const accentText = isLight ? 'text-[#C85A32]' : 'text-[#D4A359]';
  const cardBg = isLight ? 'bg-[#E7DFD1]/60' : 'bg-[#161411]';

  return (
    <aside
      aria-label="Location Inspector"
      className={`atlas-scroll absolute bottom-14 left-3 right-3 z-30 max-h-[62svh] overflow-y-auto rounded-2xl border shadow-2xl backdrop-blur-xl sm:bottom-auto sm:left-auto sm:right-4 sm:top-16 sm:max-h-[calc(100svh-140px)] sm:w-[364px] ${panelSurface}`}
    >
      {/* Hero Photography Plate if available */}
      {mediaAsset && (
        <div className="relative overflow-hidden border-b border-current/10">
          <img
            src={mediaAsset.path}
            alt={mediaAsset.alt}
            className="aspect-[16/10] w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0C0A]/80 via-transparent to-[#0D0C0A]/30" />
          <span className="absolute bottom-2.5 left-3 font-mono-ed text-[9px] uppercase tracking-[0.14em] text-[#F4EFE6]/85">
            {mediaAsset.photographer} · {mediaAsset.dimensions.width}×{mediaAsset.dimensions.height}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspector"
            className="absolute right-3 top-3 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/25 bg-[#0D0C0A]/70 text-[#F4EFE6] backdrop-blur-md transition-colors hover:border-[#D4A359] hover:text-[#D4A359]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <div className="p-5">
        {/* Title Row */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className={`flex items-center gap-1.5 font-mono-ed text-[9px] uppercase tracking-[0.2em] ${accentText}`}>
              {poiMeta && (
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: poiMeta.color }}
                />
              )}
              {selection.kind === 'community'
                ? `District ${String(selection.item.number).padStart(2, '0')} of 26`
                : selection.kind === 'town'
                  ? `Greater Tema Town · ${selection.item.municipality}`
                  : selection.kind === 'poi'
                    ? `${poiMeta?.label} · ${selection.item.area}`
                    : 'Flagship Landmark'}
            </p>
            <h2 className="font-serif-ed mt-1 text-3xl leading-[1.02]">
              {selection.item.name}
            </h2>
          </div>

          {!mediaAsset && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close inspector"
              className={`flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors ${divider}`}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Status & Meridian Offset Badges */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-ed text-[9px] uppercase tracking-[0.16em] ${divider}`}
          >
            <MapPin className={`h-2.5 w-2.5 ${accentText}`} />
            {formatVerificationBadge(coords?.verificationStatus ?? 'pending_verification')}
          </span>
          {coords && (
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono-ed text-[9px] uppercase tracking-[0.14em] ${cardBg} ${subtleText}`}
            >
              {formatMeridianOffset(coords.latitude, coords.longitude)}
            </span>
          )}
        </div>

        {/* Description */}
        <p className={`mt-4 text-xs leading-relaxed ${subtleText}`}>
          {selection.kind === 'landmark'
            ? selection.item.municipalityDistinctionNote
            : selection.kind === 'town'
              ? selection.item.summary
              : selection.kind === 'poi'
                ? `Verified ${poiMeta?.label.toLowerCase()} location in ${selection.item.area}, Greater Tema.`
                : selection.item.geographicalSummary?.value ??
                  coords?.accuracyNote ??
                  `OpenStreetMap location reference for ${selection.item.name}.`}
        </p>

        {/* Coordinates Box */}
        {coords && coordString && (
          <div className={`mt-4 rounded-xl border p-3.5 ${divider} ${cardBg}`}>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-ed text-xs tracking-[0.04em]">{coordString}</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={onRecenterSelection}
                  title="Fly to location"
                  aria-label="Fly to location"
                  className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border transition-colors ${divider}`}
                >
                  <Navigation className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() => void copyCoords()}
                  title="Copy decimal coordinates"
                  aria-label="Copy decimal coordinates"
                  className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border transition-colors ${divider}`}
                >
                  {copied ? (
                    <Check className={`h-3 w-3 ${accentText}`} />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </button>
              </div>
            </div>
            {coords.accuracyNote && (
              <p className={`mt-1.5 text-[11px] leading-snug ${subtleText}`}>
                {coords.accuracyNote}
              </p>
            )}
          </div>
        )}

        {/* Community-specific: Closest Neighbour Hops */}
        {selection.kind === 'community' &&
          selection.item.neighbouringCommunityNumbers.length > 0 && (
            <div className={`mt-4 border-t pt-4 ${divider}`}>
              <p className={`font-mono-ed text-[9px] uppercase tracking-[0.18em] ${subtleText}`}>
                Closest Districts (click to fly)
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {selection.item.neighbouringCommunityNumbers.map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => onSelectCommunity(num)}
                    className={`cursor-pointer rounded-full border px-2.5 py-1 font-mono-ed text-[9px] uppercase tracking-[0.14em] transition-colors ${divider} ${
                      isLight
                        ? 'hover:border-[#C85A32] hover:bg-[#C85A32] hover:text-[#F4EFE6]'
                        : 'hover:border-[#D4A359] hover:bg-[#D4A359] hover:text-[#0D0C0A]'
                    }`}
                  >
                    C{num}
                  </button>
                ))}
              </div>
            </div>
          )}

        {/* Provenance Sources */}
        {selection.item.sources.length > 0 && (
          <div className={`mt-4 border-t pt-4 ${divider}`}>
            <p className={`font-mono-ed text-[9px] uppercase tracking-[0.18em] ${subtleText}`}>
              Source Provenance
            </p>
            <ul className="mt-2 space-y-1.5">
              {selection.item.sources.map((src) => (
                <li key={src.id} className="text-[11px] leading-snug">
                  {src.url ? (
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1 hover:underline ${accentText}`}
                    >
                      <span>{src.title}</span>
                      <ExternalLink className="h-2.5 w-2.5 shrink-0" />
                    </a>
                  ) : (
                    <span>{src.title}</span>
                  )}
                  <span className={`block text-[10px] ${subtleText}`}>
                    {src.publisher}
                    {src.accessedDate ? ` · ${src.accessedDate}` : ''}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </aside>
  );
}
