import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/ui/Preloader';
import { CinemaCursor } from './components/ui/CinemaCursor';
import { NavigationHUD } from './components/ui/NavigationHUD';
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

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [lightboxState, setLightboxState] = useState<{
    photo: ArchivePhoto;
    collection?: ArchivePhoto[];
  } | null>(null);
  const [selectedCommunityId, setSelectedCommunityId] = useState<string | null>(null);
  const [assetDatabaseOpen, setAssetDatabaseOpen] = useState(false);
  const [mapFocusTarget, setMapFocusTarget] = useState<{
    lng: number;
    lat: number;
    id: string;
  } | null>(null);

  const lenisRef = useRef<Lenis | null>(null);

  // Eastern Corridor & Intermodal Horizon 3D Satellite Flight before Chapter 10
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
        pose: { lng: 0.024, lat: 5.680, zoom: 14.2, pitch: 60, bearing: 18 },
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

  // Pause Lenis cleanly when Community Monograph, Asset Database, or Photo Lightbox is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedCommunityId || lightboxState || assetDatabaseOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedCommunityId, lightboxState, assetDatabaseOpen]);

  // Lenis Smooth Scroll + GSAP ScrollTrigger Chapter & Velocity Synchronization
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = new Lenis({
      duration: reduced ? 0.01 : 1.2,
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

    const stopIds = ['hero', ...CHAPTERS_10.map((c) => c.id), 'interactive-3d-map'];
    const triggers: ScrollTrigger[] = [];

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

    // Refresh ScrollTrigger once images & fonts settle
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 650);

    return () => {
      window.clearTimeout(refreshTimer);
      triggers.forEach((t) => t.kill());
      gsap.ticker.remove(tick);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.4 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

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

  return (
    <div className="relative min-h-screen bg-[#07080A] text-[#F3EFE6]">
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      <CinemaCursor />
      <div className="cinema-grain" aria-hidden="true" />

      <NavigationHUD
        activeChapterIndex={activeChapterIndex}
        scrollProgress={scrollProgress}
        onNavigateTo={scrollToSection}
      />

      <main className="relative">
        {/* ACT I — SHUTTER PORTAL HERO (285vh Pinned Aperture -> 3-Frame Cinema Sequence) */}
        <HeroSection
          ready={preloaderDone}
          onBeginDescent={() => scrollToSection('aerial-descent')}
        />

        {/* ACT II — PINNED 5-STOP LIVE 3D SATELLITE FLIGHT ACROSS TEMA */}
        <AerialFlightInterlude
          id="aerial-descent"
          eyebrow="LIVE 3D AERIAL DESCENT · ESRI / MAXAR + 3D BUILDINGS"
          stops={AERIAL_DESCENT_STOPS}
          fallbackPhotoSrc={MEDIA_ARCHIVE.aerialPortTerminal3.src}
          fallbackPhotoAlt={MEDIA_ARCHIVE.aerialPortTerminal3.alt}
          heightClass="h-[340vh]"
        />

        {/* CH 01 — THE GRAND INTRODUCTION (Obsidian · Shutter-Curtain Cinema) */}
        <CinematicChapterSection
          chapter={CHAPTERS_10[0]}
          onInspectPhoto={handleInspectPhoto}
        />

        {/* CH 02 — THE ORIGIN (Warm Ivory · Sticky Split-Screen Parallax Monograph) */}
        <CinematicChapterSection
          chapter={CHAPTERS_10[1]}
          onInspectPhoto={handleInspectPhoto}
        />

        {/* CH 03 — THE HARBOUR (Obsidian · Shutter-Curtain Multi-Frame Cinema) */}
        <CinematicChapterSection
          chapter={CHAPTERS_10[2]}
          onInspectPhoto={handleInspectPhoto}
        />

        {/* CH 04 — THE INDUSTRIAL CITY (Atlantic Slate · 3D Z-Depth Sticky Stacking Plates) */}
        <CinematicChapterSection
          chapter={CHAPTERS_10[3]}
          onInspectPhoto={handleInspectPhoto}
        />

        {/* CH 05 — THE 26 COMMUNITIES (Warm Ivory · Pinned Horizontal Velocity-Skewed Reel) */}
        <CinematicChapterSection
          chapter={CHAPTERS_10[4]}
          onInspectPhoto={handleInspectPhoto}
        />

        {/* COMPLETE 26-COMMUNITY WARM IVORY ATLAS (Hover Image Follower + Contact Sheet + Fullscreen Monograph) */}
        <CommunitiesExplorerSection
          selectedCommunityId={selectedCommunityId}
          onSelectCommunityId={setSelectedCommunityId}
          onInspectPhoto={handleInspectPhoto}
          onFlyMain3DMap={handleFlyMain3DMapToCommunity}
        />

        {/* WIDER TEMA & ASSOCIATED SETTLEMENTS (Atlantic Slate · Explicit Administrative Distinction) */}
        <AssociatedSettlementsSection
          onInspectPhoto={handleInspectPhoto}
          onFly3DSettlement={handleFlyMain3DMapToSettlement}
        />

        {/* CH 06 — THE PEOPLE (Obsidian · Sticky Split-Screen Parallax Portraits) */}
        <CinematicChapterSection
          chapter={CHAPTERS_10[5]}
          onInspectPhoto={handleInspectPhoto}
        />

        {/* CH 07 — THE COASTLINE (Obsidian · 4K Drone Shutter-Curtain Cinema) */}
        <CinematicChapterSection
          chapter={CHAPTERS_10[6]}
          onInspectPhoto={handleInspectPhoto}
        />

        {/* CH 08 — CULTURE AND HERITAGE (Warm Ivory · Widescreen Editorial Triptych) */}
        <CinematicChapterSection
          chapter={CHAPTERS_10[7]}
          onInspectPhoto={handleInspectPhoto}
        />

        {/* CH 09 — EDUCATION AND DEVELOPMENT (Atlantic Slate · Split Parallax Civic Aerials) */}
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
        />

        {/* CH 10 — THE FUTURE (Obsidian · 3D Z-Depth Sticky Stacking Plates) */}
        <CinematicChapterSection
          chapter={CHAPTERS_10[9]}
          onInspectPhoto={handleInspectPhoto}
        />

        {/* STANDALONE INTERACTIVE 3D MAP OF TEMA (All 26 Communities + 9 Zones) */}
        <Interactive3DTemaMap
          externalFocus={mapFocusTarget}
          onInspectPhoto={handleInspectPhoto}
          onOpenCommunityDossier={(id) => setSelectedCommunityId(id)}
        />

        {/* COUNTER-SCROLLING PARALLAX PHOTOGRAPHIC EXHIBITION (All 77 Verified Tema Plates) */}
        <PhotographicGallerySection
          onInspectPhoto={handleInspectPhoto}
          onOpenAssetDatabase={() => setAssetDatabaseOpen(true)}
        />

        {/* KINETIC MARQUEE, GRAND FINALE & COLOPHON */}
        <FinaleBanner
          onBackToTop={() => scrollToSection('hero')}
          onExploreMap={() => scrollToSection('interactive-3d-map')}
        />
        <AboutFooter
          onBackToTop={() => scrollToSection('hero')}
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
        onClose={() => setLightboxState(null)}
      />
    </div>
  );
}

export default App;
