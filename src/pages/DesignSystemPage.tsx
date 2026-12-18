import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { MeridianShell } from '@/components/meridian/MeridianShell';
import { getMediaById } from '@/data/media/media.registry';

interface ColorToken {
  name: string;
  cssVar: string;
  hex: string;
  role: string;
  textClass: string;
  borderClass: string;
}

const COLOR_TOKENS: readonly ColorToken[] = [
  {
    name: 'Volcanic Basalt',
    cssVar: '--color-basalt',
    hex: '#0D0C0A',
    role: 'Primary dark canvas, night plates, and footer.',
    textClass: 'text-[#F4EFE6]',
    borderClass: 'border-[#F4EFE6]/12',
  },
  {
    name: 'Basalt Soft',
    cssVar: '--color-basalt-soft',
    hex: '#161411',
    role: 'Elevated cards, drawers, and archive frames.',
    textClass: 'text-[#F4EFE6]',
    borderClass: 'border-[#F4EFE6]/12',
  },
  {
    name: 'Travertine Alabaster',
    cssVar: '--color-alabaster',
    hex: '#F4EFE6',
    role: 'Primary light surface for Districts, Dossiers, and Colophon.',
    textClass: 'text-[#141210]',
    borderClass: 'border-[#141210]/12',
  },
  {
    name: 'Warm Sand',
    cssVar: '--color-sand',
    hex: '#E7DFD1',
    role: 'Secondary light surface for callouts and hover states.',
    textClass: 'text-[#141210]',
    borderClass: 'border-[#141210]/12',
  },
  {
    name: 'Brushed Brass',
    cssVar: '--color-brass',
    hex: '#D4A359',
    role: 'Primary dark-surface accent, landmark pins, and active states.',
    textClass: 'text-[#0D0C0A]',
    borderClass: 'border-[#0D0C0A]/15',
  },
  {
    name: 'Terracotta',
    cssVar: '--color-terracotta',
    hex: '#C85A32',
    role: 'Light-surface accent, section eyebrows, and pending badges.',
    textClass: 'text-[#F4EFE6]',
    borderClass: 'border-[#F4EFE6]/15',
  },
  {
    name: 'Stone Ink',
    cssVar: '--color-stone-ink',
    hex: '#6E675C',
    role: 'Muted editorial copy and hairline captions on alabaster.',
    textClass: 'text-[#F4EFE6]',
    borderClass: 'border-[#F4EFE6]/15',
  },
];

const TYPE_SPECIMENS = [
  {
    role: 'Editorial Serif',
    family: 'Instrument Serif',
    className: 'font-serif-ed text-5xl leading-[0.95] sm:text-6xl',
    sample: 'Harbour at Zero Longitude',
    usage: 'Page titles, district dossiers, and magazine spread headings.',
  },
  {
    role: 'Display Sans',
    family: 'Syne',
    className: 'font-display-ed text-2xl font-bold uppercase tracking-[0.14em] sm:text-3xl',
    sample: 'TEMA — MERIDIAN 0°',
    usage: 'Wordmark, atlas drawer header, and compact identity labels.',
  },
  {
    role: 'Body Sans',
    family: 'Manrope',
    className: 'text-base leading-relaxed sm:text-lg',
    sample:
      'Every coordinate, landmark, and plate in this archive is traced to a named source rather than inferred.',
    usage: 'Long-form descriptions, verification notes, and dossier prose.',
  },
  {
    role: 'Technical Mono',
    family: 'IBM Plex Mono',
    className: 'font-mono-ed text-xs uppercase tracking-[0.2em]',
    sample: '5.63285°N · 0.01270°E · GHTEM · 5668×3329PX',
    usage: 'Coordinates, GMT clock, resolution badges, and provenance lines.',
  },
];

export default function DesignSystemPage() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [activeChip, setActiveChip] = useState<'all' | 'verified' | 'pending'>('all');

  const plateWide = getMediaById('tema-harbour-panorama-5k-01');
  const plateDetail = getMediaById('tema-accra-motorway-mist-01');

  const copyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      setCopiedHex(null);
    }
  };

  return (
    <MeridianShell title="Design System" surface="dark">
      {/* Header */}
      <section className="mx-auto max-w-[1440px] px-5 pt-28 sm:px-8 sm:pt-32">
        <div className="flex flex-col gap-6 border-b border-[#F4EFE6]/12 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-ed text-[10px] uppercase tracking-[0.24em] text-[#D4A359]">
              Living Specimen · Meridian 0° System
            </p>
            <h1 className="font-serif-ed mt-4 text-5xl leading-[0.95] text-[#F4EFE6] sm:text-7xl">
              Design <span className="italic text-[#D4A359]">System</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#F4EFE6]/68 sm:text-base">
              The complete visual grammar behind TEMA — Meridian 0°: alternating volcanic basalt and
              travertine alabaster surfaces, brushed brass and terracotta accents, and four paired
              typefaces engineered for documentary clarity.
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#F4EFE6]/20 px-5 py-2.5 font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#F4EFE6] transition-colors hover:border-[#D4A359] hover:text-[#D4A359]"
          >
            Back to Index <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* Color Tokens */}
      <section className="mx-auto mt-16 max-w-[1440px] px-5 sm:px-8">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-serif-ed text-4xl text-[#F4EFE6]">Surface &amp; Accent Tokens</h2>
          <span className="font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#F4EFE6]/45">
            Click swatch to copy hex
          </span>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COLOR_TOKENS.map((token) => {
            const isCopied = copiedHex === token.hex;
            return (
              <button
                key={token.hex}
                type="button"
                onClick={() => void copyHex(token.hex)}
                className={`group flex min-h-[190px] cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition-transform duration-300 hover:-translate-y-0.5 ${token.textClass} ${token.borderClass}`}
                style={{ backgroundColor: token.hex }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-ed text-[10px] uppercase tracking-[0.18em] opacity-80">
                    {token.hex}
                  </span>
                  {isCopied ? (
                    <span className="inline-flex items-center gap-1 font-mono-ed text-[9px] uppercase tracking-[0.16em]">
                      <Check className="h-3 w-3" /> Copied
                    </span>
                  ) : (
                    <Copy className="h-3.5 w-3.5 opacity-45 transition-opacity group-hover:opacity-100" />
                  )}
                </div>

                <div>
                  <p className="font-serif-ed text-3xl leading-none">{token.name}</p>
                  <p className="mt-2 text-xs leading-relaxed opacity-80">{token.role}</p>
                  <p className="mt-2 font-mono-ed text-[9px] opacity-60">{token.cssVar}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Typography Scale */}
      <section className="mx-auto mt-20 max-w-[1440px] px-5 sm:px-8">
        <h2 className="font-serif-ed text-4xl text-[#F4EFE6]">Typography Pairing</h2>
        <div className="mt-8 divide-y divide-[#F4EFE6]/10 rounded-2xl border border-[#F4EFE6]/12 bg-[#161411]">
          {TYPE_SPECIMENS.map((spec) => (
            <div
              key={spec.role}
              className="grid gap-4 p-6 lg:grid-cols-12 lg:items-center lg:p-8"
            >
              <div className="lg:col-span-3">
                <p className="font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#D4A359]">
                  {spec.role}
                </p>
                <p className="mt-1 text-sm text-[#F4EFE6]/75">{spec.family}</p>
              </div>
              <div className="lg:col-span-6">
                <p className={`${spec.className} text-[#F4EFE6]`}>{spec.sample}</p>
              </div>
              <div className="lg:col-span-3">
                <p className="text-xs leading-relaxed text-[#F4EFE6]/55">{spec.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Surface Polarity & Interactive Controls */}
      <section className="mx-auto mt-20 max-w-[1440px] px-5 sm:px-8">
        <h2 className="font-serif-ed text-4xl text-[#F4EFE6]">Surface Polarity &amp; Controls</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Dark Surface Sample */}
          <div className="rounded-2xl border border-[#F4EFE6]/12 bg-[#0D0C0A] p-7">
            <p className="font-mono-ed text-[10px] uppercase tracking-[0.22em] text-[#D4A359]">
              Dark Canvas · Basalt + Brass
            </p>
            <h3 className="font-serif-ed mt-3 text-3xl text-[#F4EFE6]">
              Atlas, Landmarks &amp; Archive
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#F4EFE6]/68">
              High-contrast framing built for map tiles, night port photography, and fullscreen
              plate inspection.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {(['all', 'verified', 'pending'] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveChip(id)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 font-mono-ed text-[10px] uppercase tracking-[0.18em] transition-colors ${
                    activeChip === id
                      ? 'border-[#D4A359] bg-[#D4A359] text-[#0D0C0A]'
                      : 'border-[#F4EFE6]/18 text-[#F4EFE6]/70 hover:border-[#F4EFE6]/50'
                  }`}
                >
                  {id}
                </button>
              ))}
            </div>
          </div>

          {/* Light Surface Sample */}
          <div className="rounded-2xl border border-[#141210]/12 bg-[#F4EFE6] p-7 text-[#141210]">
            <p className="font-mono-ed text-[10px] uppercase tracking-[0.22em] text-[#C85A32]">
              Light Canvas · Alabaster + Terracotta
            </p>
            <h3 className="font-serif-ed mt-3 text-3xl text-[#141210]">
              Districts, Dossiers &amp; Colophon
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#141210]/72">
              Calm daylight legibility for structured directories, tabular coordinates, and source
              citations.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex items-center rounded-full bg-[#141210] px-4 py-1.5 font-mono-ed text-[10px] uppercase tracking-[0.18em] text-[#F4EFE6]">
                Primary Action
              </span>
              <span className="inline-flex items-center rounded-full border border-[#141210]/20 px-4 py-1.5 font-mono-ed text-[10px] uppercase tracking-[0.18em] text-[#6E675C]">
                Secondary Pill
              </span>
              <span className="inline-flex items-center rounded-full border border-[#C85A32]/40 px-4 py-1.5 font-mono-ed text-[10px] uppercase tracking-[0.18em] text-[#C85A32]">
                Pending Verification
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Photography Ratios */}
      <section className="mx-auto mt-20 max-w-[1440px] px-5 pb-24 sm:px-8">
        <h2 className="font-serif-ed text-4xl text-[#F4EFE6]">Documentary Framing Ratios</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <figure className="overflow-hidden rounded-2xl border border-[#F4EFE6]/10 bg-[#161411] lg:col-span-7">
            {plateWide && (
              <img
                src={plateWide.path}
                alt={plateWide.alt}
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
            )}
            <figcaption className="flex items-center justify-between px-5 py-3 font-mono-ed text-[9px] uppercase tracking-[0.18em] text-[#F4EFE6]/55">
              <span>16:10 · Landmark Spread</span>
              <span>{plateWide ? `${plateWide.dimensions.width}×${plateWide.dimensions.height}` : 'Plate'}</span>
            </figcaption>
          </figure>

          <figure className="overflow-hidden rounded-2xl border border-[#F4EFE6]/10 bg-[#161411] lg:col-span-5">
            {plateDetail && (
              <img
                src={plateDetail.path}
                alt={plateDetail.alt}
                className="aspect-[3/2] w-full object-cover"
                loading="lazy"
              />
            )}
            <figcaption className="flex items-center justify-between px-5 py-3 font-mono-ed text-[9px] uppercase tracking-[0.18em] text-[#F4EFE6]/55">
              <span>3:2 · Archive Card</span>
              <span>{plateDetail ? `${plateDetail.dimensions.width}×${plateDetail.dimensions.height}` : 'Plate'}</span>
            </figcaption>
          </figure>
        </div>
      </section>
    </MeridianShell>
  );
}
