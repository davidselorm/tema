import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Car,
  Compass,
  Footprints,
  Layers,
  LocateFixed,
  Minus,
  PanelLeftOpen,
  Plus,
  RotateCcw,
  Route,
  Ruler,
  Trash2,
  Undo2,
  X,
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
  CAMERA_PRESETS,
  INITIAL_CAMERA,
  computeMeasurePathKm,
  fetchOsrmRoute,
  formatDistance,
  formatDuration,
  resolvePlaceParam,
  selectionToPlaceParam,
  type ActiveRoute,
  type AtlasLayers,
  type AtlasSelection,
  type BasemapId,
  type CameraTelemetry,
  type MeasurePoint,
  type RouteEndpoint,
  type RouteMode,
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
  const [radiusKm, setRadiusKm] = useState<number | null>(null);
  const [routeOrigin, setRouteOrigin] = useState<RouteEndpoint | null>(null);
  const [routeMode, setRouteMode] = useState<RouteMode>('driving');
  const [activeRoute, setActiveRoute] = useState<ActiveRoute | null>(null);
  const [routeLoading, setRouteLoading] = useState(false);
  const [is3D, setIs3D] = useState(false);
  const [measureMode, setMeasureMode] = useState(false);
  const [measurePoints, setMeasurePoints] = useState<MeasurePoint[]>([]);
  const [gpsStatus, setGpsStatus] = useState<string | null>(null);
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
  const measureKm = useMemo(() => computeMeasurePathKm(measurePoints), [measurePoints]);

  useEffect(() => {
    document.title = 'TEMA ATLAS — Meridian 0°';
    const id = window.setInterval(() => setGmtTime(formatAccraTime()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  // Resolve ?place=... deep-link on initial mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const place = params.get('place');
    if (!place) return;
    const resolved = resolvePlaceParam(place);
    if (!resolved) return;
    setSelection(resolved);
    const c = resolved.item.coordinates;
    if (c) {
      window.setTimeout(() => {
        mapHandleRef.current?.flyTo(c.longitude, c.latitude, 14.8, 45);
        setIs3D(true);
      }, 450);
    }
  }, []);

  // Keep URL ?place=... synced with active selection
  useEffect(() => {
    const param = selectionToPlaceParam(selection);
    const url = new URL(window.location.href);
    if (param) {
      url.searchParams.set('place', param);
    } else {
      url.searchParams.delete('place');
    }
    window.history.replaceState({}, '', url.toString());
  }, [selection]);

  const computeAndShowRoute = useCallback(
    async (origin: RouteEndpoint, destination: RouteEndpoint, mode: RouteMode) => {
      setRouteLoading(true);
      const route = await fetchOsrmRoute(origin, destination, mode);
      setActiveRoute(route);
      setRouteLoading(false);
      mapHandleRef.current?.fitCoordinates(route.coordinates);
    },
    [],
  );

  const handleStartRouteFrom = useCallback((endpoint: RouteEndpoint) => {
    setRouteOrigin(endpoint);
    setActiveRoute(null);
  }, []);

  const handleRouteTo = useCallback(
    (destination: RouteEndpoint) => {
      if (!routeOrigin) return;
      void computeAndShowRoute(routeOrigin, destination, routeMode);
    },
    [routeOrigin, routeMode, computeAndShowRoute],
  );

  const handleSwitchRouteMode = useCallback(
    (nextMode: RouteMode) => {
      setRouteMode(nextMode);
      if (activeRoute) {
        void computeAndShowRoute(activeRoute.origin, activeRoute.destination, nextMode);
      }
    },
    [activeRoute, computeAndShowRoute],
  );

  const handleClearRoute = useCallback(() => {
    setRouteOrigin(null);
    setActiveRoute(null);
    setRouteLoading(false);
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
    setRadiusKm(null);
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

  const handleToggleMeasure = useCallback(() => {
    setMeasureMode((prev) => {
      const next = !prev;
      if (!next) setMeasurePoints([]);
      return next;
    });
  }, []);

  const handleAddMeasurePoint = useCallback((pt: MeasurePoint) => {
    setMeasurePoints((prev) => [...prev, pt]);
  }, []);

  const handleLocateMe = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setGpsStatus('Geolocation unavailable in this browser');
      window.setTimeout(() => setGpsStatus(null), 2600);
      return;
    }
    setGpsStatus('Locating…');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsStatus(null);
        mapHandleRef.current?.flyTo(pos.coords.longitude, pos.coords.latitude, 15.0, 42);
      },
      () => {
        setGpsStatus('Location access denied');
        window.setTimeout(() => setGpsStatus(null), 2600);
      },
      { enableHighAccuracy: true, timeout: 8000 },
    );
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
      if (event.key === 'Escape') {
        if (measureMode) {
          setMeasureMode(false);
          setMeasurePoints([]);
        } else if (activeRoute || routeOrigin) {
          handleClearRoute();
        } else {
          setSelection(null);
          setRadiusKm(null);
        }
      }
      if (event.key === 'r' || event.key === 'R') handleResetOverview();
      if (event.key === '3') handleToggle3D();
      if (event.key === 'm' || event.key === 'M') handleToggleMeasure();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    handleResetOverview,
    handleToggle3D,
    handleToggleMeasure,
    handleClearRoute,
    measureMode,
    activeRoute,
    routeOrigin,
  ]);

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
        radiusKm={radiusKm}
        activeRoute={activeRoute}
        is3D={is3D}
        measureMode={measureMode}
        measurePoints={measurePoints}
        onAddMeasurePoint={handleAddMeasurePoint}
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

      {/* Active Road Route HUD Banner */}
      {(routeOrigin || activeRoute) && !measureMode && (
        <div
          className={`absolute left-1/2 top-16 z-30 flex max-w-[92vw] -translate-x-1/2 flex-wrap items-center justify-center gap-2.5 rounded-2xl border px-4 py-2 shadow-xl backdrop-blur-xl sm:top-4 sm:rounded-full ${pillSurface}`}
        >
          <Route className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
          {routeLoading ? (
            <span className="font-mono-ed text-[10px] uppercase tracking-[0.14em]">
              Calculating road route…
            </span>
          ) : activeRoute ? (
            <>
              <span className="font-mono-ed text-[10px] tracking-[0.06em]">
                <strong>{formatDistance(activeRoute.distanceKm)}</strong> ·{' '}
                {formatDuration(activeRoute.durationMin)}
                {activeRoute.isFallback ? ' (direct)' : ''}
              </span>
              <span className={`hidden text-[10px] sm:inline ${mutedText}`}>
                {activeRoute.origin.name} → {activeRoute.destination.name}
              </span>
              <div className="flex items-center gap-1 rounded-full border border-current/15 p-0.5">
                <button
                  type="button"
                  onClick={() => handleSwitchRouteMode('driving')}
                  title="Driving route"
                  aria-label="Driving route"
                  className={`cursor-pointer rounded-full p-1 transition-colors ${
                    routeMode === 'driving' ? 'bg-[#2563EB] text-white' : mutedText
                  }`}
                >
                  <Car className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchRouteMode('foot')}
                  title="Walking route"
                  aria-label="Walking route"
                  className={`cursor-pointer rounded-full p-1 transition-colors ${
                    routeMode === 'foot' ? 'bg-[#2563EB] text-white' : mutedText
                  }`}
                >
                  <Footprints className="h-3 w-3" />
                </button>
              </div>
            </>
          ) : (
            <span className="font-mono-ed text-[10px] uppercase tracking-[0.12em]">
              Origin: {routeOrigin?.name} · Click any destination to route
            </span>
          )}
          <button
            type="button"
            onClick={handleClearRoute}
            title="Clear route (Esc)"
            aria-label="Clear route"
            className="cursor-pointer rounded-full p-1 transition-colors hover:text-[#2563EB]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Active Distance Measure HUD Banner */}
      {measureMode && (
        <div
          className={`absolute left-1/2 top-16 z-30 flex -translate-x-1/2 items-center gap-2.5 rounded-full border px-4 py-2 shadow-xl backdrop-blur-xl sm:top-4 ${pillSurface}`}
        >
          <Ruler className="h-3.5 w-3.5 text-[#E11D48]" />
          <span className="font-mono-ed text-[10px] uppercase tracking-[0.14em]">
            {measurePoints.length < 2
              ? 'Click map points to measure'
              : `${formatDistance(measureKm)} (${measurePoints.length} pts)`}
          </span>
          {measurePoints.length > 0 && (
            <>
              <button
                type="button"
                onClick={() => setMeasurePoints((prev) => prev.slice(0, -1))}
                title="Undo last point"
                aria-label="Undo last point"
                className="cursor-pointer rounded-full p-1 transition-colors hover:text-[#E11D48]"
              >
                <Undo2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setMeasurePoints([])}
                title="Clear measurement"
                aria-label="Clear measurement"
                className="cursor-pointer rounded-full p-1 transition-colors hover:text-[#E11D48]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </>
          )}
          <button
            type="button"
            onClick={handleToggleMeasure}
            title="Exit measure mode (Esc)"
            aria-label="Exit measure mode"
            className="cursor-pointer rounded-full p-1 transition-colors hover:text-[#E11D48]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* GPS Status Toast */}
      {gpsStatus && (
        <div
          className={`absolute bottom-20 left-1/2 z-30 -translate-x-1/2 rounded-full border px-3.5 py-1.5 font-mono-ed text-[10px] uppercase tracking-[0.14em] shadow-lg backdrop-blur-xl ${pillSurface}`}
        >
          {gpsStatus}
        </div>
      )}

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
        radiusKm={radiusKm}
        onChangeRadiusKm={setRadiusKm}
        routeOrigin={routeOrigin}
        onStartRouteFrom={handleStartRouteFrom}
        onRouteTo={handleRouteTo}
        onClose={() => {
          setSelection(null);
          setRadiusKm(null);
        }}
        onSelectTown={handleSelectTown}
        onSelectCommunity={handleSelectCommunity}
        onSelectLandmark={handleSelectLandmark}
        onSelectPoi={handleSelectPoi}
        onRecenterSelection={handleRecenterSelection}
      />

      {/* Bottom-Right Tactile Camera & Tool Controls */}
      <div
        className={`absolute bottom-14 right-3 z-20 flex flex-col overflow-hidden rounded-2xl border shadow-xl backdrop-blur-xl sm:bottom-4 sm:right-4 ${pillSurface}`}
      >
        <button
          type="button"
          onClick={handleLocateMe}
          title="My Location"
          aria-label="Center on my location"
          className="flex h-9 w-9 cursor-pointer items-center justify-center border-b border-current/10 transition-colors hover:text-[#C85A32]"
        >
          <LocateFixed className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={handleToggleMeasure}
          title="Measure Distance (M)"
          aria-label="Toggle distance measurement tool"
          aria-pressed={measureMode}
          className={`flex h-9 w-9 cursor-pointer items-center justify-center border-b border-current/10 transition-colors ${
            measureMode ? 'bg-[#E11D48] text-[#F4EFE6]' : 'hover:text-[#C85A32]'
          }`}
        >
          <Ruler className="h-4 w-4" />
        </button>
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
          title="Toggle 2D / 3D Buildings & Tilt (3)"
          aria-label="Toggle 3D buildings and tilt"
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

      {/* Bottom-Center Quick-Jump Presets + Live Cartographic Telemetry */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 lg:flex">
        <div
          className={`pointer-events-auto flex items-center gap-1 rounded-full border p-1 shadow-lg backdrop-blur-xl ${pillSurface}`}
          role="group"
          aria-label="Quick camera presets"
        >
          {CAMERA_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                setIs3D(preset.pitch > 0);
                mapHandleRef.current?.flyTo(
                  preset.longitude,
                  preset.latitude,
                  preset.zoom,
                  preset.pitch,
                );
              }}
              className={`cursor-pointer rounded-full px-2.5 py-1 font-mono-ed text-[9px] uppercase tracking-[0.12em] transition-colors ${mutedText} hover:bg-current/10 hover:text-current`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div
          className={`flex items-center gap-4 rounded-full border px-4 py-1 font-mono-ed text-[10px] tracking-[0.12em] shadow-lg backdrop-blur-xl ${pillSurface}`}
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
      </div>
    </main>
  );
}
