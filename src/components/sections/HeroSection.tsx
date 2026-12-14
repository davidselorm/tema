import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, Compass, Grid3X3, Map as MapIcon } from 'lucide-react';
import { MEDIA_ARCHIVE, type ArchivePhoto } from '../../data/mediaArchive';

interface HeroSectionProps {
  ready: boolean;
  onBeginJourney: () => void;
  onExploreCommunities: () => void;
  onExploreMap: () => void;
  onInspectPhoto: (photo: ArchivePhoto) => void;
}

export function HeroSection({
  ready,
  onBeginJourney,
  onExploreCommunities,
  onExploreMap,
  onInspectPhoto,
}: HeroSectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ready || !ref.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-anim',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.15,
          stagger: 0.11,
          ease: 'power3.out',
          clearProps: 'transform',
        },
      );
    }, ref);

    return () => ctx.revert();
  }, [ready]);

  const featureAerial = MEDIA_ARCHIVE.sakumonoOcean;
  const featureShore = MEDIA_ARCHIVE.portHorizon;

  return (
    <section
      id="hero"
      ref={ref}
      className="relative z-10 min-h-[126vh] flex flex-col justify-between px-5 sm:px-10 lg:px-16 pt-24 sm:pt-28 pb-12"
    >
      {/* Top Coordinates & Documentary Classification */}
      <div className="max-w-[1560px] w-full mx-auto flex flex-wrap items-center justify-between gap-4 border-b border-[#F5F4EF]/12 pb-4">
        <div className="hero-anim flex items-center gap-3 font-mono-telemetry text-[10px] sm:text-[11px] tracking-[0.26em] text-[#54D6E8] uppercase">
          <Compass className="w-3.5 h-3.5" />
          <span>TEMA, GHANA · 05°38′34″N · 00°00′03″E · GULF OF GUINEA</span>
        </div>
        <div className="hero-anim font-mono-telemetry text-[10px] tracking-[0.22em] text-[#929DA6] uppercase hidden md:block">
          10 CHAPTERS · ALL 26 COMMUNITIES · LIVE 3D SATELLITE DESCENT
        </div>
      </div>

      {/* Main Monumental Editorial Composition */}
      <div className="max-w-[1560px] w-full mx-auto my-auto py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
        <div className="lg:col-span-8">
          <div className="hero-anim font-mono-telemetry text-[11px] sm:text-xs tracking-[0.34em] text-[#54D6E8] uppercase mb-4">
            AN IMMERSIVE JOURNEY THROUGH TEMA, GHANA
          </div>

          <h1 className="hero-anim font-display font-extrabold leading-[0.87] tracking-[-0.035em] text-[#F5F4EF] text-[clamp(3.3rem,10.2vw,8.8rem)] select-none">
            GHANA BIG.
            <span className="block text-[#54D6E8] text-glow-cyan mt-1 sm:mt-2">
              TEMA BIGGER.
            </span>
          </h1>

          <p className="hero-anim font-serif-editorial italic text-2xl sm:text-3xl md:text-4xl text-[#F5F4EF]/95 mt-6 sm:mt-8 max-w-2xl leading-snug">
            From its ancient Ga fishing origins as Torman to West Africa’s deep-water maritime
            engine and twenty-six planned communities on the Prime Meridian.
          </p>

          <p className="hero-anim mt-5 max-w-xl text-sm sm:text-base text-[#CBD5DC] leading-relaxed font-light">
            Scroll to descend from orbital satellite altitude directly over Tema Harbour,
            glide across every numbered community from 1 to 26, and explore the authentic
            photographs, streets, and living heritage of the Harbour City.
          </p>

          <div className="hero-anim mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onBeginJourney}
              className="group inline-flex items-center gap-3 px-6 py-4 bg-[#54D6E8] text-[#080D12] font-mono-telemetry text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#7ae2f0] transition-all cursor-pointer"
            >
              <span>Begin Aerial Descent</span>
              <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onExploreCommunities}
              className="inline-flex items-center gap-2.5 px-5 py-4 glass-editorial text-[#F5F4EF] font-mono-telemetry text-xs tracking-[0.16em] uppercase hover:border-[#54D6E8]/60 transition-colors cursor-pointer"
            >
              <Grid3X3 className="w-4 h-4 text-[#54D6E8]" />
              <span>All 26 Communities</span>
            </button>

            <button
              type="button"
              onClick={onExploreMap}
              className="inline-flex items-center gap-2.5 px-5 py-4 glass-subtle text-[#CBD5DC] font-mono-telemetry text-xs tracking-[0.16em] uppercase hover:text-[#F5F4EF] hover:border-[#F5F4EF]/30 transition-colors cursor-pointer"
            >
              <MapIcon className="w-4 h-4 text-[#E5A94C]" />
              <span>Interactive 3D Map</span>
            </button>
          </div>
        </div>

        {/* Right Editorial Photographic Preview Plates (Real 4K Drone & Coastline Photography) */}
        <div className="lg:col-span-4 space-y-4">
          <button
            type="button"
            onClick={() => onInspectPhoto(featureShore)}
            className="hero-anim group block w-full text-left overflow-hidden border border-[#F5F4EF]/15 bg-[#080D12] cursor-pointer"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={featureShore.src}
                alt={featureShore.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080D12]/80 via-transparent to-transparent" />
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#080D12]/80 font-mono-telemetry text-[9px] tracking-[0.18em] text-[#54D6E8] uppercase">
                AUTHENTIC TEMA · {featureShore.resolution}
              </span>
              <div className="absolute bottom-2.5 left-3 right-3">
                <div className="text-xs font-medium text-[#F5F4EF]">
                  {featureShore.title}
                </div>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onInspectPhoto(featureAerial)}
            className="hero-anim group block w-full text-left overflow-hidden border border-[#F5F4EF]/15 bg-[#080D12] cursor-pointer"
          >
            <div className="relative aspect-[16/9] overflow-hidden">
              <img
                src={featureAerial.src}
                alt={featureAerial.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080D12]/80 via-transparent to-transparent" />
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#080D12]/80 font-mono-telemetry text-[9px] tracking-[0.18em] text-[#54D6E8] uppercase">
                4K OVERHEAD DRONE · TEMA COAST
              </span>
              <div className="absolute bottom-2.5 left-3 right-3">
                <div className="text-xs font-medium text-[#F5F4EF]">
                  {featureAerial.title}
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="max-w-[1560px] w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#F5F4EF]/12 pt-5">
        <div className="hero-anim flex items-center gap-4">
          <div className="w-px h-9 bg-gradient-to-b from-[#54D6E8] to-transparent" />
          <div>
            <div className="font-mono-telemetry text-[10px] tracking-[0.26em] text-[#54D6E8] uppercase">
              SCROLL TO FLY OVER TEMA
            </div>
            <div className="text-xs text-[#929DA6] mt-0.5">
              Live Esri satellite imagery + real OpenStreetMap 3D building extrusions below
            </div>
          </div>
        </div>

        <div className="hero-anim grid grid-cols-3 gap-6 font-mono-telemetry text-[10px] tracking-[0.16em]">
          <div>
            <span className="text-[#F5F4EF] text-sm font-semibold block">26</span>
            <span className="text-[#929DA6]">COMMUNITIES</span>
          </div>
          <div>
            <span className="text-[#F5F4EF] text-sm font-semibold block">10</span>
            <span className="text-[#929DA6]">CHAPTERS</span>
          </div>
          <div>
            <span className="text-[#54D6E8] text-sm font-semibold block">0°00′E</span>
            <span className="text-[#929DA6]">MERIDIAN</span>
          </div>
        </div>
      </div>
    </section>
  );
}
