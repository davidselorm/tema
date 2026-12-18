import { useMemo, useState } from 'react';
import {
  Check,
  Compass,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
  Radar,
  Route,
  Share2,
  X,
} from 'lucide-react';
import { getMediaById } from '@/data/media/media.registry';
import { formatVerificationBadge } from '@/utils/verification';
import {
  LANDMARK_MEDIA_MAP,
  POI_CATEGORY_MAP,
  countPlacesWithinRadius,
  findNearbyLocations,
  formatDistance,
  formatMeridianOffset,
  type AtlasSelection,
  type NearbyLocation,
  type RouteEndpoint,
} from './atlasConfig';

interface AtlasInspectorProps {
  isLight: boolean;
  selection: AtlasSelection;
  radiusKm: number | null;
  onChangeRadiusKm: (km: number | null) => void;
  routeOrigin: RouteEndpoint | null;
  onStartRouteFrom: (endpoint: RouteEndpoint) => void;
  onRouteTo: (endpoint: RouteEndpoint) => void;
  onClose: () => void;
  onSelectTown: (townId: string) => void;
  onSelectCommunity: (communityNumber: number) => void;
  onSelectLandmark: (landmarkId: string) => void;
  onSelectPoi: (poiId: string) => void;
  onRecenterSelection: () => void;
}

export function AtlasInspector({
  isLight,
  selection,
  radiusKm,
  onChangeRadiusKm,
  routeOrigin,
  onStartRouteFrom,
  onRouteTo,
  onClose,
  onSelectTown,
  onSelectCommunity,
  onSelectLandmark,
  onSelectPoi,
  onRecenterSelection,
}: AtlasInspectorProps) {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  const coords = selection?.item.coordinates;

  const nearby = useMemo(() => {
    if (!selection || !coords) return [];
    const excludeKey =
      selection.kind === 'community'
        ? `community:${selection.item.number}`
        : `${selection.kind}:${selection.item.id}`;
    return findNearbyLocations(coords.latitude, coords.longitude, excludeKey, 5);
  }, [selection, coords]);

  const withinRadiusCount = useMemo(() => {
    if (!coords || !radiusKm) return null;
    return countPlacesWithinRadius(coords.latitude, coords.longitude, radiusKm);
  }, [coords, radiusKm]);

  if (!selection) return null;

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

  const googleMapsUrl = coords
    ? `https://www.google.com/maps/search/?api=1&query=${coords.latitude.toFixed(6)},${coords.longitude.toFixed(6)}`
    : null;

  const currentEndpoint: RouteEndpoint | null = coords
    ? { name: selection.item.name, latitude: coords.latitude, longitude: coords.longitude }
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

  const shareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      window.setTimeout(() => setShared(false), 1800);
    } catch {
      setShared(false);
    }
  };

  const handleSelectNearby = (item: NearbyLocation) => {
    if (item.kind === 'town') onSelectTown(item.id);
    else if (item.kind === 'community' && item.communityNumber) onSelectCommunity(item.communityNumber);
    else if (item.kind === 'landmark') onSelectLandmark(item.id);
    else if (item.kind === 'poi') onSelectPoi(item.id);
  };

  const panelSurface = isLight
    ? 'border-[#141210]/14 bg-[#F4EFE6]/92 text-[#141210]'
    : 'border-[#F4EFE6]/14 bg-[#0D0C0A]/90 text-[#F4EFE6]';
  const subtleText = isLight ? 'text-[#6E675C]' : 'text-[#F4EFE6]/60';
  const divider = isLight ? 'border-[#141210]/10' : 'border-[#F4EFE6]/10';
  const accentText = isLight ? 'text-[#C85A32]' : 'text-[#D4A359]';
  const cardBg = isLight ? 'bg-[#E7DFD1]/60' : 'bg-[#161411]';
  const hoverRow = isLight ? 'hover:bg-[#141210]/6' : 'hover:bg-[#F4EFE6]/7';

  return (
    <aside
      aria-label="Location Inspector"
      className={`atlas-scroll absolute bottom-14 left-3 right-3 z-30 max-h-[62svh] overflow-y-auto rounded-2xl border shadow-2xl backdrop-blur-xl sm:bottom-auto sm:left-auto sm:right-4 sm:top-16 sm:max-h-[calc(100svh-140px)] sm:w-[368px] ${panelSurface}`}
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

        {/* Action Strip: Route From/To + Share Link */}
        {currentEndpoint && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {routeOrigin && routeOrigin.name !== currentEndpoint.name ? (
              <button
                type="button"
                onClick={() => onRouteTo(currentEndpoint)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563EB] px-3 py-1.5 font-mono-ed text-[9px] uppercase tracking-[0.14em] text-white shadow-sm transition-opacity hover:opacity-90"
              >
                <Route className="h-3 w-3" />
                <span>Route Here from {routeOrigin.name.slice(0, 14)}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onStartRouteFrom(currentEndpoint)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono-ed text-[9px] uppercase tracking-[0.14em] transition-colors ${divider} ${hoverRow}`}
              >
                <Route className={`h-3 w-3 ${accentText}`} />
                <span>Route From Here</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => void shareLink()}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono-ed text-[9px] uppercase tracking-[0.14em] transition-colors ${divider} ${hoverRow}`}
            >
              {shared ? (
                <>
                  <Check className={`h-3 w-3 ${accentText}`} />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3 w-3" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Coordinates & Quick Actions */}
        {coords && coordString && (
          <div className={`mt-3 rounded-xl border p-3.5 ${divider} ${cardBg}`}>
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
                {googleMapsUrl && (
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    title="Open in Google Maps"
                    aria-label="Open in Google Maps"
                    className={`flex h-7 items-center gap-1 rounded-lg border px-2 font-mono-ed text-[9px] uppercase tracking-[0.12em] transition-colors ${divider} ${accentText}`}
                  >
                    <Compass className="h-3 w-3" />
                    <span>Maps</span>
                  </a>
                )}
              </div>
            </div>
            {coords.accuracyNote && (
              <p className={`mt-1.5 text-[11px] leading-snug ${subtleText}`}>
                {coords.accuracyNote}
              </p>
            )}
          </div>
        )}

        {/* Interactive Radius Ring Controls */}
        {coords && (
          <div className={`mt-4 border-t pt-3.5 ${divider}`}>
            <div className="flex items-center justify-between gap-2">
              <span className={`inline-flex items-center gap-1.5 font-mono-ed text-[9px] uppercase tracking-[0.18em] ${subtleText}`}>
                <Radar className="h-3 w-3" />
                <span>Radius Ring</span>
              </span>
              {withinRadiusCount !== null && (
                <span className={`font-mono-ed text-[9px] ${accentText}`}>
                  {withinRadiusCount} places inside
                </span>
              )}
            </div>
            <div className="mt-2 grid grid-cols-4 gap-1">
              {([null, 1, 2, 5] as const).map((km) => {
                const active = radiusKm === km;
                return (
                  <button
                    key={km ?? 'off'}
                    type="button"
                    onClick={() => onChangeRadiusKm(km)}
                    className={`cursor-pointer rounded-lg border py-1 font-mono-ed text-[9px] uppercase tracking-[0.12em] transition-colors ${
                      active
                        ? isLight
                          ? 'border-[#141210] bg-[#141210] text-[#F4EFE6]'
                          : 'border-[#D4A359] bg-[#D4A359] text-[#0D0C0A]'
                        : `${divider} ${subtleText} ${hoverRow}`
                    }`}
                  >
                    {km === null ? 'Off' : `${km} km`}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Live Near Here Proximity Explorer */}
        {nearby.length > 0 && (
          <div className={`mt-4 border-t pt-4 ${divider}`}>
            <p className={`font-mono-ed text-[9px] uppercase tracking-[0.18em] ${subtleText}`}>
              Near Here (click to fly)
            </p>
            <ul className="mt-2 space-y-1">
              {nearby.map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => handleSelectNearby(item)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition-colors ${hoverRow}`}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-medium">{item.name}</p>
                        <p className={`truncate font-mono-ed text-[9px] ${subtleText}`}>
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className={`shrink-0 font-mono-ed text-[9px] ${accentText}`}>
                      {formatDistance(item.distanceKm)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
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
