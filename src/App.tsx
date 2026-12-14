import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/ui/Preloader';
import { CinemaCursor } from './components/ui/CinemaCursor';
import { NavigationHUD } from './components/ui/NavigationHUD';
import { RouteTransitionCurtain } from './components/ui/RouteTransitionCurtain';
import { PhotoLightbox } from './components/ui/PhotoLightbox';
import { AssetDatabaseModal } from './components/ui/AssetDatabaseModal';
import { HeroSection } from './components/sections/HeroSection';
import {
  AerialFlightInterlude,
  type AerialFlightStop,
} from './components/map/AerialFlightInterlude';
import { CinematicChapterSection } from './components/sections/CinematicChapterSection';
import { CommunitiesExplorerSection } from './components/communities/CommunitiesExplorerSection';
import { AssociatedSettlementsSection } from './components/communities/AssociatedSettlementsSection';
import { Interactive3DTemaMap } from './components/map/Interactive3DTemaMap';
import { PhotographicGallerySection } from './components/sections/PhotographicGallerySection';
import { AboutFooter, FinaleBanner } from './components/sections/FinaleAndAboutSection';
import { AERIAL_DESCENT_STOPS, CHAPTERS_10 } from './data/chapters10';
import { MEDIA_ARCHIVE, type ArchivePhoto } from './data/mediaArchive';
import type { CommunityRecord } from './data/communities26';
import type { AssociatedSettlement } from './data/associatedSettlements';
import { experienceState } from './state/experienceStore';
import { useRouter } from './lib/router';

gsap.registerPlugin(ScrollTrigger);

const CommunitiesDirectoryPage = lazy(() =>
  import('./pages/CommunitiesDirectoryPage').then((m) => ({
    default: m.CommunitiesDirectoryPage,
  })),
);
const CommunityDetailPage = lazy(() =>
  import('./pages/CommunityDetailPage').then((m) => ({ default: m.CommunityDetailPage })),
);
const Explore3DPage = lazy(() =>
  import('./pages/Explore3DPage').then((m) => ({ default: m.Explore3DPage })),
);
const LandmarksPage = lazy(() =>
  import('./pages/LandmarksPage').then((m) => ({ default: m.LandmarksPage })),
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage })),
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);

function PageLoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080B10] font-mono-spatial text-[10px] uppercase tracking-[0.36em] text-[#C7A66A]">
      Loading Tema Experience...
    </div>
  );
}

export function App() {
  const { route, isTransitioning, transitionLabel, navigate } = useRouter();
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [lightboxState, setLightboxState] = useState<{
    photo: ArchivePhoto;
    collection?: ArchivePhoto[];
  } | null>(null);
  const [assetDatabaseOpen, setAssetDatabaseOpen] = useState(false);
  const [mapFocusTarget, setMapFocusTarget] = useState<{
    lng: number;
    lat: number;
    id: string;
  } | null>(null);

  const lenisRef = useRef<Lenis | null>(null);

  const horizonFlightStops = useMemo<AerialFlightStop[]>(
    () => [
      {
        id: 'motorway-stack',
        step: '01 / 03',
        title: 'Tema Motorway Stack Interchange',
        subtitle:
          'Ascending above the 2020 multi-tier interchange linking Accra, Ashaiman, and Port of Tema.',
        coords: "05°41'06\"N · 00°00'50\"W · ALT 1.2 KM",
        pose: { lng: -0.0138, lat: 5.6849, zoom: 14.9, pitch: 62, bearing: 38 },
      },
      {
        id: 'industrial-corridor',
        step: '02 / 03',
        title: 'Heavy Industrial & Rail Spine',
        subtitle:
          'Sweeping east across TOR, VALCO, Ghana Free Zones, and the 96.7 km Tema–Mpakadan standard-gauge railway.',
        coords: "05°40'50\"N · 00°01'55\"E · ALT 1.4 KM",
        pose: { lng: 0.024, lat: 5.68, zoom: 14.2, pitch: 60, bearing: 18 },
      },
      {
        id: 'eastern-frontier',
        step: '03 / 03',
        title: 'Communities 25–26 & AfCFTA Horizon',
        subtitle:
          'Rising over TDC’s modern eastern housing frontier toward Kpone, Dawhenya, and Volta Lake.',
        coords: "05°44'12\"N · 00°02'12\"E · ALT 2.6 KM",
        pose: { lng: 0.036, lat: 5.736, zoom: 13.0, pitch: 54, bearing: -10 },
      },
    ],
    [],
  );

  const handleInspectPhoto = useCallback(
    (photo: ArchivePhoto, collection?: ArchivePhoto[]) => {
      setLightboxState({ photo, collection });
    },
    [],
  );

  // Pause Lenis cleanly whenever Lightbox or Asset Database overlay is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (lightboxState || assetDatabaseOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [lightboxState, assetDatabaseOpen]);

  // Lenis Smooth Scroll + GSAP ScrollTrigger Lifecycle (re-binds cleanly per route)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = new Lenis({
      duration: reduced ? 0.01 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reduced,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    let lastPct = -1;
    const onScroll = ({
      progress,
      velocity,
    }: {
      progress: number;
      velocity: number;
    }) => {
      experienceState.scrollProgress = progress;
      experienceState.scrollVelocity = velocity;
      ScrollTrigger.update();
      const rounded = Math.round(progress * 200) / 200;
      if (rounded !== lastPct) {
        lastPct = rounded;
        setScrollProgress(rounded);
      }
    };

    lenis.on('scroll', onScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const triggers: ScrollTrigger[] = [];
    if (route.view === 'home') {
      const stopIds = ['hero', ...CHAPTERS_10.map((c) => c.id), 'interactive-3d-map'];
      stopIds.forEach((id, idx) => {
        const el = document.getElementById(id);
        if (!el) return;
        triggers.push(
          ScrollTrigger.create({
            trigger: el,
            start: 'top 50%',
            end: 'bottom 50%',
            onEnter: () => setActiveChapterIndex(idx),
            onEnterBack: () => setActiveChapterIndex(idx),
          }),
        );
      });
    } else {
      setActiveChapterIndex(0);
    }

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      if (route.view === 'home' && route.section) {
        const target = document.getElementById(route.section);
        if (target) lenis.scrollTo(target, { duration: 1.1 });
      }
    }, 320);

    return () => {
      window.clearTimeout(refreshTimer);
      triggers.forEach((t) => t.kill());
      gsap.ticker.remove(tick);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [route]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.35 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleFlyMain3DMapToCommunity = useCallback(
    (comm: CommunityRecord) => {
      if (route.view === 'home') {
        setMapFocusTarget({ lng: comm.lng, lat: comm.lat, id: comm.id });
        scrollToSection('interactive-3d-map');
      } else {
        navigate(`/explore?focus=${comm.id}`);
      }
    },
    [route.view, scrollToSection, navigate],
  );

  const handleFlyMain3DMapToSettlement = useCallback(
    (settlement: AssociatedSettlement) => {
      if (route.view === 'home') {
        setMapFocusTarget({ lng: settlement.lng, lat: settlement.lat, id: settlement.id });
        scrollToSection('interactive-3d-map');
      } else {
        navigate(`/explore?focus=${settlement.id}`);
      }
    },
    [route.view, scrollToSection, navigate],
  );

  return (
    <div className="relative min-h-screen bg-[#080B10] text-[#F4F1E9]">
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      <CinemaCursor />
      <div className="cinema-grain" aria-hidden="true" />
      <RouteTransitionCurtain active={isTransitioning} label={transitionLabel} />

      <NavigationHUD
        activeChapterIndex={activeChapterIndex}
        scrollProgress={scrollProgress}
        onScrollHomeSection={scrollToSection}
        onOpenAssetDatabase={() => setAssetDatabaseOpen(true)}
      />

      <main className="relative">
        {route.view === 'home' && (
          <>
            {/* ACT I — THREE.JS WEBGL 3D AERIAL DESCENT HERO */}
            <HeroSection
              ready={preloaderDone}
              onBeginDescent={() => scrollToSection('aerial-descent')}
              onOpenExplorer={() => navigate('/explore')}
            />

            {/* ACT II — PINNED 5-STOP LIVE MAPLIBRE 3D SATELLITE FLIGHT ACROSS TEMA */}
            <AerialFlightInterlude
              id="aerial-descent"
              eyebrow="LIVE 3D AERIAL DESCENT · ESRI / MAXAR + 3D BUILDINGS"
              stops={AERIAL_DESCENT_STOPS}
              fallbackPhotoSrc={MEDIA_ARCHIVE.aerialPortTerminal3.src}
              fallbackPhotoAlt={MEDIA_ARCHIVE.aerialPortTerminal3.alt}
              heightClass="h-[340vh]"
              onOpenFullExplorer={() => navigate('/explore')}
            />

            {/* CH 01 — THE GRAND INTRODUCTION */}
            <CinematicChapterSection
              chapter={CHAPTERS_10[0]}
              onInspectPhoto={handleInspectPhoto}
            />

            {/* CH 02 — THE ORIGIN (Warm Ivory · Sticky Split-Screen Parallax Monograph) */}
            <CinematicChapterSection
              chapter={CHAPTERS_10[1]}
              onInspectPhoto={handleInspectPhoto}
            />

            {/* CH 03 — THE HARBOUR (Deep Ocean · Real Three.js 3D Photographic Depth Corridor) */}
            <CinematicChapterSection
              chapter={CHAPTERS_10[2]}
              onInspectPhoto={handleInspectPhoto}
            />

            {/* CH 04 — THE INDUSTRIAL CITY (Deep Ocean · 3D Z-Depth Sticky Stacking Plates) */}
            <CinematicChapterSection
              chapter={CHAPTERS_10[3]}
              onInspectPhoto={handleInspectPhoto}
            />

            {/* CH 05 — THE 26 COMMUNITIES (Warm Ivory · Pinned Horizontal Velocity-Skewed Reel) */}
            <CinematicChapterSection
              chapter={CHAPTERS_10[4]}
              onInspectPhoto={handleInspectPhoto}
            />

            {/* COMPLETE 26-COMMUNITY WARM IVORY ATLAS (Opens Dedicated /communities/community-X Pages) */}
            <CommunitiesExplorerSection
              onOpenCommunityPage={(id) => navigate(`/communities/${id}`)}
              onInspectPhoto={handleInspectPhoto}
              onFlyMain3DMap={handleFlyMain3DMapToCommunity}
              onOpenFullDirectoryPage={() => navigate('/communities')}
            />

            {/* WIDER TEMA & ASSOCIATED SETTLEMENTS (Deep Ocean · Explicit Administrative Distinction) */}
            <AssociatedSettlementsSection
              onInspectPhoto={handleInspectPhoto}
              onFly3DSettlement={handleFlyMain3DMapToSettlement}
              onOpenLandmarksPage={() => navigate('/landmarks')}
            />

            {/* CH 06 — THE PEOPLE */}
            <CinematicChapterSection
              chapter={CHAPTERS_10[5]}
              onInspectPhoto={handleInspectPhoto}
            />

            {/* CH 07 — THE COASTLINE */}
            <CinematicChapterSection
              chapter={CHAPTERS_10[6]}
              onInspectPhoto={handleInspectPhoto}
            />

            {/* CH 08 — CULTURE AND HERITAGE */}
            <CinematicChapterSection
              chapter={CHAPTERS_10[7]}
              onInspectPhoto={handleInspectPhoto}
            />

            {/* CH 09 — EDUCATION AND DEVELOPMENT */}
            <CinematicChapterSection
              chapter={CHAPTERS_10[8]}
              onInspectPhoto={handleInspectPhoto}
            />

            {/* LIVE 3D FLIGHT — MOTORWAY STACK, INDUSTRIAL RAIL & EASTERN FRONTIER */}
            <AerialFlightInterlude
              id="aerial-horizon"
              eyebrow="LIVE 3D CORRIDOR FLIGHT · RAIL, MOTORWAY & EASTERN GROWTH"
              stops={horizonFlightStops}
              fallbackPhotoSrc={MEDIA_ARCHIVE.aerialMotorwayInterchange.src}
              fallbackPhotoAlt={MEDIA_ARCHIVE.aerialMotorwayInterchange.alt}
              showCorridors
              showLabels
              heightClass="h-[240vh]"
              onOpenFullExplorer={() => navigate('/explore')}
            />

            {/* CH 10 — THE FUTURE */}
            <CinematicChapterSection
              chapter={CHAPTERS_10[9]}
              onInspectPhoto={handleInspectPhoto}
            />

            {/* INTERACTIVE 3D MAP OF TEMA (All 26 Communities + 9 Zones + Guided 3D Flights) */}
            <Interactive3DTemaMap
              externalFocus={mapFocusTarget}
              onInspectPhoto={handleInspectPhoto}
              onOpenCommunityPage={(id) => navigate(`/communities/${id}`)}
              onExpandFullExplorer={() => navigate('/explore')}
            />

            {/* COUNTER-SCROLLING PARALLAX PHOTOGRAPHIC EXHIBITION (77 Verified Tema Plates) */}
            <PhotographicGallerySection
              onInspectPhoto={handleInspectPhoto}
              onOpenAssetDatabase={() => setAssetDatabaseOpen(true)}
              onOpenFullGalleryPage={() => navigate('/gallery')}
            />

            {/* KINETIC MARQUEE & GRAND FINALE */}
            <FinaleBanner
              onBackToTop={() => scrollToSection('hero')}
              onExploreMap={() => navigate('/explore')}
            />
          </>
        )}

        {route.view === 'communities' && (
          <Suspense fallback={<PageLoadingFallback />}>
            <CommunitiesDirectoryPage onInspectPhoto={handleInspectPhoto} />
          </Suspense>
        )}

        {route.view === 'community-detail' && (
          <Suspense fallback={<PageLoadingFallback />}>
            <CommunityDetailPage
              communityId={route.communityId}
              onInspectPhoto={handleInspectPhoto}
              onOpenAssetDatabase={() => setAssetDatabaseOpen(true)}
            />
          </Suspense>
        )}

        {route.view === 'explore' && (
          <Suspense fallback={<PageLoadingFallback />}>
            <Explore3DPage focusId={route.focusId} onInspectPhoto={handleInspectPhoto} />
          </Suspense>
        )}

        {route.view === 'landmarks' && (
          <Suspense fallback={<PageLoadingFallback />}>
            <LandmarksPage onInspectPhoto={handleInspectPhoto} />
          </Suspense>
        )}

        {route.view === 'gallery' && (
          <Suspense fallback={<PageLoadingFallback />}>
            <GalleryPage
              initialCommunity={route.communityFilter}
              onInspectPhoto={handleInspectPhoto}
              onOpenAssetDatabase={() => setAssetDatabaseOpen(true)}
            />
          </Suspense>
        )}

        {route.view === 'about' && (
          <Suspense fallback={<PageLoadingFallback />}>
            <AboutPage onOpenAssetDatabase={() => setAssetDatabaseOpen(true)} />
          </Suspense>
        )}

        <AboutFooter
          onBackToTop={route.view === 'home' ? () => scrollToSection('hero') : undefined}
          onOpenAssetDatabase={() => setAssetDatabaseOpen(true)}
        />
      </main>

      <AssetDatabaseModal
        open={assetDatabaseOpen}
        onClose={() => setAssetDatabaseOpen(false)}
        onInspectPhoto={handleInspectPhoto}
      />

      <PhotoLightbox
        photo={lightboxState?.photo ?? null}
        collection={lightboxState?.collection}
        onSelectPhoto={(next) =>
          setLightboxState((prev) => (prev ? { ...prev, photo: next } : { photo: next }))
        }
        onNavigateCommunity={(num) => navigate(`/communities/community-${num}`)}
        onClose={() => setLightboxState(null)}
      />
    </div>
  );
}

export default App;
