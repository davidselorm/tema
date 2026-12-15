import { useCallback, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type maplibregl from 'maplibre-gl';
import { PageFrame } from '@/components/layout/PageFrame';
import { EditorialLabel } from '@/components/ui';
import { COMMUNITIES_REGISTRY } from '@/data/communities/communities.registry';
import { MapViewport } from '@/maps/MapViewport';
import { TEMA_MAP_CONFIG } from '@/maps/mapConfig';
import { buildCommunityRoute } from '@/config/routes.config';
import { formatVerificationBadge } from '@/utils/verification';

const SOURCE_ID = 'communities';

function buildGeoJson(): GeoJSON.FeatureCollection<GeoJSON.Point> {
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

export default function ExplorePage() {
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [selected, setSelected] = useState<number | null>(null);

  const selectedProfile = useMemo(
    () => COMMUNITIES_REGISTRY.find((community) => community.number === selected),
    [selected],
  );

  const focusCommunity = useCallback((number: number) => {
    setSelected(number);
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

  const handleMapReady = useCallback(
    (map: maplibregl.Map) => {
      mapRef.current = map;
      map.on('load', () => {
        map.addSource(SOURCE_ID, { type: 'geojson', data: buildGeoJson() });
        map.addLayer({
          id: 'community-halo',
          type: 'circle',
          source: SOURCE_ID,
          paint: {
            'circle-radius': 16,
            'circle-color': '#19D8F2',
            'circle-opacity': 0.14,
          },
        });
        map.addLayer({
          id: 'community-dot',
          type: 'circle',
          source: SOURCE_ID,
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
          source: SOURCE_ID,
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

        map.on('click', 'community-dot', (event) => {
          const number = Number(event.features?.[0]?.properties?.number);
          if (number) focusCommunity(number);
        });
        map.on('mouseenter', 'community-dot', () => {
          map.getCanvas().style.cursor = 'pointer';
        });
        map.on('mouseleave', 'community-dot', () => {
          map.getCanvas().style.cursor = '';
        });
      });
    },
    [focusCommunity],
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
          className="absolute bottom-4 left-4 right-4 z-10 max-h-[46svh] overflow-hidden border border-[#7892A8]/22 bg-[#081522]/88 backdrop-blur-md sm:bottom-auto sm:left-6 sm:right-auto sm:top-[84px] sm:max-h-[calc(100svh-120px)] sm:w-[340px]"
          data-lenis-prevent
        >
          <div className="border-b border-[#7892A8]/18 p-4">
            <EditorialLabel prefix="dot">Tema · 26 planned communities</EditorialLabel>
            <p className="mt-2 text-xs leading-relaxed text-[#7892A8]">
              Points are OpenStreetMap suburb labels, not boundaries. Cyan = confirmed label; grey =
              approximate. Communities without a point are still being verified.
            </p>
          </div>

          {selectedProfile && (
            <div className="border-b border-[#7892A8]/18 bg-[#050B14]/60 p-4">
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

          <ul className="max-h-[24svh] overflow-y-auto p-2 sm:max-h-[calc(100svh-360px)]">
            {COMMUNITIES_REGISTRY.map((community) => {
              const mapped = Boolean(community.coordinates);
              const active = selected === community.number;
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
            })}
          </ul>
        </aside>
      </div>
    </PageFrame>
  );
}
