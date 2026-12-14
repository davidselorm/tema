import { useEffect, useMemo, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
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
  onInspectPhoto: (photo: ArchivePhoto, collection?: ArchivePhoto[]) => void;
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
  const [listTab, setListTab] = useState<'communities' | 'settlements'>('communities');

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
          zoom: 15.0,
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
      map.setPaintProperty('osm-buildings-3d', 'fill-extrusion-opacity', isSat ? 0.34 : 0.88);
      map.setLayoutProperty('tema-corridors-core', 'visibility', showCorridors ? 'visible' : 'none');
      map.setLayoutProperty(
        'tema-municipal-boundaries',
        'visibility',
        showBoundaries ? 'visible' : 'none',
      );
    } catch {
      // ignore transient style load race
    }
  }, [visualStyle, show3DBuildings, showCorridors, showBoundaries]);

  const activePhotos = selected.data.photoIds
    .map((id) => MEDIA_ARCHIVE[id])
    .filter((p): p is ArchivePhoto => Boolean(p));

  return (
    <section
      id="interactive-3d-map"
      className="relative w-full bg-[#0B1117] py-28 sm:py-36 hairline-t"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        {/* Clean Editorial Map Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C8A26A] mb-4">
              Interactive 3D Cartography
            </p>
            <h2 className="font-editorial font-light text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.95] text-[#F4F0E8]">
              Explore <span className="italic text-[#C8A26A]">Tema</span> in 3D
            </h2>
            <p className="text-sm sm:text-base text-[#8E8B84] mt-4 leading-[1.8]">
              Orbit, tilt, and zoom across real satellite imagery and OpenStreetMap 3D buildings
              covering all 26 planned communities, Tema Harbour, Tema Manhean, and the eastern
              corridor.
            </p>
          </div>

          {/* Understated Text-Only Layer Controls */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] uppercase tracking-[0.2em]">
            <button
              type="button"
              onClick={() =>
                setVisualStyle((s) => (s === 'satellite' ? 'architectural' : 'satellite'))
              }
              className="text-[#C8A26A] hover:text-[#F4F0E8] transition-colors cursor-pointer"
            >
              {visualStyle === 'satellite' ? '3D Architectural' : 'Satellite Aerial'}
            </button>
            <button
              type="button"
              onClick={() => setShow3DBuildings((v) => !v)}
              className={`transition-colors cursor-pointer ${
                show3DBuildings ? 'text-[#F4F0E8]' : 'text-[#5E5C57]'
              }`}
            >
              Buildings
            </button>
            <button
              type="button"
              onClick={() => setShowCorridors((v) => !v)}
              className={`transition-colors cursor-pointer ${
                showCorridors ? 'text-[#F4F0E8]' : 'text-[#5E5C57]'
              }`}
            >
              Roads & Rail
            </button>
            <button
              type="button"
              onClick={() => setShowBoundaries((v) => !v)}
              className={`transition-colors cursor-pointer ${
                showBoundaries ? 'text-[#F4F0E8]' : 'text-[#5E5C57]'
              }`}
            >
              Boundaries
            </button>
            <button
              type="button"
              onClick={() => {
                const m = mapRef.current;
                if (m) m.easeTo({ bearing: m.getBearing() + 45, duration: 700 });
              }}
              className="text-[#8E8B84] hover:text-[#F4F0E8] transition-colors cursor-pointer"
            >
              Rotate
            </button>
            <button
              type="button"
              onClick={() =>
                mapRef.current?.flyTo({
                  center: [INITIAL_VIEW.lng, INITIAL_VIEW.lat],
                  zoom: INITIAL_VIEW.zoom,
                  pitch: INITIAL_VIEW.pitch,
                  bearing: INITIAL_VIEW.bearing,
                  duration: 1100,
                })
              }
              className="text-[#8E8B84] hover:text-[#F4F0E8] transition-colors cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Main Clean Map Canvas + Editorial Side Sheet */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch">
          <div className="xl:col-span-8 relative min-h-[480px] sm:min-h-[620px] bg-[#111113] hairline-all overflow-hidden">
            {mapError ? (
              <div className="w-full h-full flex items-center justify-center p-10 text-sm text-[#8E8B84] text-center">
                WebGL 3D mapping is unavailable on this browser. Explore every community in the
                26-Community Monograph Index above.
              </div>
            ) : (
              <div ref={containerRef} className="w-full h-full min-h-[480px] sm:min-h-[620px]" />
            )}
          </div>

          {/* Quiet Obsidian Location Panel */}
          <aside className="xl:col-span-4 bg-[#111113] hairline-all flex flex-col justify-between overflow-hidden">
            <div>
              {activePhotos[0] && (
                <button
                  type="button"
                  onClick={() => onInspectPhoto(activePhotos[0], activePhotos)}
                  className="block w-full aspect-[16/10] overflow-hidden bg-[#141416] cursor-zoom-in"
                  data-cursor="VIEW"
                  aria-label={`Inspect ${activePhotos[0].title}`}
                >
                  <img
                    src={activePhotos[0].src}
                    alt={activePhotos[0].alt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </button>
              )}

              <div className="p-7 sm:p-8 space-y-4">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C8A26A]">
                  {selected.data.municipality}
                </p>

                <h3 className="font-editorial text-3xl sm:text-4xl font-light text-[#F4F0E8] leading-[1.05]">
                  {selected.data.name}
                </h3>

                <p className="text-[11px] tracking-[0.16em] text-[#5E5C57]">
                  {selected.data.dms}
                </p>

                {selected.kind === 'community' ? (
                  <>
                    <p className="text-sm text-[#F4F0E8]/82 leading-[1.8] pt-2">
                      {selected.data.geographicalDescription}
                    </p>
                    <p className="text-xs text-[#8E8B84] italic leading-relaxed">
                      {selected.data.municipalityNote}
                    </p>
                    <div className="pt-4 hairline-t space-y-1.5 text-xs text-[#8E8B84]">
                      {selected.data.landmarks.slice(0, 3).map((l) => (
                        <div key={l}>— {l}</div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-sm text-[#F4F0E8]/82 leading-[1.8] pt-2">
                      {selected.data.description}
                    </p>
                    <p className="text-xs text-[#8E8B84] italic leading-relaxed">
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
                        className="aspect-[16/10] overflow-hidden bg-[#141416] cursor-zoom-in"
                        data-cursor="VIEW"
                      >
                        <img
                          src={p.src}
                          alt={p.alt}
                          className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {selected.kind === 'community' && (
              <div className="px-7 sm:px-8 py-5 hairline-t">
                <button
                  type="button"
                  onClick={() => onOpenCommunityDossier(selected.data.id)}
                  className="text-[11px] uppercase tracking-[0.24em] text-[#C8A26A] hover:text-[#F4F0E8] transition-colors cursor-pointer"
                >
                  Open Full Community Monograph →
                </button>
              </div>
            )}
          </aside>
        </div>

        {/* Clean Minimal Jump Strip Below Map */}
        <div className="mt-8 pt-6 hairline-t flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-6 shrink-0">
            <button
              type="button"
              onClick={() => setListTab('communities')}
              className={`pb-1 text-[11px] uppercase tracking-[0.2em] border-b transition-colors cursor-pointer ${
                listTab === 'communities'
                  ? 'text-[#F4F0E8] border-[#C8A26A]'
                  : 'text-[#5E5C57] border-transparent hover:text-[#F4F0E8]'
              }`}
            >
              26 Communities
            </button>
            <button
              type="button"
              onClick={() => setListTab('settlements')}
              className={`pb-1 text-[11px] uppercase tracking-[0.2em] border-b transition-colors cursor-pointer ${
                listTab === 'settlements'
                  ? 'text-[#F4F0E8] border-[#C8A26A]'
                  : 'text-[#5E5C57] border-transparent hover:text-[#F4F0E8]'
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
                    className={`font-editorial text-base transition-colors cursor-pointer ${
                      selected.data.id === c.id
                        ? 'text-[#C8A26A] italic underline underline-offset-4'
                        : 'text-[#8E8B84] hover:text-[#F4F0E8]'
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
                    className={`text-xs transition-colors cursor-pointer ${
                      selected.data.id === s.id
                        ? 'text-[#C8A26A] underline underline-offset-4'
                        : 'text-[#8E8B84] hover:text-[#F4F0E8]'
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
