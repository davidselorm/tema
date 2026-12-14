import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEDIA_ARCHIVE } from '../../data/mediaArchive';

gsap.registerPlugin(ScrollTrigger);

interface FinaleBannerProps {
  onBackToTop: () => void;
  onExploreMap: () => void;
}

export function FinaleBanner({ onBackToTop, onExploreMap }: FinaleBannerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    const img = bgImgRef.current;
    if (!el || !img) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { scale: 1.18, yPercent: -5 },
        {
          scale: 1.0,
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Giant Kinetic Typographic Marquee Band */}
      <div className="overflow-hidden border-y border-[#F3EFE6]/12 bg-[#07080A] py-7 text-[#F3EFE6]">
        <div className="animate-tema-marquee flex items-center gap-12">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-12">
              <span className="font-editorial text-4xl font-light tracking-[0.04em] sm:text-6xl">
                GHANA BIG. <em className="text-[#C8A26A]">TEMA BIGGER.</em>
              </span>
              <span className="font-mono-spatial text-xs uppercase tracking-[0.34em] text-[#8F8C84]">
                05°38′N · 00°00′E
              </span>
              <span className="font-editorial text-4xl font-light tracking-[0.04em] sm:text-6xl">
                26 COMMUNITIES · <em className="text-[#C8A26A]">ONE HARBOUR CITY</em>
              </span>
              <span className="font-mono-spatial text-xs uppercase tracking-[0.34em] text-[#8F8C84]">
                TORMAN TO TERMINAL 3
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Grand Cinema Closing Statement */}
      <section
        ref={sectionRef}
        className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#07080A] px-6 py-32 text-center text-[#F3EFE6]"
      >
        <img
          ref={bgImgRef}
          src={MEDIA_ARCHIVE.fishingBoatsDrone.src}
          alt={MEDIA_ARCHIVE.fishingBoatsDrone.alt}
          loading="lazy"
          className="cinema-plate absolute inset-0 h-full w-full object-cover opacity-50"
          style={{ willChange: 'transform' }}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07080A] via-[#07080A]/55 to-[#07080A]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-5xl">
          <p className="font-mono-spatial text-[10px] uppercase tracking-[0.42em] text-[#C8A26A]">
            GHANA BIG. TEMA BIGGER. · FINALE
          </p>
          <h2 className="font-editorial mt-6 text-[clamp(2.8rem,7.8vw,7.4rem)] font-light leading-[0.94] tracking-[-0.02em] text-[#F3EFE6]">
            TEMA. MORE THAN A CITY.
            <span className="mt-2 block italic text-[#C8A26A]">A LEGACY IN MOTION.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-sm leading-relaxed text-[#F3EFE6]/78 sm:text-base">
            From ancestral Torman and the Prime Meridian to deep-water cranes, twenty-six numbered
            communities, and an intermodal continental horizon — Tema endures as Ghana’s boldest
            living blueprint.
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
            <button
              type="button"
              onClick={onExploreMap}
              className="border border-[#C8A26A] bg-[#C8A26A] px-7 py-3.5 font-mono-spatial text-[10px] uppercase tracking-[0.28em] text-[#07080A] transition-colors hover:bg-transparent hover:text-[#F3EFE6]"
              data-cursor="3D"
            >
              Return to 3D Explorer
            </button>
            <button
              type="button"
              onClick={onBackToTop}
              className="border border-[#F3EFE6]/25 px-7 py-3.5 font-mono-spatial text-[10px] uppercase tracking-[0.28em] text-[#F3EFE6] transition-colors hover:border-[#C8A26A] hover:text-[#C8A26A]"
              data-cursor="TOP"
            >
              Replay From Opening ↑
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

interface AboutFooterProps {
  onBackToTop: () => void;
  onOpenAssetDatabase: () => void;
}

export function AboutFooter({ onBackToTop, onOpenAssetDatabase }: AboutFooterProps) {
  return (
    <footer
      id="about"
      className="relative border-t border-[#F3EFE6]/12 bg-[#07080A] py-20 text-[#F3EFE6] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#C8A26A]">
              ABOUT & PROVENANCE
            </p>
            <h3 className="font-editorial mt-3 text-4xl font-light text-[#F3EFE6]">
              Ghana Big. <span className="italic text-[#C8A26A]">Tema Bigger.</span>
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#8F8C84]">
              An editorial digital documentary celebrating the geography, architecture, maritime
              infrastructure, indigenous Ga heritage, and twenty-six planned communities of Tema,
              Ghana.
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.28em] text-[#C8A26A]">
              Administrative & Geographic Rigour
            </p>
            <p className="mt-4 text-xs leading-[1.9] text-[#8F8C84]">
              This publication explicitly distinguishes between{' '}
              <strong className="font-normal text-[#F3EFE6]">Tema Metropolitan Assembly (TMA)</strong>{' '}
              (177,924 residents, 2021 GSS Census),{' '}
              <strong className="font-normal text-[#F3EFE6]">Tema West Municipal Assembly (TWMA)</strong>{' '}
              (196,224 residents; established March 2018 under L.I. 2317 covering Communities 2, 3,
              5 and 13–20, Sakumono, and Lashibi),{' '}
              <strong className="font-normal text-[#F3EFE6]">Kpone-Katamanso Municipal Assembly (KKMA)</strong>{' '}
              (Communities 23–26 and Kpone), and autonomous{' '}
              <strong className="font-normal text-[#F3EFE6]">Ashaiman Municipal Assembly</strong>.
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.28em] text-[#C8A26A]">
              Verified Research & Media Sources
            </p>
            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#8F8C84]">
              <li>· Ghana Ports and Harbours Authority (GPHA) & MPS Terminal 3</li>
              <li>· Ghana Statistical Service (2021 Population & Housing Census)</li>
              <li>· TDC Ghana Ltd, Doxiadis Associates Ekistics Archive & UK National Archives (1911)</li>
              <li>· Photography: Agyemang Duah, Kweku Pozybhle Directs (Pexels), JulianGrayscales, Paŭliuk Šapiećka, Nana B Agyei, William Amo, Mike Norton, Matti Blume, Maame1Yaa, MatKumahor, Sunsetsrains, Sayhi2kojo, USAID, NASA ISS, Wikimedia Commons contributors</li>
              <li>· Live 3D Satellite & 44 Sub-Meter Aerial Plates: Esri / Maxar World Imagery & OpenStreetMap / OpenFreeMap 3D Buildings</li>
            </ul>
            <button
              type="button"
              onClick={onOpenAssetDatabase}
              className="mt-5 inline-flex items-center gap-2 border-b border-[#C8A26A]/70 pb-1 font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#C8A26A] transition-colors hover:text-[#F3EFE6]"
            >
              Open Full 77-Plate Asset Database & Commissioning Plan →
            </button>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#F3EFE6]/12 pt-8 font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#8F8C84]">
          <span>TEMA, GREATER ACCRA REGION · REPUBLIC OF GHANA · 05°38′N 00°00′E</span>
          <button
            type="button"
            onClick={onBackToTop}
            className="text-[#C8A26A] transition-colors hover:text-[#F3EFE6]"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
