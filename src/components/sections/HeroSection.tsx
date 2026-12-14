import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEDIA_ARCHIVE } from '../../data/mediaArchive';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
  onBeginDescent: () => void;
}

export function HeroSection({ ready, onBeginDescent }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!ready || !sectionRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-line',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.3,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'transform',
        },
      );

      if (bgRef.current) {
        gsap.to(bgRef.current, {
          scale: 1.12,
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  const heroPhoto = MEDIA_ARCHIVE.portHorizon;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-screen min-h-[680px] overflow-hidden bg-[#0A0A0B] flex flex-col justify-end"
    >
      {/* Full-bleed untouched iconic photograph of Tema: canoe on shore, Terminal 3 cranes on horizon */}
      <img
        ref={bgRef}
        src={heroPhoto.src}
        alt={heroPhoto.alt}
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
      />

      {/* Soft cinema bottom-and-top lighting vignette — zero hard borders or UI chrome */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/35 to-[#0A0A0B]/40"
        aria-hidden="true"
      />

      {/* Quiet Luxury Cinema Poster Typography */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-12 pb-12 sm:pb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="max-w-4xl">
            <p className="hero-line text-[11px] uppercase tracking-[0.32em] text-[#F4F0E8]/75 mb-5">
              An Immersive Journey Through Tema, Ghana
            </p>

            <h1 className="hero-line font-editorial font-light text-[#F4F0E8] leading-[0.88] tracking-[-0.02em] text-[clamp(3.8rem,11vw,9.6rem)]">
              Ghana Big.
              <span className="block italic text-[#C8A26A] mt-1">Tema Bigger.</span>
            </h1>

            <p className="hero-line mt-7 max-w-lg text-sm sm:text-base text-[#F4F0E8]/78 font-light leading-relaxed">
              From the ancient Ga shoreline of Torman to West Africa’s deep-water harbour and
              twenty-six planned communities resting directly on the Prime Meridian.
            </p>
          </div>

          <div className="hero-line flex flex-col items-start lg:items-end gap-5">
            <button
              type="button"
              onClick={onBeginDescent}
              className="group inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.26em] text-[#F4F0E8] hover:text-[#C8A26A] transition-colors cursor-pointer"
            >
              <span>Begin the Descent</span>
              <span className="block w-10 h-px bg-[#F4F0E8]/50 group-hover:w-16 group-hover:bg-[#C8A26A] transition-all duration-500" />
            </button>
            <p className="text-[10px] tracking-[0.16em] text-[#F4F0E8]/45">
              5°38′N · 0°00′E · Gulf of Guinea
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
