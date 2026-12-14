import { ArrowUp } from 'lucide-react';

interface FinaleBannerProps {
  onBackToTop: () => void;
  onExploreMap: () => void;
}

export function FinaleBanner({ onBackToTop, onExploreMap }: FinaleBannerProps) {
  return (
    <section
      id="finale"
      className="relative z-10 min-h-[88vh] flex flex-col items-center justify-center text-center px-6 py-24"
    >
      <div
        className="pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-[#54D6E8]/40 to-transparent"
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto">
        <div className="font-mono-telemetry text-[11px] tracking-[0.34em] text-[#54D6E8] uppercase mb-6">
          05°38′34″N · 00°00′03″E · HARBOUR CITY OF GHANA
        </div>

        <h2 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.92] tracking-[-0.035em] text-[#F5F4EF]">
          GHANA BIG.
          <span className="block text-[#54D6E8] text-glow-cyan mt-2">
            TEMA BIGGER.
          </span>
        </h2>

        <p className="font-serif-editorial italic text-2xl sm:text-4xl md:text-5xl text-[#F5F4EF]/90 mt-6 tracking-wide">
          More Than a City. A Legacy in Motion.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onExploreMap}
            className="px-6 py-3.5 bg-[#54D6E8] text-[#080D12] font-mono-telemetry text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#7ae2f0] transition-colors cursor-pointer"
          >
            Launch Interactive 3D Map
          </button>
          <button
            type="button"
            onClick={onBackToTop}
            className="inline-flex items-center gap-2 px-5 py-3.5 glass-editorial font-mono-telemetry text-xs tracking-[0.18em] uppercase text-[#F5F4EF] hover:border-[#54D6E8]/60 transition-colors cursor-pointer"
          >
            <span>Return to Orbit</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#54D6E8]" />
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
      className="relative z-10 bg-[#080D12] border-t border-[#F5F4EF]/12 px-5 sm:px-10 lg:px-16 pt-20 pb-14"
    >
      <div className="max-w-[1540px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#F5F4EF]/10">
          <div className="lg:col-span-4 space-y-4">
            <div className="font-mono-telemetry text-[10px] tracking-[0.26em] text-[#54D6E8] uppercase">
              ABOUT THIS DIGITAL DOCUMENTARY
            </div>
            <div className="font-display text-2xl sm:text-3xl font-extrabold tracking-[0.06em] text-[#F5F4EF]">
              GHANA BIG. <span className="text-[#54D6E8]">TEMA BIGGER.</span>
            </div>
            <p className="text-sm text-[#929DA6] leading-relaxed">
              An interactive geographical and documentary celebration of Tema, Ghana — uniting
              real high-resolution aerial satellite imagery, real OpenStreetMap 3D building
              footprints, verified civic history across all 26 planned communities, and audited
              authentic photography.
            </p>
          </div>

          <div className="lg:col-span-4 space-y-3 text-xs text-[#929DA6] leading-relaxed">
            <div className="font-mono-telemetry text-[10px] tracking-[0.22em] text-[#54D6E8] uppercase">
              RESEARCH & AUTHORITATIVE SOURCES
            </div>
            <ul className="space-y-1.5">
              <li>• Tema Metropolitan Assembly (TMA) & Tema West Municipal Assembly (L.I. 2317)</li>
              <li>• Ghana Ports and Harbours Authority (GPHA) & Meridian Port Services (MPS)</li>
              <li>• Ghana Statistical Service — 2021 Population & Housing Census</li>
              <li>• TDC Ghana Ltd (Tema Development Corporation, est. 1952)</li>
              <li>• Constantinos A. Doxiadis Associates / Ekistics Master Plan (1960)</li>
              <li>• Ghana News Agency & OpenStreetMap Spatial Contributors</li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3 text-xs text-[#929DA6] leading-relaxed">
            <div className="font-mono-telemetry text-[10px] tracking-[0.22em] text-[#E5A94C] uppercase">
              AUTHENTICITY & CARTOGRAPHIC INTEGRITY
            </div>
            <p>
              Every photograph featured in this project is an individually audited, freely
              licensed authentic record of Tema, Ghana sourced from Wikimedia Commons, USAID,
              the U.S. Navy, and The National Archives UK. Where specific communities currently
              lack open-licensed ground photography, this is stated openly alongside live
              high-resolution 3D satellite views — no substitute city images or fabricated facts
              are ever used.
            </p>
            <p>
              Administrative boundaries distinguishing Tema Metropolitan Assembly, Tema West
              Municipal Assembly, Kpone-Katamanso Municipal Assembly, and Ashaiman Municipal
              Assembly are clearly noted throughout.
            </p>
          </div>
        </div>

        <div className="pt-7 flex flex-wrap items-center justify-between gap-4 font-mono-telemetry text-[10px] tracking-[0.2em] text-[#929DA6]">
          <span>05°38′34″N · 00°00′03″E · GREATER ACCRA REGION, REPUBLIC OF GHANA</span>
          <button
            type="button"
            onClick={onBackToTop}
            className="inline-flex items-center gap-2 text-[#54D6E8] hover:text-[#F5F4EF] uppercase cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
