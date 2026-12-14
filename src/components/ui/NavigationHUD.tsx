import { useEffect, useState } from 'react';
import { Compass, Globe, Layers, Menu, Satellite, X } from 'lucide-react';
import { CHAPTERS_10 } from '../../data/chapters10';
import {
  experienceState,
  type CameraFocusOverride,
  type MapVisualStyle,
} from '../../state/experienceStore';
import { formatCoordinateDMS } from '../../lib/geo';

interface NavigationHUDProps {
  activeChapterIndex: number;
  visualStyle: MapVisualStyle;
  lowPowerMode: boolean;
  webglSupported: boolean;
  onChangeVisualStyle: (style: MapVisualStyle) => void;
  onToggleLowPower: () => void;
  onNavigateTo: (targetId: string) => void;
  activeOverride: CameraFocusOverride | null;
  onClearOverride: () => void;
}

const PRIMARY_NAV = [
  { label: 'HOME', targetId: 'hero' },
  { label: 'EXPLORE TEMA', targetId: 'interactive-3d-map' },
  { label: 'THE 26 COMMUNITIES', targetId: 'communities-26' },
  { label: 'HISTORY', targetId: 'chapter-02' },
  { label: 'LANDMARKS', targetId: 'associated-settlements' },
  { label: 'GALLERY', targetId: 'gallery' },
  { label: 'ABOUT', targetId: 'about' },
];

const CHAPTER_RAIL = [
  { id: 'hero', code: '00', label: 'Arrival' },
  ...CHAPTERS_10.map((c) => ({ id: c.id, code: c.number, label: c.shortTitle })),
  { id: 'interactive-3d-map', code: '3D', label: '3D Map' },
];

export function NavigationHUD({
  activeChapterIndex,
  visualStyle,
  lowPowerMode,
  webglSupported,
  onChangeVisualStyle,
  onToggleLowPower,
  onNavigateTo,
  activeOverride,
  onClearOverride,
}: NavigationHUDProps) {
  const [telemetry, setTelemetry] = useState({
    dms: "05°38'34\"N · 00°00'03\"E",
    alt: 5200,
    hdg: 346,
    pitch: 32,
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Throttled 4Hz telemetry poll from transient state
  useEffect(() => {
    const id = window.setInterval(() => {
      setTelemetry({
        dms: formatCoordinateDMS(experienceState.cameraLat, experienceState.cameraLng),
        alt: experienceState.altitudeMeters,
        hdg: experienceState.bearing,
        pitch: experienceState.pitch,
      });
    }, 240);
    return () => window.clearInterval(id);
  }, []);

  const jump = (targetId: string) => {
    setDrawerOpen(false);
    onClearOverride();
    onNavigateTo(targetId);
  };

  return (
    <>
      {/* Top Editorial Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-30 bg-gradient-to-b from-[#080D12]/92 via-[#080D12]/65 to-transparent">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => jump('hero')}
            className="flex items-center gap-3 group cursor-pointer shrink-0"
          >
            <span className="w-2 h-2 rounded-full bg-[#54D6E8] animate-meridian-pulse" />
            <div className="text-left leading-none">
              <span className="font-display font-extrabold text-xs sm:text-sm tracking-[0.18em] text-[#F5F4EF] block">
                TEMA BIGGER
              </span>
              <span className="font-mono-telemetry text-[9px] tracking-[0.2em] text-[#54D6E8] hidden sm:block mt-0.5">
                0°00′E · GHANA
              </span>
            </div>
          </button>

          {/* Primary Desktop Editorial Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6 px-5 py-2 glass-subtle rounded-sm"
          >
            {PRIMARY_NAV.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => jump(item.targetId)}
                className="font-mono-telemetry text-[10px] tracking-[0.18em] text-[#CBD5DC] hover:text-[#54D6E8] transition-colors cursor-pointer whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls: Live 3D View Mode Switcher + Telemetry + Mobile/Index Drawer */}
          <div className="flex items-center gap-2">
            {/* Compact Coordinate Pill on Large Screens */}
            <div className="hidden 2xl:flex items-center gap-2.5 px-3 py-2 glass-subtle rounded-sm font-mono-telemetry text-[10px] tracking-[0.14em] text-[#929DA6]">
              <Compass className="w-3.5 h-3.5 text-[#54D6E8]" />
              <span className="text-[#F5F4EF]">{telemetry.dms}</span>
              <span className="text-[#F5F4EF]/20">|</span>
              <span>ALT {telemetry.alt.toLocaleString()}M</span>
            </div>

            {/* Satellite 3D / Architectural 3D / Lite Mode Toggle */}
            {webglSupported && (
              <div className="hidden md:flex items-center glass-subtle rounded-sm p-0.5">
                <button
                  type="button"
                  onClick={() => {
                    if (lowPowerMode) onToggleLowPower();
                    onChangeVisualStyle('satellite');
                  }}
                  title="Real High-Resolution Satellite + 3D Buildings"
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 font-mono-telemetry text-[9px] tracking-[0.15em] uppercase transition-colors cursor-pointer ${
                    !lowPowerMode && visualStyle === 'satellite'
                      ? 'bg-[#54D6E8] text-[#080D12] font-semibold'
                      : 'text-[#929DA6] hover:text-[#F5F4EF]'
                  }`}
                >
                  <Satellite className="w-3 h-3" />
                  <span>SATELLITE</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (lowPowerMode) onToggleLowPower();
                    onChangeVisualStyle('architectural');
                  }}
                  title="Deep Midnight 3D Architectural Vector & OSM Buildings"
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 font-mono-telemetry text-[9px] tracking-[0.15em] uppercase transition-colors cursor-pointer ${
                    !lowPowerMode && visualStyle === 'architectural'
                      ? 'bg-[#54D6E8] text-[#080D12] font-semibold'
                      : 'text-[#929DA6] hover:text-[#F5F4EF]'
                  }`}
                >
                  <Globe className="w-3 h-3" />
                  <span>3D VECTOR</span>
                </button>
                <button
                  type="button"
                  onClick={onToggleLowPower}
                  title="Switch to Lightweight Photographic Fallback Mode"
                  className={`flex items-center gap-1 px-2 py-1.5 font-mono-telemetry text-[9px] tracking-[0.15em] uppercase transition-colors cursor-pointer ${
                    lowPowerMode
                      ? 'bg-[#E5A94C] text-[#080D12] font-semibold'
                      : 'text-[#929DA6] hover:text-[#F5F4EF]'
                  }`}
                >
                  <Layers className="w-3 h-3" />
                  <span>LITE</span>
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="flex items-center gap-2 px-3.5 py-2 glass-subtle rounded-sm border-[#54D6E8]/30 font-mono-telemetry text-[10px] tracking-[0.18em] text-[#F5F4EF] hover:border-[#54D6E8] transition-colors cursor-pointer"
              aria-label="Open full navigation & chapter directory"
            >
              <Menu className="w-4 h-4 text-[#54D6E8]" />
              <span className="hidden sm:inline">CHAPTERS</span>
            </button>
          </div>
        </div>
      </header>

      {/* Persistent Right-Edge 10-Chapter Progress Rail */}
      <nav
        aria-label="Chapter progress indicator"
        className="fixed right-3 xl:right-6 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-end gap-2"
      >
        {CHAPTER_RAIL.map((stop, idx) => {
          const isActive = activeChapterIndex === idx;
          return (
            <button
              key={stop.id}
              type="button"
              onClick={() => jump(stop.id)}
              className="group flex items-center gap-2.5 py-0.5 cursor-pointer"
              aria-current={isActive ? 'step' : undefined}
            >
              <span
                className={`font-mono-telemetry text-[9px] tracking-[0.18em] uppercase transition-all duration-300 ${
                  isActive
                    ? 'opacity-100 text-[#54D6E8] translate-x-0'
                    : 'opacity-0 group-hover:opacity-90 text-[#CBD5DC] translate-x-1 group-hover:translate-x-0'
                }`}
              >
                {stop.code} · {stop.label}
              </span>
              <span
                className={`block transition-all duration-300 rounded-full ${
                  isActive
                    ? 'w-7 h-1 bg-[#54D6E8] shadow-[0_0_10px_#54D6E8]'
                    : 'w-2 h-1 bg-[#F5F4EF]/25 group-hover:w-4 group-hover:bg-[#F5F4EF]/70'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Active Full-Viewport 3D Aerial Focus Banner */}
      {activeOverride?.active && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 px-4 max-w-full">
          <div className="glass-editorial px-4 sm:px-5 py-3 rounded-sm border-[#54D6E8]/55 flex flex-wrap items-center justify-center gap-4 shadow-2xl">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#54D6E8] animate-meridian-pulse" />
              <span className="font-mono-telemetry text-[11px] tracking-[0.15em] text-[#F5F4EF]">
                3D AERIAL VIEW: {activeOverride.label.toUpperCase()}
              </span>
            </div>
            <button
              type="button"
              onClick={onClearOverride}
              className="px-3.5 py-1.5 bg-[#54D6E8] text-[#080D12] font-mono-telemetry text-[10px] font-semibold tracking-[0.16em] uppercase hover:bg-[#7ae2f0] transition-colors cursor-pointer"
            >
              Return to Story · ESC
            </button>
          </div>
        </div>
      )}

      {/* Full-Screen Editorial Navigation & 10-Chapter Index Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-[#080D12]/96 backdrop-blur-2xl overflow-y-auto px-6 sm:px-12 py-8 flex flex-col justify-between">
          <div className="max-w-6xl w-full mx-auto flex items-center justify-between border-b border-[#F5F4EF]/12 pb-5">
            <div>
              <div className="font-display font-extrabold text-lg tracking-[0.14em] text-[#F5F4EF]">
                GHANA BIG. <span className="text-[#54D6E8]">TEMA BIGGER.</span>
              </div>
              <div className="font-mono-telemetry text-[10px] tracking-[0.2em] text-[#929DA6] mt-0.5">
                {telemetry.dms} · ALT {telemetry.alt.toLocaleString()}M · PITCH {telemetry.pitch}°
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="flex items-center gap-2 px-3.5 py-2 border border-[#F5F4EF]/20 font-mono-telemetry text-xs tracking-[0.16em] text-[#F5F4EF] hover:border-[#54D6E8] cursor-pointer"
            >
              <span>CLOSE</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Primary Sections Strip */}
          <div className="max-w-6xl w-full mx-auto my-8">
            <div className="font-mono-telemetry text-[10px] tracking-[0.26em] text-[#54D6E8] uppercase mb-4">
              PRIMARY DESTINATIONS
            </div>
            <div className="flex flex-wrap gap-2.5">
              {PRIMARY_NAV.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => jump(item.targetId)}
                  className="px-4 py-2.5 border border-[#F5F4EF]/15 bg-[#101C27]/60 hover:border-[#54D6E8] hover:text-[#54D6E8] font-mono-telemetry text-xs tracking-[0.16em] text-[#F5F4EF] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* 10 Documentary Chapters Directory */}
          <div className="max-w-6xl w-full mx-auto mb-8">
            <div className="font-mono-telemetry text-[10px] tracking-[0.26em] text-[#54D6E8] uppercase mb-4">
              THE TEN DOCUMENTARY CHAPTERS
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3">
              {CHAPTERS_10.map((ch, idx) => {
                const isActive = activeChapterIndex === idx + 1;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => jump(ch.id)}
                    className="group text-left py-3 border-b border-[#F5F4EF]/10 hover:border-[#54D6E8]/60 flex items-baseline justify-between gap-4 cursor-pointer"
                  >
                    <div>
                      <span className="font-mono-telemetry text-[10px] tracking-[0.22em] text-[#54D6E8] mr-3">
                        {ch.number}
                      </span>
                      <span
                        className={`font-display text-lg sm:text-2xl font-bold tracking-tight transition-colors ${
                          isActive
                            ? 'text-[#54D6E8]'
                            : 'text-[#F5F4EF] group-hover:text-[#54D6E8]'
                        }`}
                      >
                        {ch.title}
                      </span>
                      <p className="text-xs text-[#929DA6] mt-0.5 pl-8">{ch.subtitle}</p>
                    </div>
                    <span className="font-mono-telemetry text-[10px] tracking-[0.18em] text-[#929DA6] group-hover:text-[#F5F4EF] shrink-0">
                      FLY →
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile 3D Engine Mode Switcher */}
          <div className="max-w-6xl w-full mx-auto pt-5 border-t border-[#F5F4EF]/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#929DA6]">
            <span>Real Esri Satellite Aerial + OpenStreetMap 3D Buildings + Verified Archives</span>
            {webglSupported && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (lowPowerMode) onToggleLowPower();
                    onChangeVisualStyle('satellite');
                  }}
                  className={`px-3 py-1.5 border font-mono-telemetry text-[10px] tracking-[0.14em] cursor-pointer ${
                    !lowPowerMode && visualStyle === 'satellite'
                      ? 'border-[#54D6E8] text-[#54D6E8]'
                      : 'border-[#F5F4EF]/15 text-[#929DA6]'
                  }`}
                >
                  SATELLITE 3D
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (lowPowerMode) onToggleLowPower();
                    onChangeVisualStyle('architectural');
                  }}
                  className={`px-3 py-1.5 border font-mono-telemetry text-[10px] tracking-[0.14em] cursor-pointer ${
                    !lowPowerMode && visualStyle === 'architectural'
                      ? 'border-[#54D6E8] text-[#54D6E8]'
                      : 'border-[#F5F4EF]/15 text-[#929DA6]'
                  }`}
                >
                  3D VECTOR
                </button>
                <button
                  type="button"
                  onClick={onToggleLowPower}
                  className={`px-3 py-1.5 border font-mono-telemetry text-[10px] tracking-[0.14em] cursor-pointer ${
                    lowPowerMode
                      ? 'border-[#E5A94C] text-[#E5A94C]'
                      : 'border-[#F5F4EF]/15 text-[#929DA6]'
                  }`}
                >
                  LITE MODE
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
