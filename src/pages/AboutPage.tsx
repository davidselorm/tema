import { Download, ExternalLink } from 'lucide-react';
import { ALL_ARCHIVE_PHOTOS } from '../data/mediaArchive';
import {
  NINE_SOURCE_RESEARCH_AUDIT,
  VERIFIED_GHANAIAN_STUDIOS,
} from '../data/commissioningPlan';

interface AboutPageProps {
  onOpenAssetDatabase: () => void;
}

export function AboutPage({ onOpenAssetDatabase }: AboutPageProps) {
  return (
    <div className="min-h-screen w-full bg-[#080B10] pb-24 pt-28 text-[#F4F1E9] sm:pt-36">
      <div className="mx-auto max-w-[1440px] space-y-20 px-6 sm:px-12">
        {/* Masthead */}
        <header className="border-b border-[#F4F1E9]/14 pb-12">
          <p className="font-mono-spatial text-[10px] uppercase tracking-[0.36em] text-[#C7A66A]">
            EDITORIAL CHARTER, RESEARCH METHODOLOGY & PROVENANCE
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.5rem,6.5vw,5.6rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#F4F1E9]">
            Ghana Big.{' '}
            <span className="font-editorial font-normal italic normal-case text-[#C7A66A]">
              Tema Bigger.
            </span>
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#A5ADB5] sm:text-lg">
            An international-calibre digital documentary built to represent the entire city of Tema,
            Ghana — combining geographically accurate 3D cartography, real Three.js WebGL camera
            choreography, verified public census and maritime records, and {ALL_ARCHIVE_PHOTOS.length}{' '}
            audited Tema photographs and sub-meter aerial plates.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={onOpenAssetDatabase}
              className="border border-[#C7A66A] bg-[#C7A66A] px-5 py-3 font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-[#080B10] transition-colors hover:bg-transparent hover:text-[#F4F1E9]"
            >
              Inspect Full 77-Plate Asset Database
            </button>
            <a
              href="/data/tema-image-asset-database.json"
              download="tema-image-asset-database.json"
              className="inline-flex items-center gap-2 border border-[#176080] bg-[#102A3A]/60 px-5 py-3 font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#F4F1E9] transition-colors hover:border-[#C7A66A] hover:text-[#C7A66A]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export Database JSON</span>
            </a>
          </div>
        </header>

        {/* Administrative Rigour & Sourcing */}
        <section className="grid gap-10 lg:grid-cols-12">
          <div className="border-t border-[#C7A66A]/55 pt-6 lg:col-span-6">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.3em] text-[#C7A66A]">
              ADMINISTRATIVE & GEOGRAPHICAL ACCURACY
            </p>
            <h2 className="font-editorial mt-3 text-3xl text-[#F4F1E9]">
              Three Assemblies, One Planned Legacy
            </h2>
            <p className="mt-4 text-sm leading-[1.9] text-[#A5ADB5]">
              Every page distinguishes clearly between{' '}
              <strong className="text-[#F4F1E9]">Tema Metropolitan Assembly (TMA)</strong> (177,924
              residents, 2021 Ghana Statistical Service census),{' '}
              <strong className="text-[#F4F1E9]">Tema West Municipal Assembly (TWMA)</strong>{' '}
              (196,224 residents; carved out in March 2018 under L.I. 2317 covering Communities 2, 3,
              5, 13–20, Sakumono, and Lashibi),{' '}
              <strong className="text-[#F4F1E9]">Kpone-Katamanso Municipal Assembly (KKMA)</strong>{' '}
              (Communities 23–26 and Kpone), and autonomous{' '}
              <strong className="text-[#F4F1E9]">Ashaiman Municipal Assembly</strong>.
            </p>
          </div>

          <div className="border-t border-[#176080]/70 pt-6 lg:col-span-6">
            <p className="font-mono-spatial text-[10px] uppercase tracking-[0.3em] text-[#C7A66A]">
              ZERO FABRICATION & STRICT COPYRIGHT POLICY
            </p>
            <h2 className="font-editorial mt-3 text-3xl text-[#F4F1E9]">
              100% Authentic Tema Visuals
            </h2>
            <p className="mt-4 text-sm leading-[1.9] text-[#A5ADB5]">
              Zero photographs from Accra, Kumasi, or Lagos are passed off as Tema. Zero
              AI-generated city scenes or watermarked commercial stock files are embedded. Every
              community from 01 to 26 displays unique verified plates (zero reused community images)
              and transparently flags where local street photography should be commissioned.
            </p>
          </div>
        </section>

        {/* 9-Source Research Summary */}
        <section>
          <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#C7A66A]">
            NINE-SOURCE VISUAL RESEARCH AUDIT
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {NINE_SOURCE_RESEARCH_AUDIT.map((s) => (
              <div
                key={s.source}
                className="flex flex-col justify-between border border-[#F4F1E9]/12 bg-[#102A3A]/35 p-6"
              >
                <div>
                  <div className="flex items-center justify-between font-mono-spatial text-[9px] uppercase tracking-[0.22em]">
                    <span className="text-[#C7A66A]">{s.category}</span>
                    <span className="text-[#A5ADB5]">Adopted: {s.verifiedUsableAdopted}</span>
                  </div>
                  <h3 className="font-editorial mt-2 text-2xl text-[#F4F1E9]">{s.source}</h3>
                  <p className="mt-2 font-mono-spatial text-[10px] text-[#F4F1E9]/80">
                    {s.candidatesEvaluated}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#A5ADB5]">{s.licensingNotes}</p>
                </div>
                <a
                  href={s.referenceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 font-mono-spatial text-[10px] uppercase tracking-[0.2em] text-[#C7A66A] hover:underline"
                >
                  <span>Visit Source</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Recommended Ghanaian Photography Studios */}
        <section className="border-t border-[#F4F1E9]/14 pt-14">
          <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#C7A66A]">
            RECOMMENDED GHANAIAN PHOTOGRAPHY STUDIOS & LICENSED 4K DRONE TEAMS
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {VERIFIED_GHANAIAN_STUDIOS.map((st) => (
              <div key={st.name} className="border border-[#176080]/45 bg-[#102A3A]/25 p-6">
                <h3 className="font-editorial text-2xl text-[#F4F1E9]">{st.name}</h3>
                <p className="mt-1 font-mono-spatial text-[9px] uppercase tracking-[0.2em] text-[#C7A66A]">
                  {st.specialty}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#A5ADB5]">{st.temaRelevance}</p>
                <a
                  href={st.website}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 font-mono-spatial text-[10px] uppercase tracking-[0.2em] text-[#C7A66A] hover:underline"
                >
                  <span>Portfolio</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
