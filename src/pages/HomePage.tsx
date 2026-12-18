import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { MeridianShell } from '@/components/meridian/MeridianShell';
import { COMMUNITIES_REGISTRY } from '@/data/communities/communities.registry';
import { GEO_LOCATIONS_REGISTRY } from '@/data/geography/locations.registry';
import { MEDIA_MANIFEST, getMediaById } from '@/data/media/media.registry';

const FILMSTRIP_CHAPTERS = [
  {
    num: '01',
    kicker: 'Maritime Gateway',
    title: 'Port of Tema',
    text: 'Deep-water harbour opened in 1962 — moving container, bulk, and regional transit cargo across West Africa.',
    mediaId: 'tema-harbour-panorama-5k-01',
    to: '/landmarks',
  },
  {
    num: '02',
    kicker: 'Expressway Spine',
    title: 'Accra–Tema Motorway',
    text: 'Concrete artery built to tether the capital directly to Tema’s industrial estates and planned communities.',
    mediaId: 'tema-accra-motorway-mist-01',
    to: '/landmarks',
  },
  {
    num: '03',
    kicker: 'Coastal Wetland',
    title: 'Sakumo Ramsar Site',
    text: 'A protected tidal lagoon squeezed between the rail corridor, beach road, and the Atlantic surf.',
    mediaId: 'tema-sakumo-ramsar-coast-road-01',
    to: '/explore',
  },
  {
    num: '04',
    kicker: 'Living Waterfront',
    title: 'Fishing Harbour',
    text: 'Artisanal wooden canoes launching daily beside commercial gantry cranes and morning fish markets.',
    mediaId: 'tema-fishing-port-usaid-wide-01',
    to: '/gallery',
  },
] as const;

const MOSAIC_IDS = [
  'tema-port-vessel-entry-5k-01',
  'tema-container-terminal-night-01',
  'tema-harbour-market-sellers-01',
  'tema-descent-cityscape-gpha-01',
  'tema-fishing-port-usaid-harbour-02',
  'tema-industrial-hub-harbour-01',
] as const;

export default function HomePage() {
  const reelRef = useRef<HTMLDivElement | null>(null);
  const heroPhoto = getMediaById('tema-port-vessel-entry-5k-01');
  const verifiedNodes = COMMUNITIES_REGISTRY.filter(
    (c) => c.coordinates?.verificationStatus === 'verified',
  ).length;

  const scrollReel = (dir: -1 | 1) => {
    if (!reelRef.current) return;
    reelRef.current.scrollBy({ left: dir * 460, behavior: 'smooth' });
  };

  return (
    <MeridianShell title="Home" surface="dark">
      {/* 1. MONUMENTAL SPLIT-FRAME HERO */}
      <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#0D0C0A]">
        {heroPhoto && (
          <img
            src={heroPhoto.path}
            alt={heroPhoto.alt}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0A] via-[#0D0C0A]/35 to-[#0D0C0A]/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0C0A]/90 via-[#0D0C0A]/25 to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-5 pb-12 pt-28 sm:px-10 sm:pb-16">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A359]/35 bg-[#0D0C0A]/60 px-3.5 py-1.5 backdrop-blur-md">
              <Compass className="h-3.5 w-3.5 text-[#D4A359]" />
              <span className="font-mono-ed text-[10px] uppercase tracking-[0.22em] text-[#D4A359]">
                Architectural Monograph · Tema, Ghana
              </span>
            </div>

            <h1 className="mt-6 font-display-ed text-[clamp(3.1rem,9.2vw,8.6rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-[#F4EFE6]">
              Tema.
              <span className="block font-serif-ed font-normal normal-case italic text-[#D4A359]">
                Meridian Zero.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F4EFE6]/80 sm:text-lg">
              Where the Greenwich Meridian meets the Gulf of Guinea — a planned modernist city,
              Ghana’s largest deep-water port, and twenty-six numbered communities documented from
              verified sources.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4A359] px-6 py-3 font-mono-ed text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D0C0A] transition-colors hover:bg-[#e3b874]"
              >
                Open Atlas <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 rounded-full border border-[#F4EFE6]/25 bg-[#0D0C0A]/50 px-6 py-3 font-mono-ed text-[11px] uppercase tracking-[0.18em] text-[#F4EFE6] backdrop-blur-md transition-colors hover:border-[#D4A359] hover:text-[#D4A359]"
              >
                View {MEDIA_MANIFEST.assets.length} Plates
              </Link>
            </div>
          </div>

          {/* Bottom quick-jump index ribbon */}
          <div className="mt-12 grid grid-cols-1 gap-px border-t border-[#F4EFE6]/15 pt-6 sm:grid-cols-3 sm:gap-6">
            <Link to="/communities" className="group flex items-baseline justify-between py-2">
              <span className="font-mono-ed text-[11px] uppercase tracking-[0.2em] text-[#F4EFE6]/60 group-hover:text-[#D4A359]">
                01 / 26 Districts
              </span>
              <span className="font-serif-ed text-xl italic text-[#F4EFE6]">
                {verifiedNodes} mapped →
              </span>
            </Link>
            <Link to="/landmarks" className="group flex items-baseline justify-between py-2">
              <span className="font-mono-ed text-[11px] uppercase tracking-[0.2em] text-[#F4EFE6]/60 group-hover:text-[#D4A359]">
                02 / Landmarks
              </span>
              <span className="font-serif-ed text-xl italic text-[#F4EFE6]">
                Harbour &amp; motorway →
              </span>
            </Link>
            <Link to="/gallery" className="group flex items-baseline justify-between py-2">
              <span className="font-mono-ed text-[11px] uppercase tracking-[0.2em] text-[#F4EFE6]/60 group-hover:text-[#D4A359]">
                03 / Visual Archive
              </span>
              <span className="font-serif-ed text-xl italic text-[#F4EFE6]">
                2K–5.6K plates →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. HORIZONTAL EDITORIAL FILMSTRIP REEL */}
      <section className="bg-[#12100D] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="font-mono-ed text-[10px] uppercase tracking-[0.24em] text-[#D4A359]">
                Chapter Reel
              </p>
              <h2 className="mt-2 font-display-ed text-3xl font-bold uppercase tracking-tight text-[#F4EFE6] sm:text-5xl">
                Four pillars of the city
              </h2>
            </div>
            <div className="hidden gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollReel(-1)}
                aria-label="Scroll chapters left"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/20 text-[#F4EFE6] transition-colors hover:border-[#D4A359] hover:text-[#D4A359]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollReel(1)}
                aria-label="Scroll chapters right"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/20 text-[#F4EFE6] transition-colors hover:border-[#D4A359] hover:text-[#D4A359]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={reelRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:px-10"
        >
          {FILMSTRIP_CHAPTERS.map((chapter) => {
            const img = getMediaById(chapter.mediaId);
            return (
              <Link
                key={chapter.num}
                to={chapter.to}
                className="group flex w-[84vw] max-w-[460px] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-[#F4EFE6]/10 bg-[#0D0C0A] transition-colors hover:border-[#D4A359]/50"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {img && (
                    <img
                      src={img.path}
                      alt={img.alt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute left-4 top-4 rounded-full bg-[#0D0C0A]/75 px-3 py-1 font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#D4A359] backdrop-blur-md">
                    {chapter.num} · {chapter.kicker}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display-ed text-2xl font-bold uppercase tracking-tight text-[#F4EFE6] transition-colors group-hover:text-[#D4A359]">
                      {chapter.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#F4EFE6]/65">{chapter.text}</p>
                  </div>
                  <span className="mt-5 font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#D4A359]">
                    Read dossier →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. WARM ALABASTER CONTRAST BREAK — MANIFESTO & FACTS LEDGER */}
      <section className="bg-[#F4EFE6] px-5 py-24 text-[#141210] sm:px-10 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="font-mono-ed text-[10px] uppercase tracking-[0.24em] text-[#C85A32]">
              Editorial Manifesto
            </p>
            <h2 className="mt-4 font-serif-ed text-[clamp(2.4rem,5.2vw,4.8rem)] leading-[1.02] tracking-[-0.02em] text-[#141210]">
              Built from a masterplan.{' '}
              <span className="italic text-[#C85A32]">Documented without guesswork.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#4A443C] sm:text-lg">
              Most portraits of African cities flatten them into stock photos. This archive does the
              opposite: every coordinate comes from OpenStreetMap or port directories, every image
              is verified to depict Tema, and every gap in the record stays openly labelled.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-px border border-[#141210]/15 bg-[#141210]/15 lg:col-span-5">
            <div className="bg-[#F4EFE6] p-6">
              <div className="font-display-ed text-4xl font-bold text-[#141210]">1962</div>
              <div className="mt-1 font-mono-ed text-[10px] uppercase tracking-[0.18em] text-[#6E675C]">
                Harbour Opened
              </div>
            </div>
            <div className="bg-[#F4EFE6] p-6">
              <div className="font-display-ed text-4xl font-bold text-[#C85A32]">26</div>
              <div className="mt-1 font-mono-ed text-[10px] uppercase tracking-[0.18em] text-[#6E675C]">
                Planned Districts
              </div>
            </div>
            <div className="bg-[#F4EFE6] p-6">
              <div className="font-display-ed text-4xl font-bold text-[#141210]">
                {MEDIA_MANIFEST.assets.length}
              </div>
              <div className="mt-1 font-mono-ed text-[10px] uppercase tracking-[0.18em] text-[#6E675C]">
                Verified Plates
              </div>
            </div>
            <div className="bg-[#F4EFE6] p-6">
              <div className="font-display-ed text-4xl font-bold text-[#141210]">
                {GEO_LOCATIONS_REGISTRY.length}
              </div>
              <div className="mt-1 font-mono-ed text-[10px] uppercase tracking-[0.18em] text-[#6E675C]">
                Mapped Landmarks
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CONTACT SHEET MOSAIC PREVIEW */}
      <section className="bg-[#0D0C0A] px-5 py-24 sm:px-10">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-ed text-[10px] uppercase tracking-[0.24em] text-[#D4A359]">
                Visual Archive Preview
              </p>
              <h2 className="mt-2 font-display-ed text-3xl font-bold uppercase tracking-tight text-[#F4EFE6] sm:text-5xl">
                Selected frames
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 font-mono-ed text-[11px] uppercase tracking-[0.2em] text-[#D4A359] hover:underline"
            >
              Open full exhibition ({MEDIA_MANIFEST.assets.length}) <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MOSAIC_IDS.map((id) => {
              const asset = getMediaById(id);
              if (!asset) return null;
              return (
                <Link
                  key={asset.id}
                  to="/gallery"
                  className="group relative overflow-hidden rounded-2xl border border-[#F4EFE6]/10"
                >
                  <img
                    src={asset.path}
                    alt={asset.alt}
                    className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0A]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                    <span className="font-display-ed text-sm font-semibold uppercase tracking-wide text-[#F4EFE6]">
                      {asset.title}
                    </span>
                    <span className="shrink-0 font-mono-ed text-[9px] text-[#D4A359]">
                      {asset.dimensions.width}px
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Atlas Callout Banner */}
          <div className="mt-16 flex flex-col justify-between gap-6 rounded-3xl border border-[#D4A359]/30 bg-[#161411] p-8 sm:flex-row sm:items-center sm:p-12">
            <div>
              <div className="flex items-center gap-2 font-mono-ed text-[10px] uppercase tracking-[0.22em] text-[#D4A359]">
                <MapPin className="h-3.5 w-3.5" /> Interactive MapLibre Atlas
              </div>
              <h3 className="mt-2 font-serif-ed text-3xl italic text-[#F4EFE6] sm:text-5xl">
                Walk the coordinates of Greater Tema.
              </h3>
            </div>
            <Link
              to="/explore"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F4EFE6] px-7 py-3.5 font-mono-ed text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D0C0A] transition-colors hover:bg-[#D4A359]"
            >
              Launch Atlas <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </MeridianShell>
  );
}
