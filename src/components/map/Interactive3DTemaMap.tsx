import { useEffect, useMemo, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { ArrowUpRight } from 'lucide-react';
import { COMMUNITIES_26, type CommunityRecord } from '../../data/communities26';
import {
  ASSOCIATED_SETTLEMENTS,
  type AssociatedSettlement,
} from '../../data/associatedSettlements';
import { MEDIA_ARCHIVE, type ArchivePhoto } from '../../data/mediaArchive';
import { buildTemaMapStyle } from '../../lib/temaMapStyle';
import type { MapVisualStyle } from '../../state/experienceStore';

interface Interactive3DTemaMapProps {
  externalFocus?: { lng: number; lat: number; id: string } | null;
  standalone?: boolean;
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
  onOpenCommunityPage: (communityId: string) => void;
  onExpandFullExplorer?: () => void;
}

type SelectedEntity =
  | { kind: 'community'; data: CommunityRecord }
  | { kind: 'settlement'; data: AssociatedSettlement };

const INITIAL_VIEW = {
  lng: -0.008,
  lat: 5.662,
  zoom: 11.7,
  pitch: 54,
  bearing: -10,
};

const GUIDED_PRESETS = [
  { label: 'Full Metropolis', lng: -0.008, lat: 5.662, zoom: 11.7, pitch: 54, bearing: -10 },
  { label: 'MPS Terminal 3', lng: 0.005, lat: 5.629, zoom: 15.2, pitch: 65, bearing: -32 },
  { label: 'Prime Meridian C1', lng: 0.0, lat: 5.645, zoom: 15.6, pitch: 60, bearing: 10 },
  { label: 'Tema Manhean', lng: 0.025, lat: 5.657, zoom: 15.0, pitch: 62, bearing: 26 },
  { label: 'Motorway Stack', lng: -0.0138, lat: 5.6849, zoom: 14.9, pitch: 62, bearing: 36 },
  { label: 'Sakumono Coast', lng: -0.042, lat: 5.623, zoom: 14.3, pitch: 62, bearing: -42 },
];

export function Interactive3DTemaMap({
  externalFocus,
  standalone = false,
  onInspectPhoto,
  onOpenCommunityPage,
  onExpandFullExplorer,
}: Interactive3DTemaMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [mapError, setMapError] = useState(false);

  const [visualStyle, setVisualStyle] = useState<MapVisualStyle>('satellite');
  const [show3DBuildings, setShow3DBuildings] = useState(true);
  const [showCorridors, setShowCorridors] = useState(true);
  const [showBoundaries, setShowBoundaries] = useState(true);
  const [showMeridian, setShowMeridian] = useState(true);
  const [listTab, setListTab] = useState<'communities' | 'settlements'>('communities');
  const [cameraTelemetry, setCameraTelemetry] = useState({
    zoom: INITIAL_VIEW.zoom,
    pitch: INITIAL_VIEW.pitch,
    bearing: INITIAL_VIEW.bearing,
  });

  const [selected, setSelected] = useState<SelectedEntity>({
    kind: 'settlement',
    data: ASSOCIATED_SETTLEMENTS[1], // Port of Tema
  });

  const selectById = useMemo(
    () => (id: string) => {
      const comm = COMMUNITIES_26.find((c) => c.id === id);
      if (comm) {
        setSelected({ kind: 'community', data: comm });
        mapRef.current?.flyTo({
          center: [comm.lng, comm.lat],
          zoom: 15.1,
          pitch: 60,
          bearing: -14,
          duration: 1300,
        });
        return;
      }
      const sett = ASSOCIATED_SETTLEMENTS.find((s) => s.id === id);
      if (sett) {
        setSelected({ kind: 'settlement', data: sett });
        mapRef.current?.flyTo({
          center: [sett.lng, sett.lat],
          zoom: 14.8,
          pitch: 60,
          bearing: -18,
          duration: 1300,
        });
      }
    },
    [],
  );

  useEffect(() => {
    if (!containerRef.current) return;
    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container: containerRef.current,
        style: buildTemaMapStyle({
          visualStyle: 'satellite',
          pureCinema: false,
          show3DBuildings: true,
          showCorridors: true,
          showBoundaries: true,
          showMeridian: true,
          showLabels: true,
        }),
        center: [INITIAL_VIEW.lng, INITIAL_VIEW.lat],
        zoom: INITIAL_VIEW.zoom,
        pitch: INITIAL_VIEW.pitch,
        bearing: INITIAL_VIEW.bearing,
        maxPitch: 74,
        attributionControl: false,
      });
    } catch {
      setMapError(true);
      return;
    }

    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'bottom-right');
    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-left');

    map.on('moveend', () => {
      setCameraTelemetry({
        zoom: Number(map.getZoom().toFixed(1)),
        pitch: Math.round(map.getPitch()),
        bearing: Math.round(map.getBearing()),
      });
    });

    map.on('load', () => {
      const layers = [
        'communities-dot',
        'communities-label',
        'settlements-dot',
        'settlements-label',
      ];
      layers.forEach((layerId) => {
        map.on('mouseenter', layerId, () => {
          map.getCanvas().style.cursor = 'pointer';
        });
        map.on('mouseleave', layerId, () => {
          map.getCanvas().style.cursor = '';
        });
        map.on('click', layerId, (e: maplibregl.MapLayerMouseEvent) => {
          const id = e.features?.[0]?.properties?.id;
          if (typeof id === 'string') selectById(id);
        });
      });
    });

    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [selectById]);

  useEffect(() => {
    if (!externalFocus) return;
    selectById(externalFocus.id);
  }, [externalFocus, selectById]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;
    const isSat = visualStyle === 'satellite';
    try {
      map.setPaintProperty('esri-satellite-layer', 'raster-opacity', isSat ? 1 : 0);
      map.setLayoutProperty('arch-water', 'visibility', isSat ? 'none' : 'visible');
      map.setLayoutProperty('arch-parks', 'visibility', isSat ? 'none' : 'visible');
      map.setLayoutProperty('osm-roads-minor', 'visibility', isSat ? 'none' : 'visible');
      map.setLayoutProperty('osm-roads-major', 'visibility', isSat ? 'none' : 'visible');
      map.setLayoutProperty('osm-buildings-3d', 'visibility', show3DBuildings ? 'visible' : 'none');
      map.setPaintProperty('osm-buildings-3d', 'fill-extrusion-opacity', isSat ? 0.38 : 0.9);
      map.setLayoutProperty('tema-corridors-core', 'visibility', showCorridors ? 'visible' : 'none');
      map.setLayoutProperty(
        'tema-municipal-boundaries',
        'visibility',
        showBoundaries ? 'visible' : 'none',
      );
      map.setLayoutProperty('prime-meridian-line', 'visibility', showMeridian ? 'visible' : 'none');
    } catch {
      // ignore transient style load race
    }
  }, [visualStyle, show3DBuildings, showCorridors, showBoundaries, showMeridian]);

  const activePhotos = selected.data.photoIds
    .map((id) => MEDIA_ARCHIVE[id])
    .filter((p): p is ArchivePhoto => Boolean(p));

  return (
    <section
      id="interactive-3d-map"
      className={`bg-deep-ocean-surface relative w-full border-t border-[#176080]/35 text-[#F4F1E9] ${
        standalone ? 'pb-20 pt-8 sm:pb-24 sm:pt-10' : 'py-24 sm:py-36'
      }`}
    >
      <div className="mx-auto max-w-[1520px] px-6 sm:px-12">
        {/* Header & Layer Controls */}
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#C7A66A]">
              GEOGRAPHICALLY GROUNDED 3D CARTOGRAPHY · ESRI + OPENFREEMAP 3D
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.2rem,5.4vw,4.6rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-[#F4F1E9]">
              Explore{' '}
              <span className="font-editorial font-normal italic normal-case text-[#C7A66A]">
                Tema
              </span>{' '}
              in 3D
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A5ADB5]">
              Orbit, pitch, and zoom across live satellite imagery and extruded 3D OpenStreetMap
              buildings spanning all 26 communities, Tema Harbour, Tema Manhean, and the Greenwich
              Prime Meridian.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 font-mono-spatial text-[10px] uppercase tracking-[0.2em]">
            <button
              type="button"
              onClick={() =>
                setVisualStyle((s) => (s === 'satellite' ? 'architectural' : 'satellite'))
              }
              className="border border-[#C7A66A]/65 bg-[#C7A66A]/12 px-3 py-2 text-[#C7A66A] transition-colors hover:bg-[#C7A66A] hover:text-[#080B10]"
            >
              {visualStyle === 'satellite' ? 'Deep Ocean Vector' : 'Satellite Aerial'}
            </button>
            <button
              type="button"
              onClick={() => setShow3DBuildings((v) => !v)}
              className={`border px-3 py-2 transition-colors ${
                show3DBuildings
                  ? 'border-[#176080] bg-[#102A3A] text-[#F4F1E9]'
                  : 'border-[#F4F1E9]/14 text-[#A5ADB5]'
              }`}
            >
              3D Buildings
            </button>
            <button
              type="button"
              onClick={() => setShowCorridors((v) => !v)}
              className={`border px-3 py-2 transition-colors ${
                showCorridors
                  ? 'border-[#176080] bg-[#102A3A] text-[#F4F1E9]'
                  : 'border-[#F4F1E9]/14 text-[#A5ADB5]'
              }`}
            >
              Rail & Roads
            </button>
            <button
              type="button"
              onClick={() => setShowBoundaries((v) => !v)}
              className={`border px-3 py-2 transition-colors ${
                showBoundaries
                  ? 'border-[#176080] bg-[#102A3A] text-[#F4F1E9]'
                  : 'border-[#F4F1E9]/14 text-[#A5ADB5]'
              }`}
            >
              Boundaries
            </button>
            <button
              type="button"
              onClick={() => setShowMeridian((v) => !v)}
              className={`border px-3 py-2 transition-colors ${
                showMeridian
                  ? 'border-[#C7A66A]/60 bg-[#102A3A] text-[#C7A66A]'
                  : 'border-[#F4F1E9]/14 text-[#A5ADB5]'
              }`}
            >
              00°00′E
            </button>
            {!standalone && onExpandFullExplorer && (
              <button
                type="button"
                onClick={onExpandFullExplorer}
                className="inline-flex items-center gap-1.5 border border-[#F4F1E9]/25 px-3 py-2 text-[#F4F1E9] transition-colors hover:border-[#C7A66A] hover:text-[#C7A66A]"
              >
                <span>Fullscreen</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Guided 3D Camera Flight Presets */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-y border-[#F4F1E9]/12 py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 font-mono-spatial text-[9px] uppercase tracking-[0.26em] text-[#C7A66A]">
              3D Flights:
            </span>
            {GUIDED_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() =>
                  mapRef.current?.flyTo({
                    center: [preset.lng, preset.lat],
                    zoom: preset.zoom,
                    pitch: preset.pitch,
                    bearing: preset.bearing,
                    duration: 1400,
                  })
                }
                className="border border-[#F4F1E9]/14 bg-[#080B10]/55 px-3 py-1 font-display text-[10px] font-medium uppercase tracking-[0.16em] text-[#F4F1E9]/85 transition-colors hover:border-[#C7A66A] hover:text-[#C7A66A]"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 font-mono-spatial text-[10px] uppercase tracking-[0.2em] text-[#A5ADB5]">
            <span>Z {cameraTelemetry.zoom}</span>
            <span>P {cameraTelemetry.pitch}°</span>
            <span>B {cameraTelemetry.bearing}°</span>
            <button
              type="button"
              onClick={() => {
                const m = mapRef.current;
                if (m) m.easeTo({ bearing: m.getBearing() + 45, duration: 700 });
              }}
              className="text-[#C7A66A] hover:text-[#F4F1E9]"
            >
              Orbit +45°
            </button>
          </div>
        </div>

        {/* Main 3D Map Viewport + Editorial Side Dossier */}
        <div className="grid grid-cols-1 items-stretch gap-7 xl:grid-cols-12">
          <div
            className={`relative overflow-hidden border border-[#176080]/45 bg-[#080B10] xl:col-span-8 ${
              standalone ? 'min-h-[540px] sm:min-h-[680px]' : 'min-h-[480px] sm:min-h-[620px]'
            }`}
          >
            {mapError ? (
              <div className="flex h-full flex-col items-center justify-center p-10 text-center">
                {activePhotos[0] && (
                  <img
                    src={activePhotos[0].src}
                    alt={activePhotos[0].alt}
                    className="mb-6 max-h-72 w-full object-cover opacity-80"
                  />
                )}
                <p className="text-sm text-[#A5ADB5]">
                  WebGL 3D mapping is unavailable on this device. Use the jump bar below or explore
                  all 26 dedicated community pages directly.
                </p>
              </div>
            ) : (
              <div
                ref={containerRef}
                className={`h-full w-full ${
                  standalone ? 'min-h-[540px] sm:min-h-[680px]' : 'min-h-[480px] sm:min-h-[620px]'
                }`}
              />
            )}
          </div>

          {/* Sleek Midnight Black Location Panel */}
          <aside className="flex flex-col justify-between overflow-hidden border border-[#F4F1E9]/14 bg-[#080B10] xl:col-span-4">
            <div>
              {activePhotos[0] && (
                <button
                  type="button"
                  onClick={() => onInspectPhoto(activePhotos[0], activePhotos)}
                  className="block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-[#102A3A]"
                  data-cursor="VIEW"
                  aria-label={`Inspect ${activePhotos[0].title}`}
                >
                  <img
                    src={activePhotos[0].src}
                    alt={activePhotos[0].alt}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </button>
              )}

              <div className="space-y-4 p-7 sm:p-8">
                <p className="font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#C7A66A]">
                  {selected.data.municipality}
                </p>

                <h3 className="font-editorial text-3xl leading-[1.06] text-[#F4F1E9] sm:text-4xl">
                  {selected.data.name}
                </h3>

                <p className="font-mono-spatial text-[11px] tracking-[0.16em] text-[#A5ADB5]">
                  {selected.data.dms}
                </p>

                {selected.kind === 'community' ? (
                  <>
                    <p className="pt-1 text-sm leading-[1.8] text-[#F4F1E9]/82">
                      {selected.data.geographicalDescription}
                    </p>
                    <p className="text-xs italic leading-relaxed text-[#A5ADB5]">
                      {selected.data.municipalityNote}
                    </p>
                    <div className="space-y-1.5 border-t border-[#F4F1E9]/12 pt-4 text-xs text-[#A5ADB5]">
                      {selected.data.landmarks.slice(0, 3).map((l) => (
                        <div key={l} className="border-l border-[#176080] pl-2.5">
                          {l}
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <p className="pt-1 text-sm leading-[1.8] text-[#F4F1E9]/82">
                      {selected.data.description}
                    </p>
                    <p className="text-xs italic leading-relaxed text-[#A5ADB5]">
                      {selected.data.distinctionNote}
                    </p>
                  </>
                )}

                {activePhotos.length > 1 && (
                  <div className="grid grid-cols-3 gap-2 pt-3">
                    {activePhotos.slice(1, 4).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => onInspectPhoto(p, activePhotos)}
                        className="aspect-[16/10] cursor-zoom-in overflow-hidden bg-[#102A3A]"
                        data-cursor="VIEW"
                      >
                        <img
                          src={p.src}
                          alt={p.alt}
                          className="h-full w-full object-cover opacity-80 transition-opacity hover:opacity-100"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {selected.kind === 'community' && (
              <div className="border-t border-[#F4F1E9]/12 px-7 py-5 sm:px-8">
                <button
                  type="button"
                  onClick={() => onOpenCommunityPage(selected.data.id)}
                  className="inline-flex items-center gap-2 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C7A66A] transition-colors hover:text-[#F4F1E9]"
                >
                  <span>Open Full Community Page</span>
                  <span>→</span>
                </button>
              </div>
            )}
          </aside>
        </div>

        {/* Clean Jump Strip Below Map */}
        <div className="mt-8 flex flex-col justify-between gap-6 border-t border-[#F4F1E9]/12 pt-6 sm:flex-row sm:items-center">
          <div className="flex shrink-0 items-center gap-6">
            <button
              type="button"
              onClick={() => setListTab('communities')}
              className={`border-b pb-1 font-display text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
                listTab === 'communities'
                  ? 'border-[#C7A66A] text-[#F4F1E9]'
                  : 'border-transparent text-[#A5ADB5] hover:text-[#F4F1E9]'
              }`}
            >
              26 Communities
            </button>
            <button
              type="button"
              onClick={() => setListTab('settlements')}
              className={`border-b pb-1 font-display text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
                listTab === 'settlements'
                  ? 'border-[#C7A66A] text-[#F4F1E9]'
                  : 'border-transparent text-[#A5ADB5] hover:text-[#F4F1E9]'
              }`}
            >
              Landmarks & Wider Tema
            </button>
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {listTab === 'communities'
              ? COMMUNITIES_26.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => selectById(c.id)}
                    className={`font-display text-sm transition-colors ${
                      selected.data.id === c.id
                        ? 'font-bold text-[#C7A66A] underline underline-offset-4'
                        : 'text-[#A5ADB5] hover:text-[#F4F1E9]'
                    }`}
                  >
                    {String(c.number).padStart(2, '0')}
                  </button>
                ))
              : ASSOCIATED_SETTLEMENTS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => selectById(s.id)}
                    className={`font-display text-xs transition-colors ${
                      selected.data.id === s.id
                        ? 'font-semibold text-[#C7A66A] underline underline-offset-4'
                        : 'text-[#A5ADB5] hover:text-[#F4F1E9]'
                    }`}
                  >
                    {s.shortName}
                  </button>
                ))}
          </div>
        </div>
      </div>
    </section>
  );
}
