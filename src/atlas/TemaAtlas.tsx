import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Compass,
  Layers,
  Minus,
  PanelLeftOpen,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { COMMUNITIES_REGISTRY } from '@/data/communities/communities.registry';
import { GEO_LOCATIONS_REGISTRY } from '@/data/geography/locations.registry';
import { TEMA_POIS_REGISTRY, type PoiCategory } from '@/data/geography/pois.registry';
import { TEMA_TOWNS_REGISTRY } from '@/data/geography/towns.registry';
import { AtlasMap, type AtlasMapHandle } from './AtlasMap';
import { AtlasDirectory } from './AtlasDirectory';
import { AtlasInspector } from './AtlasInspector';
import {
  BASEMAP_OPTIONS,
  INITIAL_CAMERA,
  type AtlasLayers,
  type AtlasSelection,
  type BasemapId,
  type CameraTelemetry,
} from './atlasConfig';

function formatAccraTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Africa/Accra',
    }).format(new Date());
  } catch {
    return '00:00';
  }
}

export function TemaAtlas() {
  const mapHandleRef = useRef<AtlasMapHandle>(null);

  const [basemap, setBasemap] = useState<BasemapId>('liberty');
  const [directoryOpen, setDirectoryOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true,
  );
  const [layers, setLayers] = useState<AtlasLayers>({
    towns: true,
    districts: true,
    landmarks: true,
    pois: true,
    meridian: true,
  });
  const [poiCategoryFilter, setPoiCategoryFilter] = useState<PoiCategory | 'all'>('all');
  const [selection, setSelection] = useState<AtlasSelection>(null);
  const [is3D, setIs3D] = useState(false);
  const [gmtTime, setGmtTime] = useState(() => formatAccraTime());
  const [telemetry, setTelemetry] = useState<CameraTelemetry>({
    latitude: INITIAL_CAMERA.latitude,
    longitude: INITIAL_CAMERA.longitude,
    zoom: INITIAL_CAMERA.zoom,
    bearing: INITIAL_CAMERA.bearing,
    pitch: INITIAL_CAMERA.pitch,
  });

  const activeBasemap = useMemo(
    () => BASEMAP_OPTIONS.find((b) => b.id === basemap) ?? BASEMAP_OPTIONS[0],
    [basemap],
  );
  const isLight = activeBasemap.theme === 'light';

  useEffect(() => {
    document.title = 'TEMA ATLAS — Meridian 0°';
    const id = window.setInterval(() => setGmtTime(formatAccraTime()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const handleSelectTown = useCallback((townId: string) => {
    const town = TEMA_TOWNS_REGISTRY.find((t) => t.id === townId);
    if (!town) return;
    setSelection({ kind: 'town', item: town });
    mapHandleRef.current?.flyTo(town.coordinates.longitude, town.coordinates.latitude, 13.6, 42);
    setIs3D(true);
  }, []);

  const handleSelectCommunity = useCallback((communityNumber: number) => {
    const profile = COMMUNITIES_REGISTRY.find((c) => c.number === communityNumber);
    if (!profile) return;
    setSelection({ kind: 'community', item: profile });
    if (profile.coordinates) {
      mapHandleRef.current?.flyTo(
        profile.coordinates.longitude,
        profile.coordinates.latitude,
        14.2,
        45,
      );
      setIs3D(true);
    }
  }, []);

  const handleSelectLandmark = useCallback((landmarkId: string) => {
    const loc = GEO_LOCATIONS_REGISTRY.find((item) => item.id === landmarkId);
    if (!loc) return;
    setSelection({ kind: 'landmark', item: loc });
    if (loc.coordinates) {
      mapHandleRef.current?.flyTo(loc.coordinates.longitude, loc.coordinates.latitude, 14.2, 50);
      setIs3D(true);
    }
  }, []);

  const handleSelectPoi = useCallback((poiId: string) => {
    const poi = TEMA_POIS_REGISTRY.find((item) => item.id === poiId);
    if (!poi) return;
    setSelection({ kind: 'poi', item: poi });
    mapHandleRef.current?.flyTo(poi.coordinates.longitude, poi.coordinates.latitude, 15.2, 48);
    setIs3D(true);
  }, []);

  const handleResetOverview = useCallback(() => {
    setSelection(null);
    setIs3D(false);
    mapHandleRef.current?.resetOverview();
  }, []);

  const handleToggle3D = useCallback(() => {
    setIs3D((prev) => {
      const next = !prev;
      mapHandleRef.current?.setPitch(next ? 52 : 0);
      return next;
    });
  }, []);

  const handleRecenterSelection = useCallback(() => {
    const coords = selection?.item.coordinates;
    if (coords) {
      mapHandleRef.current?.flyTo(coords.longitude, coords.latitude, 15.0, is3D ? 50 : 0);
    }
  }, [selection, is3D]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      if (event.key === 'Escape') setSelection(null);
      if (event.key === 'r' || event.key === 'R') handleResetOverview();
      if (event.key === '3') handleToggle3D();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleResetOverview, handleToggle3D]);

  const pillSurface = isLight
    ? 'border-[#141210]/14 bg-[#F4EFE6]/90 text-[#141210]'
    : 'border-[#F4EFE6]/14 bg-[#0D0C0A]/82 text-[#F4EFE6]';
  const mutedText = isLight ? 'text-[#6E675C]' : 'text-[#F4EFE6]/55';

  return (
    <main className="relative h-[100dvh] w-screen overflow-hidden bg-[#F4EFE6] select-none">
      {/* Fullscreen MapLibre Canvas */}
      <AtlasMap
        ref={mapHandleRef}
        basemap={basemap}
        layers={layers}
        poiCategoryFilter={poiCategoryFilter}
        selection={selection}
        onSelectTown={handleSelectTown}
        onSelectCommunity={handleSelectCommunity}
        onSelectLandmark={handleSelectLandmark}
        onSelectPoi={handleSelectPoi}
        onTelemetryChange={setTelemetry}
      />

      {/* Collapsed Directory Re-open Button */}
      {!directoryOpen && (
        <button
          type="button"
          onClick={() => setDirectoryOpen(true)}
          className={`absolute left-3 top-3 z-20 inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-mono-ed text-[10px] uppercase tracking-[0.18em] shadow-lg backdrop-blur-xl transition-colors sm:left-4 sm:top-4 ${pillSurface}`}
        >
          <PanelLeftOpen className="h-3.5 w-3.5 text-[#C85A32]" />
          <span>Tema Atlas</span>
        </button>
      )}

      {/* Left Directory Drawer */}
      <AtlasDirectory
        isLight={isLight}
        isOpen={directoryOpen}
        onClose={() => setDirectoryOpen(false)}
        poiCategoryFilter={poiCategoryFilter}
        onChangePoiCategory={(cat) => {
          setPoiCategoryFilter(cat);
          if (!layers.pois) setLayers((prev) => ({ ...prev, pois: true }));
        }}
        selection={selection}
        onSelectTown={handleSelectTown}
        onSelectCommunity={handleSelectCommunity}
        onSelectLandmark={handleSelectLandmark}
        onSelectPoi={handleSelectPoi}
      />

      {/* Top-Right Floating Basemap & Layer Strip */}
      <div className="absolute right-3 top-3 z-20 flex flex-wrap items-center justify-end gap-2 sm:right-4 sm:top-4">
        {/* Layer Toggles */}
        <div
          className={`hidden items-center gap-1 rounded-full border p-1 shadow-lg backdrop-blur-xl xl:flex ${pillSurface}`}
          role="group"
          aria-label="Toggle map layers"
        >
          <span className={`px-2 ${mutedText}`} aria-hidden="true">
            <Layers className="h-3.5 w-3.5" />
          </span>
          {(
            [
              { key: 'pois', label: 'Places' },
              { key: 'towns', label: 'Towns' },
              { key: 'districts', label: 'Districts' },
              { key: 'landmarks', label: 'Key' },
              { key: 'meridian', label: '0° Line' },
            ] as const
          ).map((item) => {
            const on = layers[item.key];
            return (
              <button
                key={item.key}
                type="button"
                aria-pressed={on}
                onClick={() =>
                  setLayers((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                }
                className={`cursor-pointer rounded-full px-2.5 py-1 font-mono-ed text-[9px] uppercase tracking-[0.14em] transition-colors ${
                  on
                    ? isLight
                      ? 'bg-[#141210] text-[#F4EFE6]'
                      : 'bg-[#D4A359] text-[#0D0C0A]'
                    : mutedText
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Basemap Switcher */}
        <div
          className={`flex items-center gap-0.5 rounded-full border p-1 shadow-lg backdrop-blur-xl ${pillSurface}`}
          role="group"
          aria-label="Switch basemap style"
        >
          {BASEMAP_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-pressed={basemap === opt.id}
              onClick={() => setBasemap(opt.id)}
              className={`cursor-pointer rounded-full px-3 py-1 font-mono-ed text-[9px] uppercase tracking-[0.16em] transition-colors ${
                basemap === opt.id
                  ? isLight
                    ? 'bg-[#C85A32] text-[#F4EFE6]'
                    : 'bg-[#F4EFE6] text-[#0D0C0A]'
                  : mutedText
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Right Selection Inspector */}
      <AtlasInspector
        isLight={isLight}
        selection={selection}
        onClose={() => setSelection(null)}
        onSelectCommunity={handleSelectCommunity}
        onRecenterSelection={handleRecenterSelection}
      />

      {/* Bottom-Right Tactile Camera Controls */}
      <div
        className={`absolute bottom-14 right-3 z-20 flex flex-col overflow-hidden rounded-2xl border shadow-xl backdrop-blur-xl sm:bottom-4 sm:right-4 ${pillSurface}`}
      >
        <button
          type="button"
          onClick={() => mapHandleRef.current?.resetNorth()}
          title="Align North"
          aria-label="Align camera north"
          className="flex h-9 w-9 cursor-pointer items-center justify-center border-b border-current/10 transition-colors hover:text-[#C85A32]"
        >
          <Compass
            className="h-4 w-4 transition-transform duration-150"
            style={{ transform: `rotate(${-telemetry.bearing}deg)` }}
          />
        </button>
        <button
          type="button"
          onClick={handleToggle3D}
          title="Toggle 2D / 3D Tilt (3)"
          aria-label="Toggle 3D tilt"
          className={`flex h-9 w-9 cursor-pointer items-center justify-center border-b border-current/10 font-mono-ed text-[9px] font-semibold transition-colors ${
            is3D ? 'text-[#C85A32]' : 'hover:text-[#C85A32]'
          }`}
        >
          {is3D ? '3D' : '2D'}
        </button>
        <button
          type="button"
          onClick={() => mapHandleRef.current?.zoomIn()}
          title="Zoom in"
          aria-label="Zoom in"
          className="flex h-9 w-9 cursor-pointer items-center justify-center border-b border-current/10 transition-colors hover:text-[#C85A32]"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => mapHandleRef.current?.zoomOut()}
          title="Zoom out"
          aria-label="Zoom out"
          className="flex h-9 w-9 cursor-pointer items-center justify-center border-b border-current/10 transition-colors hover:text-[#C85A32]"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={handleResetOverview}
          title="Reset Tema Overview (R)"
          aria-label="Reset Tema overview"
          className="flex h-9 w-9 cursor-pointer items-center justify-center transition-colors hover:text-[#C85A32]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Bottom-Center Live Cartographic Telemetry Bar */}
      <div
        className={`pointer-events-none absolute bottom-3 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-4 rounded-full border px-4 py-1.5 font-mono-ed text-[10px] tracking-[0.12em] shadow-lg backdrop-blur-xl md:flex ${pillSurface}`}
      >
        <span>
          {telemetry.latitude.toFixed(4)}°N · {Math.abs(telemetry.longitude).toFixed(4)}°
          {telemetry.longitude < 0 ? 'W' : 'E'}
        </span>
        <span className={mutedText}>|</span>
        <span className={mutedText}>Z {telemetry.zoom.toFixed(1)}</span>
        <span className={mutedText}>|</span>
        <span className={isLight ? 'text-[#C85A32]' : 'text-[#D4A359]'}>{gmtTime} GMT</span>
      </div>
    </main>
  );
}
