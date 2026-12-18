import { useCallback, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, RotateCcw, Search, X } from 'lucide-react';
import type maplibregl from 'maplibre-gl';
import { MeridianShell } from '@/components/meridian/MeridianShell';
import { COMMUNITIES_REGISTRY } from '@/data/communities/communities.registry';
import { GEO_LOCATIONS_REGISTRY } from '@/data/geography/locations.registry';
import { MapViewport } from '@/maps/MapViewport';
import { TEMA_MAP_CONFIG } from '@/maps/mapConfig';
import { buildCommunityRoute } from '@/config/routes.config';
import { formatVerificationBadge } from '@/utils/verification';

const COMMUNITIES_SOURCE_ID = 'communities';
const LANDMARKS_SOURCE_ID = 'landmarks';

type SidebarTab = 'communities' | 'landmarks';

function buildCommunitiesGeoJson(): GeoJSON.FeatureCollection<GeoJSON.Point> {
  return {
    type: 'FeatureCollection',
    features: COMMUNITIES_REGISTRY.flatMap((community) =>
      community.coordinates
        ? [
            {
              type: 'Feature' as const,
              id: community.number,
              properties: {
                number: community.number,
                name: community.name,
                status: community.coordinates.verificationStatus,
              },
              geometry: {
                type: 'Point' as const,
                coordinates: [community.coordinates.longitude, community.coordinates.latitude],
              },
            },
          ]
        : [],
    ),
  };
}

function buildLandmarksGeoJson(): GeoJSON.FeatureCollection<GeoJSON.Point> {
  return {
    type: 'FeatureCollection',
    features: GEO_LOCATIONS_REGISTRY.flatMap((loc) =>
      loc.coordinates
        ? [
            {
              type: 'Feature' as const,
              properties: {
                id: loc.id,
                name: loc.name,
                status: loc.coordinates.verificationStatus,
              },
              geometry: {
                type: 'Point' as const,
                coordinates: [loc.coordinates.longitude, loc.coordinates.latitude],
              },
            },
          ]
        : [],
    ),
  };
}

export default function ExplorePage() {
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [tab, setTab] = useState<SidebarTab>('communities');
  const [query, setQuery] = useState('');
  const [selectedCommunity, setSelectedCommunity] = useState<number | null>(null);
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string | null>(null);

  const selectedProfile = useMemo(
    () => COMMUNITIES_REGISTRY.find((community) => community.number === selectedCommunity),
    [selectedCommunity],
  );

  const selectedLandmark = useMemo(
    () => GEO_LOCATIONS_REGISTRY.find((loc) => loc.id === selectedLandmarkId),
    [selectedLandmarkId],
  );

  const filteredCommunities = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMUNITIES_REGISTRY;
    return COMMUNITIES_REGISTRY.filter(
      (c) => c.name.toLowerCase().includes(q) || String(c.number).includes(q),
    );
  }, [query]);

  const filteredLandmarks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GEO_LOCATIONS_REGISTRY;
    return GEO_LOCATIONS_REGISTRY.filter((l) => l.name.toLowerCase().includes(q));
  }, [query]);

  const focusCommunity = useCallback((number: number) => {
    setTab('communities');
    setSelectedLandmarkId(null);
    setSelectedCommunity(number);
    const profile = COMMUNITIES_REGISTRY.find((community) => community.number === number);
    const map = mapRef.current;
    if (map && profile?.coordinates) {
      map.flyTo({
        center: [profile.coordinates.longitude, profile.coordinates.latitude],
        zoom: 14,
        pitch: 45,
        speed: 0.9,
        essential: false,
      });
    }
  }, []);

  const focusLandmark = useCallback((id: string) => {
    setTab('landmarks');
    setSelectedCommunity(null);
    setSelectedLandmarkId(id);
    const loc = GEO_LOCATIONS_REGISTRY.find((item) => item.id === id);
    const map = mapRef.current;
    if (map && loc?.coordinates) {
      map.flyTo({
        center: [loc.coordinates.longitude, loc.coordinates.latitude],
        zoom: 13.8,
        pitch: 50,
        speed: 0.9,
        essential: false,
      });
    }
  }, []);

  const resetView = useCallback(() => {
    setSelectedCommunity(null);
    setSelectedLandmarkId(null);
    const map = mapRef.current;
    if (map) {
      map.flyTo({
        center: [TEMA_MAP_CONFIG.initialPose.longitude, TEMA_MAP_CONFIG.initialPose.latitude],
        zoom: TEMA_MAP_CONFIG.initialPose.zoom,
        pitch: 0,
        bearing: 0,
        speed: 0.9,
        essential: false,
      });
    }
  }, []);

  const handleMapReady = useCallback(
    (map: maplibregl.Map) => {
      mapRef.current = map;
      map.on('load', () => {
        // Communities: warm travertine ivory dots for verified, muted stone for approximate
        map.addSource(COMMUNITIES_SOURCE_ID, { type: 'geojson', data: buildCommunitiesGeoJson() });
        map.addLayer({
          id: 'community-halo',
          type: 'circle',
          source: COMMUNITIES_SOURCE_ID,
          paint: {
            'circle-radius': 15,
            'circle-color': '#F4EFE6',
            'circle-opacity': 0.14,
          },
        });
        map.addLayer({
          id: 'community-dot',
          type: 'circle',
          source: COMMUNITIES_SOURCE_ID,
          paint: {
            'circle-radius': 5.5,
            'circle-color': ['case', ['==', ['get', 'status'], 'verified'], '#F4EFE6', '#8D8578'],
            'circle-stroke-width': 1.6,
            'circle-stroke-color': '#0D0C0A',
          },
        });
        map.addLayer({
          id: 'community-label',
          type: 'symbol',
          source: COMMUNITIES_SOURCE_ID,
          layout: {
            'text-field': ['concat', 'C', ['to-string', ['get', 'number']]],
            'text-font': ['Noto Sans Bold'],
            'text-size': 11.5,
            'text-offset': [0, -1.5],
            'text-allow-overlap': true,
          },
          paint: {
            'text-color': '#F4EFE6',
            'text-halo-color': '#0D0C0A',
            'text-halo-width': 1.6,
          },
        });

        // Landmarks: brushed brass gold markers
        map.addSource(LANDMARKS_SOURCE_ID, { type: 'geojson', data: buildLandmarksGeoJson() });
        map.addLayer({
          id: 'landmark-halo',
          type: 'circle',
          source: LANDMARKS_SOURCE_ID,
          paint: {
            'circle-radius': 20,
            'circle-color': '#D4A359',
            'circle-opacity': 0.24,
          },
        });
        map.addLayer({
          id: 'landmark-dot',
          type: 'circle',
          source: LANDMARKS_SOURCE_ID,
          paint: {
            'circle-radius': 7,
            'circle-color': '#D4A359',
            'circle-stroke-width': 2,
            'circle-stroke-color': '#0D0C0A',
          },
        });
        map.addLayer({
          id: 'landmark-label',
          type: 'symbol',
          source: LANDMARKS_SOURCE_ID,
          layout: {
            'text-field': ['get', 'name'],
            'text-font': ['Noto Sans Bold'],
            'text-size': 11,
            'text-offset': [0, 1.5],
            'text-max-width': 14,
          },
          paint: {
            'text-color': '#EED5A9',
            'text-halo-color': '#0D0C0A',
            'text-halo-width': 1.6,
          },
        });

        map.on('click', 'community-dot', (event) => {
          const number = Number(event.features?.[0]?.properties?.number);
          if (number) focusCommunity(number);
        });
        map.on('click', 'landmark-dot', (event) => {
          const id = String(event.features?.[0]?.properties?.id ?? '');
          if (id) focusLandmark(id);
        });
        ['community-dot', 'landmark-dot'].forEach((layer) => {
          map.on('mouseenter', layer, () => {
            map.getCanvas().style.cursor = 'pointer';
          });
          map.on('mouseleave', layer, () => {
            map.getCanvas().style.cursor = '';
          });
        });
      });
    },
    [focusCommunity, focusLandmark],
  );

  const fallback = (
    <div className="mx-auto flex h-full max-w-2xl flex-col justify-center px-6 py-24">
      <p className="font-mono-ed text-[10px] uppercase tracking-[0.24em] text-[#D4A359]">
        WebGL Unavailable
      </p>
      <h1 className="font-serif-ed mt-4 text-4xl text-[#F4EFE6]">
        Interactive atlas cannot render on this device.
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-[#F4EFE6]/65">
        Open the full directory of Tema’s 26 planned communities to browse coordinates and verified
        source records directly.
      </p>
      <Link
        to="/communities"
        className="mt-7 inline-flex w-fit items-center gap-2 rounded-full border border-[#D4A359]/50 bg-[#D4A359]/10 px-5 py-2.5 font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#D4A359] transition-colors hover:bg-[#D4A359] hover:text-[#0D0C0A]"
      >
        Open Districts Directory <ArrowUpRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );

  return (
    <MeridianShell title="Meridian Atlas" surface="dark" immersive>
      <div className="relative h-[100svh] w-full overflow-hidden bg-[#0D0C0A]">
        <MapViewport
          config={TEMA_MAP_CONFIG}
          onMapReady={handleMapReady}
          fallback={fallback}
          className="h-full w-full"
        />

        {/* Subtle warm vignette along the top for floating masthead legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0D0C0A]/75 to-transparent"
        />

        {/* Floating Meridian Atlas Drawer */}
        <aside
          className="absolute bottom-4 left-4 right-4 z-10 flex max-h-[46svh] flex-col overflow-hidden rounded-2xl border border-[#F4EFE6]/14 bg-[#0D0C0A]/86 shadow-2xl backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-auto sm:top-[76px] sm:max-h-[calc(100svh-100px)] sm:w-[360px]"
          data-lenis-prevent
        >
          {/* Drawer Header */}
          <div className="border-b border-[#F4EFE6]/10 p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-[#D4A359]" aria-hidden="true" />
                <span className="font-display-ed text-xs font-bold uppercase tracking-[0.2em] text-[#F4EFE6]">
                  Meridian Atlas
                </span>
              </div>
              <button
                type="button"
                onClick={resetView}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F4EFE6]/14 px-2.5 py-1 font-mono-ed text-[9px] uppercase tracking-[0.18em] text-[#F4EFE6]/70 transition-colors hover:border-[#D4A359]/60 hover:text-[#D4A359]"
                aria-label="Reset camera view"
              >
                <RotateCcw className="h-3 w-3" /> Reset
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-ed text-[9px] uppercase tracking-[0.16em] text-[#F4EFE6]/55">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#F4EFE6]" /> OSM Suburb Node
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#D4A359]" /> Landmark
              </span>
            </div>

            {/* Tab Switcher */}
            <div className="mt-4 grid grid-cols-2 rounded-full border border-[#F4EFE6]/10 bg-[#161411] p-1">
              <button
                type="button"
                onClick={() => {
                  setTab('communities');
                  setQuery('');
                }}
                className={`cursor-pointer rounded-full py-1.5 font-mono-ed text-[9px] uppercase tracking-[0.16em] transition-colors ${
                  tab === 'communities'
                    ? 'bg-[#F4EFE6] text-[#0D0C0A]'
                    : 'text-[#F4EFE6]/65 hover:text-[#F4EFE6]'
                }`}
              >
                Districts ({COMMUNITIES_REGISTRY.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab('landmarks');
                  setQuery('');
                }}
                className={`cursor-pointer rounded-full py-1.5 font-mono-ed text-[9px] uppercase tracking-[0.16em] transition-colors ${
                  tab === 'landmarks'
                    ? 'bg-[#D4A359] text-[#0D0C0A]'
                    : 'text-[#F4EFE6]/65 hover:text-[#F4EFE6]'
                }`}
              >
                Landmarks ({GEO_LOCATIONS_REGISTRY.length})
              </button>
            </div>

            {/* Search Input */}
            <label className="relative mt-3 flex items-center">
              <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#F4EFE6]/45" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={tab === 'communities' ? 'Search district…' : 'Search landmark…'}
                className="w-full rounded-full border border-[#F4EFE6]/12 bg-[#161411]/90 py-2 pl-9 pr-3 font-mono-ed text-[10px] text-[#F4EFE6] placeholder:text-[#F4EFE6]/40 focus:border-[#D4A359] focus:outline-none"
              />
            </label>
          </div>

          {/* Active District Selection Card */}
          {selectedProfile && (
            <div className="border-b border-[#F4EFE6]/10 bg-[#161411] p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono-ed text-[9px] uppercase tracking-[0.2em] text-[#D4A359]">
                    District {String(selectedProfile.number).padStart(2, '0')} / 26
                  </span>
                  <h2 className="font-serif-ed mt-0.5 text-2xl leading-tight text-[#F4EFE6]">
                    {selectedProfile.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCommunity(null)}
                  aria-label="Clear selection"
                  className="cursor-pointer rounded-full p-1 text-[#F4EFE6]/50 hover:text-[#F4EFE6]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#F4EFE6]/65">
                {selectedProfile.geographicalSummary?.value ??
                  selectedProfile.coordinates?.accuracyNote ??
                  'Location not yet verified against a reliable source.'}
              </p>
              <div className="mt-3 flex items-center justify-between gap-3">
                {selectedProfile.coordinates ? (
                  <span className="font-mono-ed text-[9px] tracking-[0.12em] text-[#F4EFE6]/50">
                    {selectedProfile.coordinates.latitude.toFixed(5)}°N ·{' '}
                    {Math.abs(selectedProfile.coordinates.longitude).toFixed(5)}°
                    {selectedProfile.coordinates.longitude < 0 ? 'W' : 'E'}
                  </span>
                ) : (
                  <span className="font-mono-ed text-[9px] uppercase tracking-[0.16em] text-[#C85A32]">
                    Pending verification
                  </span>
                )}
                <Link
                  to={buildCommunityRoute(selectedProfile.number)}
                  className="inline-flex items-center gap-1 font-mono-ed text-[9px] uppercase tracking-[0.18em] text-[#D4A359] hover:underline"
                >
                  Dossier <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          )}

          {/* Active Landmark Selection Card */}
          {selectedLandmark && (
            <div className="border-b border-[#F4EFE6]/10 bg-[#161411] p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono-ed text-[9px] uppercase tracking-[0.2em] text-[#D4A359]">
                    {selectedLandmark.coordinates
                      ? formatVerificationBadge(selectedLandmark.coordinates.verificationStatus)
                      : 'Landmark'}
                  </span>
                  <h2 className="font-serif-ed mt-0.5 text-2xl leading-tight text-[#F4EFE6]">
                    {selectedLandmark.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedLandmarkId(null)}
                  aria-label="Clear selection"
                  className="cursor-pointer rounded-full p-1 text-[#F4EFE6]/50 hover:text-[#F4EFE6]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#F4EFE6]/65">
                {selectedLandmark.municipalityDistinctionNote}
              </p>
              <div className="mt-3 flex items-center justify-between gap-3">
                {selectedLandmark.coordinates && (
                  <span className="font-mono-ed text-[9px] tracking-[0.12em] text-[#F4EFE6]/50">
                    {selectedLandmark.coordinates.latitude.toFixed(5)}°N ·{' '}
                    {Math.abs(selectedLandmark.coordinates.longitude).toFixed(5)}°
                    {selectedLandmark.coordinates.longitude < 0 ? 'W' : 'E'}
                  </span>
                )}
                <Link
                  to="/landmarks"
                  className="inline-flex items-center gap-1 font-mono-ed text-[9px] uppercase tracking-[0.18em] text-[#D4A359] hover:underline"
                >
                  All landmarks <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          )}

          {/* Directory List */}
          <ul className="flex-1 divide-y divide-[#F4EFE6]/6 overflow-y-auto px-2 py-1">
            {tab === 'communities'
              ? filteredCommunities.map((community) => {
                  const mapped = Boolean(community.coordinates);
                  const active = selectedCommunity === community.number;
                  const verified = community.coordinates?.verificationStatus === 'verified';
                  return (
                    <li key={community.slug}>
                      <button
                        type="button"
                        onClick={() => focusCommunity(community.number)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left transition-colors ${
                          active
                            ? 'bg-[#D4A359]/18 text-[#F4EFE6]'
                            : 'text-[#F4EFE6]/80 hover:bg-[#F4EFE6]/6'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 text-xs">
                          <span className="font-mono-ed text-[10px] text-[#F4EFE6]/45">
                            {String(community.number).padStart(2, '0')}
                          </span>
                          <span>{community.name}</span>
                        </span>
                        <span
                          className={`font-mono-ed text-[9px] uppercase tracking-[0.16em] ${
                            verified
                              ? 'text-[#D4A359]'
                              : mapped
                                ? 'text-[#F4EFE6]/55'
                                : 'text-[#C85A32]/85'
                          }`}
                        >
                          {verified ? 'Verified' : mapped ? 'Approx' : 'Pending'}
                        </span>
                      </button>
                    </li>
                  );
                })
              : filteredLandmarks.map((loc) => {
                  const active = selectedLandmarkId === loc.id;
                  return (
                    <li key={loc.id}>
                      <button
                        type="button"
                        onClick={() => focusLandmark(loc.id)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left transition-colors ${
                          active
                            ? 'bg-[#D4A359]/18 text-[#F4EFE6]'
                            : 'text-[#F4EFE6]/80 hover:bg-[#F4EFE6]/6'
                        }`}
                      >
                        <span className="text-xs">{loc.name}</span>
                        <span
                          className={`font-mono-ed text-[9px] uppercase tracking-[0.16em] ${
                            loc.verificationStatus === 'verified'
                              ? 'text-[#D4A359]'
                              : 'text-[#C85A32]/85'
                          }`}
                        >
                          {loc.verificationStatus === 'verified' ? 'Verified' : 'Approx'}
                        </span>
                      </button>
                    </li>
                  );
                })}
          </ul>
        </aside>

        {/* Bottom-right Coordinate Readout Pill */}
        <div className="pointer-events-none absolute bottom-6 right-6 z-10 hidden items-center gap-2 rounded-full border border-[#F4EFE6]/12 bg-[#0D0C0A]/75 px-3.5 py-1.5 font-mono-ed text-[9px] uppercase tracking-[0.16em] text-[#F4EFE6]/70 backdrop-blur-md sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4A359]" />
          5.6650°N · 0.0300°W · OpenFreeMap
        </div>
      </div>
    </MeridianShell>
  );
}
