import { MEDIA_ARCHIVE } from '../../data/mediaArchive';

interface FinaleBannerProps {
  onBackToTop: () => void;
  onExploreMap: () => void;
}

export function FinaleBanner({ onBackToTop, onExploreMap }: FinaleBannerProps) {
  return (
    <section
      id="finale"
      className="relative w-full h-[90vh] min-h-[600px] overflow-hidden bg-[#0A0A0B] flex flex-col items-center justify-center text-center px-6 hairline-t"
    >
      {/* Atmospheric full-bleed Tema stormlight evening photograph */}
      <img
        src={MEDIA_ARCHIVE.motorwayNight.src}
        alt=""
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0A0A0B] via-[#0A0A0B]/55 to-[#0A0A0B]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <p className="text-[11px] uppercase tracking-[0.34em] text-[#C8A26A] mb-7">
          05°38′N · 00°00′E · Greater Accra, Ghana
        </p>

        <h2 className="font-editorial font-light text-[clamp(3.4rem,10vw,8.4rem)] leading-[0.9] tracking-[-0.02em] text-[#F4F0E8]">
          Ghana Big.
          <span className="block italic text-[#C8A26A] mt-1">Tema Bigger.</span>
        </h2>

        <p className="font-editorial italic font-light text-2xl sm:text-4xl text-[#F4F0E8]/80 mt-7">
          More Than a City. A Legacy in Motion.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-[11px] uppercase tracking-[0.24em]">
          <button
            type="button"
            onClick={onExploreMap}
            className="pb-1 border-b border-[#C8A26A] text-[#F4F0E8] hover:text-[#C8A26A] transition-colors cursor-pointer"
          >
            Explore the 3D Map
          </button>
          <button
            type="button"
            onClick={onBackToTop}
            className="pb-1 border-b border-transparent text-[#8E8B84] hover:text-[#F4F0E8] transition-colors cursor-pointer"
          >
            Return to Top ↑
          </button>
        </div>
      </div>
    </section>
  );
}

export function AboutFooter({ onBackToTop }: { onBackToTop: () => void }) {
  return (
    <footer
      id="about"
      className="relative w-full bg-[#0A0A0B] hairline-t px-6 sm:px-12 pt-24 pb-16"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 hairline-b">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#C8A26A]">Colophon</p>
            <h3 className="font-editorial text-3xl font-light text-[#F4F0E8]">
              Ghana Big. <span className="italic text-[#C8A26A]">Tema Bigger.</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#8E8B84] leading-[1.85] max-w-sm">
              A digital monograph and interactive 3D aerial portrait of Tema, Ghana — documenting
              its origins as ancient Torman, its harbour and industrial spirit, and all twenty-six
              planned communities.
            </p>
          </div>

          <div className="lg:col-span-4 space-y-3 text-xs text-[#8E8B84] leading-[1.85]">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#F4F0E8]/70 mb-2">
              Authoritative Sources
            </p>
            <p>Tema Metropolitan Assembly (TMA) & Tema West Municipal Assembly (L.I. 2317)</p>
            <p>Ghana Ports and Harbours Authority (GPHA) & Meridian Port Services (MPS)</p>
            <p>Ghana Statistical Service — 2021 Population & Housing Census</p>
            <p>TDC Ghana Ltd · Constantinos A. Doxiadis Associates (1960 Master Plan)</p>
            <p>OpenStreetMap Spatial Contributors · Esri World Imagery</p>
          </div>

          <div className="lg:col-span-4 space-y-3 text-xs text-[#8E8B84] leading-[1.85]">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#F4F0E8]/70 mb-2">
              Archival Integrity
            </p>
            <p>
              All 40 photographs in this monograph are authentic, individually audited records of
              Tema sourced from Wikimedia Commons, USAID, the U.S. Navy, and The National Archives
              UK. Where individual communities require additional on-the-ground photography, this
              is stated openly alongside live 3D aerial satellite views.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.24em] text-[#5E5C57]">
          <span>Tema, Greater Accra · Republic of Ghana</span>
          <button
            type="button"
            onClick={onBackToTop}
            className="text-[#8E8B84] hover:text-[#F4F0E8] transition-colors cursor-pointer"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
