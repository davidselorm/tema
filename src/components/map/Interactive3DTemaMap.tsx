import { useEffect, useMemo, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import {
  BookOpen,
  Building2,
  Compass,
  Globe,
  Info,
  Layers,
  Maximize2,
  RotateCcw,
  RotateCw,
  Satellite,
} from 'lucide-react';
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
  onInspectPhoto: (photo: ArchivePhoto) => void;
  onOpenCommunityDossier: (communityId: string) => void;
}

type SelectedEntity =
  | { kind: 'community'; data: CommunityRecord }
  | { kind: 'settlement'; data: AssociatedSettlement };

const INITIAL_VIEW = {
  lng: -0.008,
  lat: 5.662,
  zoom: 11.7,
  pitch: 52,
  bearing: -10,
};

export function Interactive3DTemaMap({
  externalFocus,
  onInspectPhoto,
  onOpenCommunityDossier,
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

  const [selected, setSelected] = useState<SelectedEntity>({
    kind: 'settlement',
    data: ASSOCIATED_SETTLEMENTS[1], // Default to Port of Tema
  });

  const selectById = useMemo(
    () => (id: string) => {
      const comm = COMMUNITIES_26.find((c) => c.id === id);
      if (comm) {
        setSelected({ kind: 'community', data: comm });
        mapRef.current?.flyTo({
          center: [comm.lng, comm.lat],
          zoom: 15.0,
          pitch: 62,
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
          pitch: 62,
          bearing: -18,
          duration: 1300,
        });
      }
    },
    [],
  );

  // Initialize interactive MapLibre 3D instance
  useEffect(() => {
    if (!containerRef.current) return;
    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container: containerRef.current,
        style: buildTemaMapStyle({
          visualStyle: 'satellite',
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
        maxPitch: 75,
        attributionControl: false,
      });
    } catch {
      setMapError(true);
      return;
    }

    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');
    map.addControl(
      new maplibregl.AttributionControl({ compact: true }),
      'bottom-right',
    );

    map.on('load', () => {
      // Make all 26 community markers & 9 settlement markers directly clickable on the 3D map
      const clickableLayers = [
        'communities-dot',
        'communities-halo',
        'communities-label',
        'settlements-dot',
        'settlements-label',
      ];

      clickableLayers.forEach((layerId) => {
        map.on('mouseenter', layerId, () => {
          map.getCanvas().style.cursor = 'pointer';
        });
        map.on('mouseleave', layerId, () => {
          map.getCanvas().style.cursor = '';
        });
        map.on('click', layerId, (e: maplibregl.MapLayerMouseEvent) => {
          const feature = e.features?.[0];
          const id = feature?.properties?.id;
          if (typeof id === 'string') {
            selectById(id);
          }
        });
      });
    });

    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [selectById]);

  // Respond cleanly to external jump requests (e.g. "View on Main 3D Map" from Community Dossier)
  useEffect(() => {
    if (!externalFocus) return;
    selectById(externalFocus.id);
  }, [externalFocus, selectById]);

  // Live layer & visual style toggles
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;
    const isSat = visualStyle === 'satellite';
    try {
      map.setPaintProperty('esri-satellite-layer', 'raster-opacity', isSat ? 0.94 : 0);
      map.setLayoutProperty('arch-water', 'visibility', isSat ? 'none' : 'visible');
      map.setLayoutProperty('arch-parks', 'visibility', isSat ? 'none' : 'visible');
      map.setLayoutProperty('osm-buildings-3d', 'visibility', show3DBuildings ? 'visible' : 'none');
      map.setPaintProperty('osm-buildings-3d', 'fill-extrusion-opacity', isSat ? 0.46 : 0.86);
      map.setLayoutProperty('tema-corridors-glow', 'visibility', showCorridors ? 'visible' : 'none');
      map.setLayoutProperty('tema-corridors-core', 'visibility', showCorridors ? 'visible' : 'none');
      map.setLayoutProperty(
        'tema-municipal-boundaries',
        'visibility',
        showBoundaries ? 'visible' : 'none',
      );
      map.setLayoutProperty('prime-meridian-glow', 'visibility', showMeridian ? 'visible' : 'none');
      map.setLayoutProperty('prime-meridian-line', 'visibility', showMeridian ? 'visible' : 'none');
    } catch {
      // Ignore transient style load race
    }
  }, [visualStyle, show3DBuildings, showCorridors, showBoundaries, showMeridian]);

  const resetOrbit = () => {
    mapRef.current?.flyTo({
      center: [INITIAL_VIEW.lng, INITIAL_VIEW.lat],
      zoom: INITIAL_VIEW.zoom,
      pitch: INITIAL_VIEW.pitch,
      bearing: INITIAL_VIEW.bearing,
      duration: 1200,
    });
  };

  const rotateCamera = () => {
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({ bearing: map.getBearing() + 45, duration: 700 });
  };

  const togglePitch = () => {
    const map = mapRef.current;
    if (!map) return;
    const nextPitch = map.getPitch() > 35 ? 0 : 62;
    map.easeTo({ pitch: nextPitch, duration: 700 });
  };

  const activePhotos = selected.data.photoIds
    .map((id) => MEDIA_ARCHIVE[id])
    .filter((p): p is ArchivePhoto => Boolean(p));

  return (
    <section
      id="interactive-3d-map"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-10 lg:px-16 bg-[#080D12] border-t border-[#F5F4EF]/12"
    >
      <div className="max-w-[1560px] w-full mx-auto">
        {/* Header */}
        <div className="border-t border-[#F5F4EF]/15 pt-6 mb-8 flex flex-col xl:flex-row xl:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="font-mono-telemetry text-[11px] tracking-[0.28em] text-[#54D6E8] uppercase mb-3">
              INTERACTIVE 3D GEOSPATIAL EXPLORER · MAPLIBRE WEBGL
            </div>
            <h2 className="font-display text-3xl sm:text-5xl xl:text-6xl font-extrabold tracking-[-0.03em] text-[#F5F4EF]">
              EXPLORE TEMA IN 3D
            </h2>
            <p className="text-sm sm:text-base text-[#929DA6] mt-3 leading-relaxed">
              Zoom, pan, tilt, and rotate across real satellite imagery and OpenStreetMap 3D
              building footprints covering all 26 communities, Tema Harbour, Fishing Harbour,
              Tema Manhean, Sakumono Lagoon, Motorway, and the 96.7 km Tema–Mpakadan Railway.
            </p>
          </div>

          {/* Interactive GIS Layer Toolbar */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setVisualStyle((s) => (s === 'satellite' ? 'architectural' : 'satellite'))
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#54D6E8] text-[#080D12] font-mono-telemetry text-[10px] font-semibold tracking-[0.15em] uppercase cursor-pointer"
            >
              {visualStyle === 'satellite' ? (
                <>
                  <Globe className="w-3.5 h-3.5" />
                  <span>Switch to 3D Vector</span>
                </>
              ) : (
                <>
                  <Satellite className="w-3.5 h-3.5" />
                  <span>Switch to Satellite</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setShow3DBuildings((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 border font-mono-telemetry text-[10px] tracking-[0.14em] uppercase cursor-pointer ${
                show3DBuildings
                  ? 'border-[#54D6E8]/55 bg-[#54D6E8]/12 text-[#54D6E8]'
                  : 'border-[#F5F4EF]/15 text-[#929DA6]'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>3D Buildings</span>
            </button>

            <button
              type="button"
              onClick={() => setShowCorridors((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 border font-mono-telemetry text-[10px] tracking-[0.14em] uppercase cursor-pointer ${
                showCorridors
                  ? 'border-[#E5A94C]/55 bg-[#E5A94C]/12 text-[#E5A94C]'
                  : 'border-[#F5F4EF]/15 text-[#929DA6]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Roads & Rail</span>
            </button>

            <button
              type="button"
              onClick={() => setShowBoundaries((v) => !v)}
              className={`px-3 py-2 border font-mono-telemetry text-[10px] tracking-[0.14em] uppercase cursor-pointer ${
                showBoundaries
                  ? 'border-[#F5F4EF]/45 bg-[#F5F4EF]/10 text-[#F5F4EF]'
                  : 'border-[#F5F4EF]/15 text-[#929DA6]'
              }`}
            >
              Boundaries
            </button>

            <button
              type="button"
              onClick={() => setShowMeridian((v) => !v)}
              className={`px-3 py-2 border font-mono-telemetry text-[10px] tracking-[0.14em] uppercase cursor-pointer ${
                showMeridian
                  ? 'border-[#54D6E8]/55 bg-[#54D6E8]/12 text-[#54D6E8]'
                  : 'border-[#F5F4EF]/15 text-[#929DA6]'
              }`}
            >
              0°00′ Meridian
            </button>
          </div>
        </div>

        {/* Main 3D Map + Side Location Dossier Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
          {/* Interactive MapLibre GL 3D Viewport */}
          <div className="xl:col-span-8 relative border border-[#F5F4EF]/15 bg-[#07111a] min-h-[480px] sm:min-h-[620px] overflow-hidden">
            {mapError ? (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-sm text-[#929DA6]">
                WebGL 3D mapping is unavailable on this browser hardware. Use the complete 26
                Communities Directory and Landmarks sections above to explore every location.
              </div>
            ) : (
              <>
                <div ref={containerRef} className="w-full h-full min-h-[480px] sm:min-h-[620px]" />

                {/* Floating 3D Camera Controls (Bottom Left) */}
                <div className="absolute bottom-4 left-4 z-10 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePitch}
                    className="px-3 py-2 bg-[#080D12]/88 border border-[#F5F4EF]/20 font-mono-telemetry text-[10px] tracking-[0.14em] text-[#F5F4EF] hover:border-[#54D6E8] cursor-pointer"
                  >
                    2D / 3D TILT
                  </button>
                  <button
                    type="button"
                    onClick={rotateCamera}
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#080D12]/88 border border-[#F5F4EF]/20 font-mono-telemetry text-[10px] tracking-[0.14em] text-[#F5F4EF] hover:border-[#54D6E8] cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5 text-[#54D6E8]" />
                    <span>ROTATE 45°</span>
                  </button>
                  <button
                    type="button"
                    onClick={resetOrbit}
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#080D12]/88 border border-[#F5F4EF]/20 font-mono-telemetry text-[10px] tracking-[0.14em] text-[#F5F4EF] hover:border-[#54D6E8] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-[#54D6E8]" />
                    <span>RESET</span>
                  </button>
                </div>

                {/* Color Legend Top-Left */}
                <div className="absolute top-4 left-4 z-10 hidden sm:flex flex-col gap-1.5 px-3.5 py-2.5 bg-[#080D12]/86 backdrop-blur-md border border-[#F5F4EF]/14 font-mono-telemetry text-[9px] tracking-[0.15em] text-[#CBD5DC]">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#54D6E8]" /> TMA CORE COMMUNITIES
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#7CC6FE]" /> TEMA WEST COMMUNITIES
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#E5A94C]" /> KPONE / MAJOR LANDMARKS
                  </span>
                  <span className="flex items-center gap-2 text-[#5AE6B5]">
                    <span className="w-3 h-0.5 bg-[#5AE6B5]" /> 96.7 KM TEMA–MPAKADAN RAIL
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Right Location Information Panel */}
          <aside className="xl:col-span-4 glass-editorial flex flex-col justify-between overflow-hidden">
            <div>
              {/* Lead Authentic Photo */}
              {activePhotos[0] ? (
                <div className="relative aspect-[16/10] bg-[#101C27] border-b border-[#F5F4EF]/12 overflow-hidden group">
                  <img
                    src={activePhotos[0].src}
                    alt={activePhotos[0].alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080D12] via-transparent to-transparent" />
                  <button
                    type="button"
                    onClick={() => onInspectPhoto(activePhotos[0])}
                    aria-label="Inspect photograph"
                    className="absolute top-3 right-3 p-2 bg-[#080D12]/80 border border-[#F5F4EF]/20 text-[#F5F4EF] hover:text-[#54D6E8] cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                  <span className="absolute bottom-3 left-4 font-mono-telemetry text-[9px] tracking-[0.16em] text-[#54D6E8] bg-[#080D12]/80 px-2 py-0.5">
                    {activePhotos.length} VERIFIED PHOTO{activePhotos.length > 1 ? 'S' : ''}
                  </span>
                </div>
              ) : (
                <div className="p-6 bg-[#101C27]/70 border-b border-[#F5F4EF]/10 font-mono-telemetry text-[10px] tracking-[0.16em] text-[#929DA6]">
                  LIVE SATELLITE AERIAL ACTIVE ON LEFT · FIELD PHOTOGRAPHY ARCHIVE PENDING
                </div>
              )}

              <div className="p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#54D6E8]/40 bg-[#54D6E8]/10 text-[#54D6E8] font-mono-telemetry text-[9.5px] tracking-[0.14em] uppercase">
                    <Info className="w-3 h-3" />
                    <span>{selected.data.municipality}</span>
                  </span>
                  <span className="flex items-center gap-1 font-mono-telemetry text-[10px] text-[#929DA6]">
                    <Compass className="w-3 h-3 text-[#54D6E8]" />
                    {selected.data.dms}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F4EF]">
                  {selected.data.name}
                </h3>

                {selected.kind === 'community' ? (
                  <>
                    <p className="text-xs sm:text-sm text-[#54D6E8] leading-snug">
                      {selected.data.geographicalPosition}
                    </p>
                    <p className="text-sm text-[#CBD5DC] leading-relaxed">
                      {selected.data.geographicalDescription}
                    </p>
                    <div className="p-3 bg-[#E5A94C]/8 border-l-2 border-[#E5A94C] text-xs text-[#CBD5DC]">
                      {selected.data.municipalityNote}
                    </div>
                    <div className="pt-2 space-y-1.5 text-xs text-[#929DA6]">
                      <div className="font-mono-telemetry text-[10px] tracking-[0.16em] text-[#F5F4EF] uppercase">
                        KEY LANDMARKS & ROADS
                      </div>
                      {selected.data.landmarks.slice(0, 3).map((l) => (
                        <div key={l}>• {l}</div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-xs sm:text-sm text-[#54D6E8] leading-snug">
                      {selected.data.summary}
                    </p>
                    <p className="text-sm text-[#CBD5DC] leading-relaxed">
                      {selected.data.description}
                    </p>
                    <div className="p-3 bg-[#E5A94C]/8 border-l-2 border-[#E5A94C] text-xs text-[#CBD5DC]">
                      {selected.data.distinctionNote}
                    </div>
                  </>
                )}

                {/* Thumbnail strip if multiple photos exist */}
                {activePhotos.length > 1 && (
                  <div className="grid grid-cols-3 gap-2 pt-2">
                    {activePhotos.slice(1, 4).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => onInspectPhoto(p)}
                        className="aspect-[16/10] overflow-hidden border border-[#F5F4EF]/15 hover:border-[#54D6E8] cursor-pointer"
                      >
                        <img
                          src={p.src}
                          alt={p.alt}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {selected.kind === 'community' && (
              <div className="p-5 bg-[#080D12]/70 border-t border-[#F5F4EF]/10">
                <button
                  type="button"
                  onClick={() => onOpenCommunityDossier(selected.data.id)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#54D6E8] text-[#080D12] font-mono-telemetry text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#7ae2f0] transition-colors cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Open Full {selected.data.name} Dossier</span>
                </button>
              </div>
            )}
          </aside>
        </div>

        {/* Direct Selector Bar underneath 3D Map: All 26 Communities + Associated Settlements */}
        <div className="mt-6 glass-subtle p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setListTab('communities')}
                className={`px-3.5 py-1.5 font-mono-telemetry text-[10px] tracking-[0.16em] uppercase border cursor-pointer ${
                  listTab === 'communities'
                    ? 'bg-[#54D6E8] text-[#080D12] border-[#54D6E8] font-semibold'
                    : 'border-[#F5F4EF]/15 text-[#929DA6] hover:text-[#F5F4EF]'
                }`}
              >
                All 26 Communities (C1–C26)
              </button>
              <button
                type="button"
                onClick={() => setListTab('settlements')}
                className={`px-3.5 py-1.5 font-mono-telemetry text-[10px] tracking-[0.16em] uppercase border cursor-pointer ${
                  listTab === 'settlements'
                    ? 'bg-[#E5A94C] text-[#080D12] border-[#E5A94C] font-semibold'
                    : 'border-[#F5F4EF]/15 text-[#929DA6] hover:text-[#F5F4EF]'
                }`}
              >
                Harbours, Industry & Wider Tema (9)
              </button>
            </div>
            <span className="font-mono-telemetry text-[10px] tracking-[0.15em] text-[#929DA6]">
              CLICK ANY LOCATION TO FLY 3D CAMERA
            </span>
          </div>

          {listTab === 'communities' ? (
            <div className="flex flex-wrap gap-1.5">
              {COMMUNITIES_26.map((c) => {
                const isSelected = selected.data.id === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => selectById(c.id)}
                    className={`px-3 py-1.5 font-mono-telemetry text-[10px] tracking-[0.12em] border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#54D6E8] bg-[#54D6E8]/20 text-[#F5F4EF] font-semibold'
                        : 'border-[#F5F4EF]/12 bg-[#080D12]/60 text-[#CBD5DC] hover:border-[#54D6E8]/60'
                    }`}
                  >
                    C{c.number}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {ASSOCIATED_SETTLEMENTS.map((s) => {
                const isSelected = selected.data.id === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => selectById(s.id)}
                    className={`px-3.5 py-1.5 font-mono-telemetry text-[10px] tracking-[0.12em] border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#E5A94C] bg-[#E5A94C]/20 text-[#F5F4EF] font-semibold'
                        : 'border-[#F5F4EF]/12 bg-[#080D12]/60 text-[#CBD5DC] hover:border-[#E5A94C]/60'
                    }`}
                  >
                    {s.shortName}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
