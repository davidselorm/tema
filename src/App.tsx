import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/ui/Preloader';
import { NavigationHUD } from './components/ui/NavigationHUD';
import { PhotoLightbox } from './components/ui/PhotoLightbox';
import { HeroSection } from './components/sections/HeroSection';
import { CinematicChapterSection } from './components/sections/CinematicChapterSection';
import { CommunitiesExplorerSection } from './components/communities/CommunitiesExplorerSection';
import { AssociatedSettlementsSection } from './components/communities/AssociatedSettlementsSection';
import { Interactive3DTemaMap } from './components/map/Interactive3DTemaMap';
import { PhotographicGallerySection } from './components/sections/PhotographicGallerySection';
import { AboutFooter, FinaleBanner } from './components/sections/FinaleAndAboutSection';
import { CHAPTERS_10, type CinematicChapter } from './data/chapters10';
import type { ArchivePhoto } from './data/mediaArchive';
import type { CommunityRecord } from './data/communities26';
import type { AssociatedSettlement } from './data/associatedSettlements';
import {
  experienceState,
  setActiveChapterIndex,
  subscribeActiveChapter,
  type CameraFocusOverride,
  type MapVisualStyle,
} from './state/experienceStore';

gsap.registerPlugin(ScrollTrigger);

const TemaSatelliteStage = lazy(() => import('./components/map/TemaSatelliteStage'));

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeChapterIndex, setLocalChapter] = useState(0);
  const [visualStyle, setVisualStyle] = useState<MapVisualStyle>('satellite');
  const [lowPowerMode, setLowPowerMode] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [inspectedPhoto, setInspectedPhoto] = useState<ArchivePhoto | null>(null);
  const [selectedCommunityId, setSelectedCommunityId] = useState<string | null>(null);
  const [cameraOverride, setCameraOverride] = useState<CameraFocusOverride | null>(null);
  const [inspectOverlayMode, setInspectOverlayMode] = useState(false);
  const [mapFocusTarget, setMapFocusTarget] = useState<{
    lng: number;
    lat: number;
    id: string;
  } | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const scrollyTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => subscribeActiveChapter((idx) => setLocalChapter(idx)), []);

  // Lock background smooth scroll when a full-screen modal (Community Dossier or Lightbox) is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedCommunityId || inspectedPhoto) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedCommunityId, inspectedPhoto]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    experienceState.reducedMotion = reduced;

    const lenis = new Lenis({
      duration: reduced ? 0.01 : 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reduced,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    const onScroll = ({ scroll, velocity }: { scroll: number; velocity: number }) => {
      ScrollTrigger.update();
      experienceState.scrollVelocity = velocity;

      const track = scrollyTrackRef.current;
      if (track) {
        const total = Math.max(1, track.offsetHeight - window.innerHeight * 0.5);
        experienceState.scrollProgress = Math.max(0, Math.min(1, scroll / total));
      }
    };

    lenis.on('scroll', onScroll);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    // Chapter index tracking via ScrollTrigger across Hero + 10 Chapters + Interactive 3D Map
    const stopIds = ['hero', ...CHAPTERS_10.map((c) => c.id), 'interactive-3d-map'];
    const triggers: ScrollTrigger[] = [];

    stopIds.forEach((id, idx) => {
      const el = document.getElementById(id);
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: 'top 52%',
          end: 'bottom 48%',
          onEnter: () => setActiveChapterIndex(idx),
          onEnterBack: () => setActiveChapterIndex(idx),
        }),
      );
    });

    return () => {
      triggers.forEach((t) => t.kill());
      gsap.ticker.remove(ticker);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Independent Escape listener for live 3D aerial focus overlay (avoids restarting Lenis)
  useEffect(() => {
    if (!inspectOverlayMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        experienceState.override = null;
        setCameraOverride(null);
        setInspectOverlayMode(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inspectOverlayMode]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.4 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const clearOverride = useCallback(() => {
    experienceState.override = null;
    setCameraOverride(null);
    setInspectOverlayMode(false);
  }, []);

  const handleOrbitChapter3D = useCallback(
    (chapter: CinematicChapter) => {
      const ov: CameraFocusOverride = {
        active: true,
        pose: {
          ...chapter.cameraPose,
          zoom: Math.min(16.2, chapter.cameraPose.zoom + 0.6),
          pitch: 66,
        },
        label: `${chapter.number} · ${chapter.title}`,
      };
      experienceState.override = ov;
      setCameraOverride(ov);
      setInspectOverlayMode(true);
      if (lowPowerMode && webglSupported) setLowPowerMode(false);
    },
    [lowPowerMode, webglSupported],
  );

  const handleFlyMain3DMapToCommunity = useCallback(
    (comm: CommunityRecord) => {
      setMapFocusTarget({ lng: comm.lng, lat: comm.lat, id: comm.id });
      scrollToSection('interactive-3d-map');
    },
    [scrollToSection],
  );

  const handleFlyMain3DMapToSettlement = useCallback(
    (settlement: AssociatedSettlement) => {
      setMapFocusTarget({ lng: settlement.lng, lat: settlement.lat, id: settlement.id });
      scrollToSection('interactive-3d-map');
    },
    [scrollToSection],
  );

  // Split 10 chapters so Chapters 01–05 lead straight into the 26 Communities Explorer,
  // followed by Associated Settlements, Chapters 06–10, Interactive 3D Map, Gallery & Finale.
  const firstHalfChapters = CHAPTERS_10.slice(0, 5);
  const secondHalfChapters = CHAPTERS_10.slice(5);

  return (
    <div className="relative min-h-screen bg-[#080D12] text-[#F5F4EF]">
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      {/* Fixed Real-Time 3D Satellite & OSM Buildings Flight Stage */}
      <Suspense fallback={<div className="fixed inset-0 z-0 bg-[#080D12]" aria-hidden="true" />}>
        <TemaSatelliteStage
          activeChapterIndex={activeChapterIndex}
          visualStyle={visualStyle}
          lowPowerMode={lowPowerMode}
          onWebGLStatus={setWebglSupported}
        />
      </Suspense>

      <div className="film-grain" aria-hidden="true" />

      <NavigationHUD
        activeChapterIndex={activeChapterIndex}
        visualStyle={visualStyle}
        lowPowerMode={lowPowerMode}
        webglSupported={webglSupported}
        onChangeVisualStyle={setVisualStyle}
        onToggleLowPower={() => setLowPowerMode((v) => !v)}
        onNavigateTo={scrollToSection}
        activeOverride={cameraOverride}
        onClearOverride={clearOverride}
      />

      {/* Foreground Scrollytelling Content — parts cleanly during live 3D aerial inspection */}
      <main
        className={`relative z-10 transition-opacity duration-500 ${
          inspectOverlayMode ? 'opacity-0 pointer-events-none select-none' : 'opacity-100'
        }`}
      >
        <div ref={scrollyTrackRef}>
          {/* Grand Hero Arrival */}
          <HeroSection
            ready={preloaderDone}
            onBeginJourney={() => scrollToSection('chapter-01')}
            onExploreCommunities={() => scrollToSection('communities-26')}
            onExploreMap={() => scrollToSection('interactive-3d-map')}
            onInspectPhoto={setInspectedPhoto}
          />

          {/* Chapters 01 -> 05: Intro, Origin, Harbour, Industrial City, The 26 Communities */}
          {firstHalfChapters.map((chapter) => (
            <CinematicChapterSection
              key={chapter.id}
              chapter={chapter}
              onInspectPhoto={setInspectedPhoto}
              onOrbitChapter3D={webglSupported ? handleOrbitChapter3D : undefined}
            />
          ))}

          {/* Dedicated Interactive Exploration for ALL 26 Planned Communities (1–26) */}
          <CommunitiesExplorerSection
            selectedCommunityId={selectedCommunityId}
            onSelectCommunityId={setSelectedCommunityId}
            onInspectPhoto={setInspectedPhoto}
            onFlyMain3DMap={handleFlyMain3DMapToCommunity}
          />

          {/* Clearly Separated Associated Settlements, Harbours & Industrial Belts */}
          <AssociatedSettlementsSection
            onInspectPhoto={setInspectedPhoto}
            onFly3DSettlement={handleFlyMain3DMapToSettlement}
          />

          {/* Chapters 06 -> 10: The People, Coastline, Culture & Heritage, Education & Dev, The Future */}
          {secondHalfChapters.map((chapter) => (
            <CinematicChapterSection
              key={chapter.id}
              chapter={chapter}
              onInspectPhoto={setInspectedPhoto}
              onOrbitChapter3D={webglSupported ? handleOrbitChapter3D : undefined}
            />
          ))}

          {/* Closing Aerial Statement ("GHANA BIG. TEMA BIGGER.") */}
          <FinaleBanner
            onBackToTop={() => scrollToSection('hero')}
            onExploreMap={() => scrollToSection('interactive-3d-map')}
          />
        </div>

        {/* Full Interactive 3D MapLibre Explorer */}
        <Interactive3DTemaMap
          externalFocus={mapFocusTarget}
          onInspectPhoto={setInspectedPhoto}
          onOpenCommunityDossier={(id) => setSelectedCommunityId(id)}
        />

        {/* Complete High-Resolution Curated Photographic Gallery */}
        <PhotographicGallerySection onInspectPhoto={setInspectedPhoto} />

        {/* Dedicated About & Archival Colophon Footer */}
        <AboutFooter onBackToTop={() => scrollToSection('hero')} />
      </main>

      <PhotoLightbox
        photo={inspectedPhoto}
        onClose={() => setInspectedPhoto(null)}
      />
    </div>
  );
}

export default App;
