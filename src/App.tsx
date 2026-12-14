import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/ui/Preloader';
import { NavigationHUD } from './components/ui/NavigationHUD';
import { PhotoLightbox } from './components/ui/PhotoLightbox';
import { HeroSection } from './components/sections/HeroSection';
import { AerialFlightInterlude } from './components/map/AerialFlightInterlude';
import { CinematicChapterSection } from './components/sections/CinematicChapterSection';
import { CommunitiesExplorerSection } from './components/communities/CommunitiesExplorerSection';
import { AssociatedSettlementsSection } from './components/communities/AssociatedSettlementsSection';
import { Interactive3DTemaMap } from './components/map/Interactive3DTemaMap';
import { PhotographicGallerySection } from './components/sections/PhotographicGallerySection';
import { AboutFooter, FinaleBanner } from './components/sections/FinaleAndAboutSection';
import { CHAPTERS_10 } from './data/chapters10';
import { MEDIA_ARCHIVE, type ArchivePhoto } from './data/mediaArchive';
import type { CommunityRecord } from './data/communities26';
import type { AssociatedSettlement } from './data/associatedSettlements';
import type { MapCameraPose } from './state/experienceStore';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [inspectedPhoto, setInspectedPhoto] = useState<ArchivePhoto | null>(null);
  const [selectedCommunityId, setSelectedCommunityId] = useState<string | null>(null);
  const [mapFocusTarget, setMapFocusTarget] = useState<{
    lng: number;
    lat: number;
    id: string;
  } | null>(null);

  const lenisRef = useRef<Lenis | null>(null);

  // Three dedicated 100vh uninterrupted 3D Aerial Flight Sequences
  const descentFlightWaypoints = useMemo<MapCameraPose[]>(
    () => [
      { lng: -0.006, lat: 5.605, zoom: 11.2, pitch: 18, bearing: -14 },
      { lng: 0.004, lat: 5.629, zoom: 13.8, pitch: 54, bearing: -24 },
      { lng: 0.003, lat: 5.636, zoom: 15.2, pitch: 66, bearing: 10 },
    ],
    [],
  );

  const communitiesFlightWaypoints = useMemo<MapCameraPose[]>(
    () => [
      { lng: -0.056, lat: 5.625, zoom: 13.6, pitch: 56, bearing: 32 },
      { lng: -0.015, lat: 5.654, zoom: 13.2, pitch: 58, bearing: 8 },
      { lng: 0.032, lat: 5.728, zoom: 13.0, pitch: 60, bearing: -12 },
    ],
    [],
  );

  const horizonFlightWaypoints = useMemo<MapCameraPose[]>(
    () => [
      { lng: -0.015, lat: 5.685, zoom: 14.3, pitch: 62, bearing: 42 },
      { lng: 0.016, lat: 5.676, zoom: 14.1, pitch: 62, bearing: 18 },
      { lng: 0.038, lat: 5.732, zoom: 12.6, pitch: 52, bearing: -8 },
    ],
    [],
  );

  // Pause Lenis cleanly when full-screen Community Monograph or Photo Lightbox is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedCommunityId || inspectedPhoto) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedCommunityId, inspectedPhoto]);

  // Smooth scrolling + ScrollTrigger chapter synchronization (initialized once)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = new Lenis({
      duration: reduced ? 0.01 : 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reduced,
      touchMultiplier: 1.3,
    });
    lenisRef.current = lenis;

    let lastPct = -1;
    const onScroll = ({ progress }: { progress: number }) => {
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
          start: 'top 52%',
          end: 'bottom 48%',
          onEnter: () => setActiveChapterIndex(idx),
          onEnterBack: () => setActiveChapterIndex(idx),
        }),
      );
    });

    return () => {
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
      lenisRef.current.scrollTo(el, { duration: 1.45 });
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
    <div className="relative min-h-screen bg-[#0A0A0B] text-[#F4F0E8]">
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      <div className="cinema-grain" aria-hidden="true" />

      <NavigationHUD
        activeChapterIndex={activeChapterIndex}
        scrollProgress={scrollProgress}
        onNavigateTo={scrollToSection}
      />

      <main className="relative">
        {/* Full-Bleed Cinema Poster Opening */}
        <HeroSection
          ready={preloaderDone}
          onBeginDescent={() => scrollToSection('aerial-descent')}
        />

        {/* Dedicated 100vh Uninterrupted 3D Aerial Descent: Gulf of Guinea -> Port of Tema -> Community 1 */}
        <AerialFlightInterlude
          id="aerial-descent"
          eyebrow="Aerial Descent · 0°00′ Longitude"
          title="Approaching the Harbour City"
          caption="Descending from the Gulf of Guinea across the granite breakwaters of Port of Tema toward Community 1 on the Prime Meridian."
          waypoints={descentFlightWaypoints}
          fallbackPhotoSrc={MEDIA_ARCHIVE.sakumonoOcean.src}
          fallbackPhotoAlt={MEDIA_ARCHIVE.sakumonoOcean.alt}
        />

        {/* Chapters 01–04: Introduction, Origin, The Harbour, Industrial City */}
        <CinematicChapterSection
          chapter={CHAPTERS_10[0]}
          onInspectPhoto={setInspectedPhoto}
          tone="obsidian"
        />
        <CinematicChapterSection
          chapter={CHAPTERS_10[1]}
          onInspectPhoto={setInspectedPhoto}
          tone="charcoal"
        />
        <CinematicChapterSection
          chapter={CHAPTERS_10[2]}
          onInspectPhoto={setInspectedPhoto}
          tone="obsidian"
        />
        <CinematicChapterSection
          chapter={CHAPTERS_10[3]}
          onInspectPhoto={setInspectedPhoto}
          tone="charcoal"
        />

        {/* Dedicated 100vh 3D Flight Across the 26 Communities Grid */}
        <AerialFlightInterlude
          id="aerial-communities"
          eyebrow="Aerial Survey · Communities 01 — 26"
          title="The Geometry of Ekistics"
          caption="Gliding from coastal Sakumono across the diagonal Doxiadis grid of central Tema toward the northern and eastern frontier in Kpone."
          waypoints={communitiesFlightWaypoints}
          fallbackPhotoSrc={MEDIA_ARCHIVE.sakumonoWide.src}
          fallbackPhotoAlt={MEDIA_ARCHIVE.sakumonoWide.alt}
          showLabels
        />

        {/* Chapter 05: The 26 Communities + Complete Interactive Monograph Index + Wider Tema */}
        <CinematicChapterSection
          chapter={CHAPTERS_10[4]}
          onInspectPhoto={setInspectedPhoto}
          tone="obsidian"
        />

        <CommunitiesExplorerSection
          selectedCommunityId={selectedCommunityId}
          onSelectCommunityId={setSelectedCommunityId}
          onInspectPhoto={setInspectedPhoto}
          onFlyMain3DMap={handleFlyMain3DMapToCommunity}
        />

        <AssociatedSettlementsSection
          onInspectPhoto={setInspectedPhoto}
          onFly3DSettlement={handleFlyMain3DMapToSettlement}
        />

        {/* Chapters 06–09: The People, Coastline, Culture & Heritage, Education & Development */}
        <CinematicChapterSection
          chapter={CHAPTERS_10[5]}
          onInspectPhoto={setInspectedPhoto}
          tone="obsidian"
        />
        <CinematicChapterSection
          chapter={CHAPTERS_10[6]}
          onInspectPhoto={setInspectedPhoto}
          tone="charcoal"
        />
        <CinematicChapterSection
          chapter={CHAPTERS_10[7]}
          onInspectPhoto={setInspectedPhoto}
          tone="obsidian"
        />
        <CinematicChapterSection
          chapter={CHAPTERS_10[8]}
          onInspectPhoto={setInspectedPhoto}
          tone="charcoal"
        />

        {/* Dedicated 100vh 3D Flight Along the Motorway, Heavy Industrial Belt & Standard-Gauge Rail */}
        <AerialFlightInterlude
          id="aerial-horizon"
          eyebrow="Aerial Corridor · Rail & Expressway"
          title="The Eastern Horizon"
          caption="Tracing the Tema Motorway Interchange, the eastern industrial estate, and the 96.7 km Tema–Mpakadan standard-gauge railway toward Volta Lake."
          waypoints={horizonFlightWaypoints}
          fallbackPhotoSrc={MEDIA_ARCHIVE.motorway.src}
          fallbackPhotoAlt={MEDIA_ARCHIVE.motorway.alt}
          showCorridors
          showLabels
        />

        {/* Chapter 10: The Future */}
        <CinematicChapterSection
          chapter={CHAPTERS_10[9]}
          onInspectPhoto={setInspectedPhoto}
          tone="obsidian"
        />

        {/* Standalone Interactive 3D Map Explorer */}
        <Interactive3DTemaMap
          externalFocus={mapFocusTarget}
          onInspectPhoto={setInspectedPhoto}
          onOpenCommunityDossier={(id) => setSelectedCommunityId(id)}
        />

        {/* Full Untouched Curated Photographic Exhibition */}
        <PhotographicGallerySection onInspectPhoto={setInspectedPhoto} />

        {/* Closing Cinema Statement & Colophon */}
        <FinaleBanner
          onBackToTop={() => scrollToSection('hero')}
          onExploreMap={() => scrollToSection('interactive-3d-map')}
        />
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
