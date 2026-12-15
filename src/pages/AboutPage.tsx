import { PageFrame } from '@/components/layout/PageFrame';
import { EditorialLabel } from '@/components/ui';
import { MEDIA_MANIFEST } from '@/data/media/media.registry';

export default function AboutPage() {
  return (
    <PageFrame title="About">
      <section className="mx-auto max-w-3xl px-5 pt-16 sm:px-10">
        <EditorialLabel prefix="line">About this documentary</EditorialLabel>
        <h1 className="type-chapter mt-5">
          Ghana Big. <span className="type-editorial normal-case italic">Tema Bigger.</span>
        </h1>
        <p className="type-body-lead mt-6 text-[#7892A8]">
          An interactive scrollytelling portrait of Tema, Ghana — the harbour city planned in the
          1950s and 60s, its coastline, industry and 26 numbered communities.
        </p>

        <h2 className="type-section mt-14">Our verification promise</h2>
        <p className="type-body mt-4 text-[#7892A8]">
          Every fact, coordinate and photograph is tagged <em>verified</em> or{' '}
          <em>pending verification</em>. If we cannot cite a source, we say so on the page rather
          than guess. Community locations are OpenStreetMap suburb label points, not official
          boundaries, and municipal assembly membership is pending an official source.
        </p>

        <h2 className="type-section mt-14">Data sources</h2>
        <ul className="type-body mt-4 list-disc space-y-2 pl-5 text-[#7892A8]">
          <li>
            Map and community locations: © OpenStreetMap contributors, available under the{' '}
            <a
              className="text-[#19D8F2] hover:underline"
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noreferrer"
            >
              Open Database Licence
            </a>
            .
          </li>
          <li>
            Basemap tiles:{' '}
            <a
              className="text-[#19D8F2] hover:underline"
              href="https://openfreemap.org"
              target="_blank"
              rel="noreferrer"
            >
              OpenFreeMap
            </a>{' '}
            with OpenMapTiles.
          </li>
          <li>Port of Tema (1962): Ghana Ports and Harbours Authority.</li>
          <li>Planned communities (1960 master plan): Tema Development Corporation / Doxiadis.</li>
          <li>2021 census figures: Ghana Statistical Service.</li>
        </ul>

        <h2 className="type-section mt-14">Photography credits</h2>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#7892A8]">
          {MEDIA_MANIFEST.assets.map((asset) => (
            <li key={asset.id}>
              <span className="text-[#EAF4FA]/90">{asset.title}</span> — {asset.photographer},{' '}
              {asset.license.licenseName} (
              <a
                href={asset.license.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#19D8F2] hover:underline"
              >
                source
              </a>
              )
            </li>
          ))}
        </ul>
      </section>
    </PageFrame>
  );
}
