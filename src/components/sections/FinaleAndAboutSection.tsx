import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEDIA_ARCHIVE } from '../../data/mediaArchive';
import { useRouter } from '../../lib/router';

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
      <div className="overflow-hidden border-y border-[#176080]/35 bg-[#102A3A]/55 py-7 text-[#F4F1E9]">
        <div className="animate-tema-marquee flex items-center gap-12">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-12">
              <span className="font-display text-3xl font-bold uppercase tracking-[-0.02em] sm:text-5xl">
                GHANA BIG.{' '}
                <em className="font-editorial font-normal italic normal-case text-[#C7A66A]">
                  Tema Bigger.
                </em>
              </span>
              <span className="font-mono-spatial text-xs uppercase tracking-[0.34em] text-[#A5ADB5]">
                05°38′N · 00°00′E
              </span>
              <span className="font-display text-3xl font-bold uppercase tracking-[-0.02em] sm:text-5xl">
                26 COMMUNITIES ·{' '}
                <em className="font-editorial font-normal italic normal-case text-[#C7A66A]">
                  One Harbour City
                </em>
              </span>
              <span className="font-mono-spatial text-xs uppercase tracking-[0.34em] text-[#A5ADB5]">
                TORMAN TO TERMINAL 3
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Grand Cinema Closing Statement */}
      <section
        ref={sectionRef}
        className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#080B10] px-6 py-32 text-center text-[#F4F1E9]"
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
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080B10] via-[#102A3A]/55 to-[#080B10]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-5xl">
          <p className="font-mono-spatial text-[10px] uppercase tracking-[0.42em] text-[#C7A66A]">
            GHANA BIG. TEMA BIGGER. · FINALE
          </p>
          <h2 className="font-display mt-6 text-[clamp(2.5rem,7.2vw,6.8rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#F4F1E9]">
            TEMA. MORE THAN A CITY.
            <span className="font-editorial mt-2 block font-normal italic normal-case text-[#C7A66A]">
              A Legacy in Motion.
            </span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-sm leading-relaxed text-[#F4F1E9]/82 sm:text-base">
            From ancestral Torman and the Prime Meridian to deep-water cranes, twenty-six numbered
            communities, and an intermodal continental horizon — Tema endures as Ghana’s boldest
            living blueprint.
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={onExploreMap}
              className="border border-[#C7A66A] bg-[#C7A66A] px-7 py-3.5 font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-[#080B10] transition-colors hover:bg-transparent hover:text-[#F4F1E9]"
              data-cursor="3D"
            >
              Open Interactive 3D Explorer
            </button>
            <button
              type="button"
              onClick={onBackToTop}
              className="border border-[#176080] bg-[#102A3A]/60 px-7 py-3.5 font-display text-[11px] font-medium uppercase tracking-[0.24em] text-[#F4F1E9] transition-colors hover:border-[#C7A66A] hover:text-[#C7A66A]"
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
  onBackToTop?: () => void;
  onOpenAssetDatabase: () => void;
}

export function AboutFooter({ onBackToTop, onOpenAssetDatabase }: AboutFooterProps) {
  const { navigate } = useRouter();

  return (
    <footer
      id="about"
      className="relative border-t border-[#176080]/30 bg-[#080B10] py-20 text-[#F4F1E9] sm:py-28"
    >
      <div className="mx-auto max-w-[1480px] px-6 sm:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#C7A66A]">
              GHANA BIG. TEMA BIGGER.
            </p>
            <h3 className="font-display mt-3 text-3xl font-bold uppercase tracking-[-0.02em] text-[#F4F1E9]">
              Tema,{' '}
              <span className="font-editorial font-normal italic normal-case text-[#C7A66A]">
                Ghana.
              </span>
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#A5ADB5]">
              An immersive digital documentary and 3D geographical experience celebrating the
              maritime infrastructure, architecture, indigenous Ga heritage, and twenty-six planned
              communities of Tema.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-display text-[10px] font-medium uppercase tracking-[0.2em] text-[#F4F1E9]/80">
              {[
                { label: 'Home', to: '/' },
                { label: 'Explore 3D', to: '/explore' },
                { label: '26 Communities', to: '/communities' },
                { label: 'Landmarks', to: '/landmarks' },
                { label: 'Gallery', to: '/gallery' },
                { label: 'About', to: '/about' },
              ].map((link) => (
                <button
                  key={link.to}
                  type="button"
                  onClick={() => navigate(link.to)}
                  className="transition-colors hover:text-[#C7A66A]"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.28em] text-[#C7A66A]">
              Administrative & Geographic Rigour
            </p>
            <p className="mt-4 text-xs leading-[1.9] text-[#A5ADB5]">
              This publication explicitly distinguishes between{' '}
              <strong className="font-medium text-[#F4F1E9]">Tema Metropolitan Assembly (TMA)</strong>{' '}
              (177,924 residents, 2021 GSS Census),{' '}
              <strong className="font-medium text-[#F4F1E9]">
                Tema West Municipal Assembly (TWMA)
              </strong>{' '}
              (196,224 residents; established March 2018 under L.I. 2317 covering Communities 2, 3,
              5 and 13–20, Sakumono, and Lashibi),{' '}
              <strong className="font-medium text-[#F4F1E9]">
                Kpone-Katamanso Municipal Assembly (KKMA)
              </strong>{' '}
              (Communities 23–26 and Kpone), and autonomous{' '}
              <strong className="font-medium text-[#F4F1E9]">Ashaiman Municipal Assembly</strong>.
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.28em] text-[#C7A66A]">
              Verified Research & Media Sources
            </p>
            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#A5ADB5]">
              <li>· Ghana Ports and Harbours Authority (GPHA) & MPS Terminal 3</li>
              <li>· Ghana Statistical Service (2021 Population & Housing Census)</li>
              <li>· TDC Ghana Ltd, Doxiadis Associates Ekistics Archive & UK National Archives (1911)</li>
              <li>· Photography: Agyemang Duah, Kweku Pozybhle Directs (Pexels), JulianGrayscales, Paŭliuk Šapiećka, Nana B Agyei, William Amo, Mike Norton, Matti Blume, Maame1Yaa, MatKumahor, Sunsetsrains, Sayhi2kojo, USAID, NASA ISS, Wikimedia Commons</li>
              <li>· 3D Satellite & 44 Sub-Meter Aerial Plates: Esri / Maxar World Imagery & OpenFreeMap 3D Buildings</li>
            </ul>
            <button
              type="button"
              onClick={onOpenAssetDatabase}
              className="mt-5 inline-flex items-center gap-2 border-b border-[#C7A66A]/75 pb-1 font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#C7A66A] transition-colors hover:text-[#F4F1E9]"
            >
              Open Full 77-Plate Asset Database & Commissioning Plan →
            </button>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F1E9]/12 pt-8 font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#A5ADB5]">
          <span>TEMA, GREATER ACCRA REGION · REPUBLIC OF GHANA · 05°38′N 00°00′E</span>
          <button
            type="button"
            onClick={() => (onBackToTop ? onBackToTop() : window.scrollTo({ top: 0, behavior: 'smooth' }))}
            className="text-[#C7A66A] transition-colors hover:text-[#F4F1E9]"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
