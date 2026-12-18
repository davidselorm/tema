import { MeridianShell } from '@/components/meridian/MeridianShell';
import { MEDIA_MANIFEST } from '@/data/media/media.registry';

export default function AboutPage() {
  return (
    <MeridianShell title="Colophon" surface="light">
      <section className="mx-auto max-w-4xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
        <p className="font-mono-ed text-[10px] uppercase tracking-[0.24em] text-[#C85A32]">
          Colophon & Provenance
        </p>
        <h1 className="font-serif-ed mt-4 text-5xl leading-[0.95] text-[#141210] sm:text-7xl">
          Ghana Big. <span className="italic text-[#6E675C]">Tema Bigger.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#141210]/75">
          TEMA — Meridian 0° is a documentary atlas of Tema, Ghana: the deep-water harbour city
          planned from the 1950s and opened in 1962, its industrial belt, Ramsar wetland, and 26
          numbered residential communities.
        </p>

        <div className="mt-14 grid gap-10 border-t border-[#141210]/12 pt-10 md:grid-cols-2">
          <div>
            <h2 className="font-serif-ed text-3xl text-[#141210]">Verification Standard</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#141210]/72">
              Every fact, coordinate, and photograph is tagged <em>verified</em> or{' '}
              <em>pending verification</em>. When a reliable source cannot be cited, the interface
              says so directly rather than estimating. Community locations reflect OpenStreetMap
              suburb label points, not official municipal boundaries.
            </p>
          </div>

          <div>
            <h2 className="font-serif-ed text-3xl text-[#141210]">Geographic & Civic Sources</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#141210]/72">
              <li>
                Map & community nodes: © OpenStreetMap contributors (
                <a
                  href="https://www.openstreetmap.org/copyright"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#C85A32] hover:underline"
                >
                  Open Database Licence
                </a>
                ).
              </li>
              <li>
                Basemap tiles:{' '}
                <a
                  href="https://openfreemap.org"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#C85A32] hover:underline"
                >
                  OpenFreeMap
                </a>{' '}
                with OpenMapTiles.
              </li>
              <li>Port of Tema (1962): Ghana Ports and Harbours Authority.</li>
              <li>Planned communities (1960 master plan): Tema Development Corporation / Doxiadis.</li>
              <li>2021 census figures: Ghana Statistical Service.</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-[#141210]/12 pt-10">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-serif-ed text-3xl text-[#141210]">Photography Credits</h2>
            <span className="font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#6E675C]">
              {MEDIA_MANIFEST.assets.length} Plates
            </span>
          </div>
          <ul className="mt-6 divide-y divide-[#141210]/8 text-sm">
            {MEDIA_MANIFEST.assets.map((asset) => (
              <li
                key={asset.id}
                className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline"
              >
                <span className="font-medium text-[#141210]">{asset.title}</span>
                <span className="font-mono-ed text-[10px] uppercase tracking-[0.14em] text-[#6E675C]">
                  {asset.photographer} · {asset.license.licenseName} ·{' '}
                  <a
                    href={asset.license.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#C85A32] hover:underline"
                  >
                    Source
                  </a>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </MeridianShell>
  );
}
