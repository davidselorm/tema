import { useCallback, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, Search } from 'lucide-react';
import type maplibregl from 'maplibre-gl';
import { PageFrame } from '@/components/layout/PageFrame';
import { EditorialLabel } from '@/components/ui';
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
        // Communities source & layers
        map.addSource(COMMUNITIES_SOURCE_ID, { type: 'geojson', data: buildCommunitiesGeoJson() });
        map.addLayer({
          id: 'community-halo',
          type: 'circle',
          source: COMMUNITIES_SOURCE_ID,
          paint: {
            'circle-radius': 16,
            'circle-color': '#19D8F2',
            'circle-opacity': 0.14,
          },
        });
        map.addLayer({
          id: 'community-dot',
          type: 'circle',
          source: COMMUNITIES_SOURCE_ID,
          paint: {
            'circle-radius': 5.5,
            'circle-color': ['case', ['==', ['get', 'status'], 'verified'], '#19D8F2', '#7892A8'],
            'circle-stroke-width': 1.5,
            'circle-stroke-color': '#050B14',
          },
        });
        map.addLayer({
          id: 'community-label',
          type: 'symbol',
          source: COMMUNITIES_SOURCE_ID,
          layout: {
            'text-field': ['concat', 'C', ['to-string', ['get', 'number']]],
            'text-font': ['Noto Sans Bold'],
            'text-size': 12,
            'text-offset': [0, -1.5],
            'text-allow-overlap': true,
          },
          paint: {
            'text-color': '#EAF4FA',
            'text-halo-color': '#050B14',
            'text-halo-width': 1.6,
          },
        });

        // Landmarks source & layers (Amber / Gold markers)
        map.addSource(LANDMARKS_SOURCE_ID, { type: 'geojson', data: buildLandmarksGeoJson() });
        map.addLayer({
          id: 'landmark-halo',
          type: 'circle',
          source: LANDMARKS_SOURCE_ID,
          paint: {
            'circle-radius': 18,
            'circle-color': '#F59E0B',
            'circle-opacity': 0.2,
          },
        });
        map.addLayer({
          id: 'landmark-dot',
          type: 'circle',
          source: LANDMARKS_SOURCE_ID,
          paint: {
            'circle-radius': 6.5,
            'circle-color': '#F59E0B',
            'circle-stroke-width': 2,
            'circle-stroke-color': '#050B14',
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
            'text-color': '#FDE68A',
            'text-halo-color': '#050B14',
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
    <div className="mx-auto max-w-3xl px-5 py-24 sm:px-10">
      <EditorialLabel prefix="line">Interactive map unavailable</EditorialLabel>
      <p className="type-body mt-4 text-[#7892A8]">
        Your device cannot render WebGL maps. Browse the full list of communities instead.
      </p>
      <Link to="/communities" className="mt-6 inline-block text-[#19D8F2] hover:underline">
        Open community directory →
      </Link>
    </div>
  );

  return (
    <PageFrame title="Explore Tema" immersive>
      <div className="relative h-[100svh] w-full pt-[57px]">
        <MapViewport
          config={TEMA_MAP_CONFIG}
          onMapReady={handleMapReady}
          fallback={fallback}
          className="h-full w-full"
        />

        <aside
          className="absolute bottom-4 left-4 right-4 z-10 flex max-h-[48svh] flex-col overflow-hidden border border-[#7892A8]/22 bg-[#081522]/88 backdrop-blur-md sm:bottom-auto sm:left-6 sm:right-auto sm:top-[84px] sm:max-h-[calc(100svh-120px)] sm:w-[350px]"
          data-lenis-prevent
        >
          <div className="border-b border-[#7892A8]/18 p-4">
            <div className="flex items-center justify-between gap-2">
              <EditorialLabel prefix="dot">Tema Explorer</EditorialLabel>
              <button
                type="button"
                onClick={resetView}
                className="inline-flex cursor-pointer items-center gap-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#7892A8] transition-colors hover:text-[#19D8F2]"
                aria-label="Reset map view"
              >
                <RotateCcw className="h-3 w-3" /> Reset
              </button>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-[#7892A8]">
              <span className="text-[#19D8F2]">Cyan</span> = OSM suburb labels ·{' '}
              <span className="text-[#F59E0B]">Amber</span> = landmarks.
            </p>

            {/* Tabs */}
            <div className="mt-3 grid grid-cols-2 gap-px bg-[#7892A8]/20">
              <button
                type="button"
                onClick={() => {
                  setTab('communities');
                  setQuery('');
                }}
                className={`cursor-pointer py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  tab === 'communities'
                    ? 'bg-[#19D8F2]/15 text-[#19D8F2]'
                    : 'bg-[#050B14] text-[#7892A8] hover:text-[#EAF4FA]'
                }`}
              >
                Communities ({COMMUNITIES_REGISTRY.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab('landmarks');
                  setQuery('');
                }}
                className={`cursor-pointer py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  tab === 'landmarks'
                    ? 'bg-[#F59E0B]/15 text-[#FDE68A]'
                    : 'bg-[#050B14] text-[#7892A8] hover:text-[#EAF4FA]'
                }`}
              >
                Landmarks ({GEO_LOCATIONS_REGISTRY.length})
              </button>
            </div>

            {/* Search */}
            <label className="relative mt-3 flex items-center">
              <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[#7892A8]" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={
                  tab === 'communities' ? 'Filter communities…' : 'Filter landmarks…'
                }
                className="w-full border border-[#7892A8]/20 bg-[#050B14]/70 py-1.5 pl-8 pr-2.5 font-mono text-[10px] text-[#EAF4FA] placeholder:text-[#7892A8]/60 focus:border-[#19D8F2] focus:outline-none"
              />
            </label>
          </div>

          {selectedProfile && (
            <div className="border-b border-[#7892A8]/18 bg-[#050B14]/65 p-4">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-display text-lg font-bold uppercase tracking-tight">
                  {selectedProfile.name}
                </h2>
                {selectedProfile.coordinates && (
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7892A8]">
                    {formatVerificationBadge(selectedProfile.coordinates.verificationStatus)}
                  </span>
                )}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#7892A8]">
                {selectedProfile.geographicalSummary?.value ??
                  selectedProfile.coordinates?.accuracyNote ??
                  'Location not yet verified against a reliable source.'}
              </p>
              <Link
                to={buildCommunityRoute(selectedProfile.number)}
                className="mt-3 inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-[#19D8F2] hover:underline"
              >
                Open profile →
              </Link>
            </div>
          )}

          {selectedLandmark && (
            <div className="border-b border-[#7892A8]/18 bg-[#050B14]/65 p-4">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-base font-bold uppercase tracking-tight text-[#FDE68A]">
                  {selectedLandmark.name}
                </h2>
                {selectedLandmark.coordinates && (
                  <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.18em] text-[#7892A8]">
                    {formatVerificationBadge(selectedLandmark.coordinates.verificationStatus)}
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#7892A8]">
                {selectedLandmark.municipalityDistinctionNote}
              </p>
              {selectedLandmark.coordinates && (
                <p className="mt-1.5 font-mono text-[9px] text-[#7892A8]/80">
                  {selectedLandmark.coordinates.latitude.toFixed(5)}°N,{' '}
                  {selectedLandmark.coordinates.longitude.toFixed(5)}°E
                </p>
              )}
              <Link
                to="/landmarks"
                className="mt-2.5 inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-[#F59E0B] hover:underline"
              >
                View landmarks →
              </Link>
            </div>
          )}

          <ul className="flex-1 overflow-y-auto p-2">
            {tab === 'communities'
              ? filteredCommunities.map((community) => {
                  const mapped = Boolean(community.coordinates);
                  const active = selectedCommunity === community.number;
                  return (
                    <li key={community.slug}>
                      <button
                        type="button"
                        onClick={() => focusCommunity(community.number)}
                        className={`flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-xs transition-colors ${
                          active
                            ? 'bg-[#19D8F2]/12 text-[#19D8F2]'
                            : 'text-[#EAF4FA]/85 hover:bg-[#EAF4FA]/6'
                        }`}
                      >
                        <span>{community.name}</span>
                        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7892A8]">
                          {mapped ? 'On map' : 'Pending'}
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
                        className={`flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-xs transition-colors ${
                          active
                            ? 'bg-[#F59E0B]/15 text-[#FDE68A]'
                            : 'text-[#EAF4FA]/85 hover:bg-[#EAF4FA]/6'
                        }`}
                      >
                        <span>{loc.name}</span>
                        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#F59E0B]/80">
                          {loc.verificationStatus === 'verified' ? 'Verified' : 'Approx'}
                        </span>
                      </button>
                    </li>
                  );
                })}
          </ul>
        </aside>
      </div>
    </PageFrame>
  );
}
