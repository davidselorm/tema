import { useEffect, useState } from 'react';
import { ArrowRight, Compass, Eye, Layers, Monitor, SlidersHorizontal, Smartphone, Tablet } from 'lucide-react';
import {
  Button,
  EditorialLabel,
  FloatingNav,
  InfoPanel,
  LoadingIndicator,
  MediaTreatmentFrame,
  ScrollIndicator,
  SectionIndicator,
  SoundControl,
  TextLink,
  type NavItem,
  type SectionIndicatorItem,
} from '@/components/ui';
import { DESIGN_SYSTEM_PHOTO_SAMPLES } from '@/styles/designSystemSamples';
import { useDeviceStore } from '@/state/useDeviceStore';
import { useExperienceStore } from '@/state/useExperienceStore';

const SHOWCASE_SECTIONS: readonly SectionIndicatorItem[] = [
  { id: 'ds-overview', number: '00', label: 'Identity' },
  { id: 'ds-colour', number: '01', label: 'Colour' },
  { id: 'ds-typography', number: '02', label: 'Typography' },
  { id: 'ds-photography', number: '03', label: 'Art Direction' },
  { id: 'ds-interface', number: '04', label: 'Interface' },
  { id: 'ds-responsive', number: '05', label: 'Navigation' },
  { id: 'ds-principles', number: '06', label: 'Principles' },
];

const SHOWCASE_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Colour', to: '/design-system#ds-colour', sectionId: 'ds-colour' },
  { label: 'Typography', to: '/design-system#ds-typography', sectionId: 'ds-typography' },
  { label: 'Art Direction', to: '/design-system#ds-photography', sectionId: 'ds-photography' },
  { label: 'Interface', to: '/design-system#ds-interface', sectionId: 'ds-interface' },
  { label: 'Navigation', to: '/design-system#ds-responsive', sectionId: 'ds-responsive' },
  { label: 'Principles', to: '/design-system#ds-principles', sectionId: 'ds-principles' },
];

const PREVIEW_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Prologue', to: '#preview-prologue', sectionId: 'preview-prologue' },
  { label: 'Explore 3D', to: '#preview-explore', sectionId: 'preview-explore' },
  { label: '26 Communities', to: '#preview-communities', sectionId: 'preview-communities' },
  { label: 'Harbour', to: '#preview-harbour', sectionId: 'preview-harbour' },
  { label: 'Archive', to: '#preview-archive', sectionId: 'preview-archive' },
];

const COLOUR_SPECS = [
  {
    name: 'Midnight Navy',
    hex: '#050B14',
    rgb: '5 · 11 · 20',
    share: '65%',
    role: 'Primary Void & Cinema Canvas',
    notes: 'Dominates viewport space, opening darkness, and deep photographic shadow floors.',
    inkClass: 'text-[#EAF4FA]',
  },
  {
    name: 'Deep Blue',
    hex: '#081522',
    rgb: '8 · 21 · 34',
    share: '25%',
    role: 'Atmospheric Depth & Quiet Planes',
    notes: 'Carries subtle architectural elevation, information panels, and maritime twilight shifts.',
    inkClass: 'text-[#EAF4FA]',
  },
  {
    name: 'Ice White',
    hex: '#EAF4FA',
    rgb: '234 · 244 · 250',
    share: '5%',
    role: 'Display & Primary Reading Ink',
    notes: 'Cool-calibrated luminescence preventing harsh pure-white halation on dark screens.',
    inkClass: 'text-[#050B14]',
  },
  {
    name: 'Muted Steel',
    hex: '#7892A8',
    rgb: '120 · 146 · 168',
    share: '3%',
    role: 'Secondary Prose & Hairlines',
    notes: 'Holds captions, attribution lines, inactive nav states, and delicate 1px architectural rules.',
    inkClass: 'text-[#050B14]',
  },
  {
    name: 'Electric Cyan',
    hex: '#19D8F2',
    rgb: '25 · 216 · 242',
    share: '< 2%',
    role: 'Strategic Precision Signal',
    notes: 'Rationed exclusively for active states, focal actions, telemetry dots, and nocturne rules.',
    inkClass: 'text-[#050B14]',
  },
] as const;

const DESIGN_PRINCIPLES = [
  {
    num: '01',
    title: 'City As Protagonist',
    body: 'Interface chrome remains transparent, quiet, and peripheral. Every viewport yields visual gravity to authentic Tema photography and geography.',
  },
  {
    num: '02',
    title: 'Disciplined Darkness & Luminance',
    body: 'Midnight Navy (#050B14) and Deep Blue (#081522) occupy 90% of the visual field. Electric Cyan (#19D8F2) acts like maritime instrumentation — rare and exact.',
  },
  {
    num: '03',
    title: 'Architectural Print Geometry',
    body: 'Zero rounded SaaS cards, zero decorative gradients, zero cartoon icons. Sharp 0px frames, hairline rules, and unhurried editorial negative space.',
  },
  {
    num: '04',
    title: 'Sculptural Display Meets Editorial Serif',
    body: 'Syne projects industrial power; Instrument Serif introduces documentary poise; Manrope and IBM Plex Mono deliver effortless legibility across long reads.',
  },
  {
    num: '05',
    title: 'Documentary Honesty',
    body: 'Illustrative design studies are explicitly labelled as non-Tema samples. Verified facts, pending research, and photographic gaps remain visibly distinct.',
  },
  {
    num: '06',
    title: 'Intentional Mobile Adaptation',
    body: 'Smaller screens receive dedicated full-screen drawer navigation, compact bottom progress strips, re-proportioned display scales, and GPU-safe fallbacks.',
  },
] as const;

const LOADING_PRESETS: readonly (number | undefined)[] = [24, 68, 100, undefined];

export default function DesignSystemPage() {
  const capabilities = useDeviceStore((state) => state.capabilities);
  const audioEnabled = useExperienceStore((state) => state.audioEnabled);

  const [activeSection, setActiveSection] = useState('ds-overview');
  const [previewNavActive, setPreviewNavActive] = useState('preview-explore');
  const [inlineRailActive, setInlineRailActive] = useState('ds-photography');
  const [applyPhotoTreatment, setApplyPhotoTreatment] = useState(true);
  const [showOverlayCopy, setShowOverlayCopy] = useState(true);
  const [loadingPresetIdx, setLoadingPresetIdx] = useState(1);

  const [aerialSample, harbourSample, industrialSample, portraitSample, archSample, nocturneSample] =
    DESIGN_SYSTEM_PHOTO_SAMPLES;

  useEffect(() => {
    document.title = 'Visual Design System & Photographic Art Direction — GHANA BIG. TEMA BIGGER.';
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-32% 0px -48% 0px' },
    );

    SHOWCASE_SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: capabilities.prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const activeLoadingProgress = LOADING_PRESETS[loadingPresetIdx];

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#050B14] pb-24 text-[#EAF4FA] xl:pb-16">
      {/* Live Minimal Floating Navigation */}
      <FloatingNav
        items={SHOWCASE_NAV_ITEMS}
        activeId={activeSection}
        onSelectSection={scrollToSection}
        mode="fixed"
      />

      {/* Live Section Progress Indicator (Right Rail Desktop / Bottom Strip Mobile & Tablet) */}
      <SectionIndicator
        items={SHOWCASE_SECTIONS}
        activeId={activeSection}
        onSelect={scrollToSection}
        placement="floating"
      />

      {/* =====================================================================
          00 · CINEMATIC MONOGRAPH MASTHEAD
         ===================================================================== */}
      <section
        id="ds-overview"
        className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden px-5 pb-16 pt-24 sm:px-12 sm:pb-14 sm:pt-36"
      >
        {/* Whisper-dimmed atmospheric backdrop using illustrative twilight harbour crane plate */}
        <img
          src={harbourSample.src}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-22 photo-grade-harbour"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050B14]/88 via-[#081522]/65 to-[#050B14]"
        />
        <div className="surface-grain absolute inset-0" aria-hidden="true" />

        {/* Subtle Electric Cyan vertical meridian line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#19D8F2]/22 to-transparent lg:block"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#7892A8]/22 pb-6">
            <EditorialLabel prefix="line" accent="cyan">
              Stage 2.1 · Visual Foundation &amp; Photographic Art Direction
            </EditorialLabel>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7892A8]">
              Illustrative Visual Monograph · {capabilities.viewportTier}
            </span>
          </div>

          <div className="mt-8 grid gap-9 sm:mt-14 sm:gap-12 lg:mt-20 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="type-display text-[#EAF4FA]">
                <span className="block">GHANA BIG.</span>
                <span className="mt-1.5 block">
                  TEMA{' '}
                  <span className="font-editorial font-normal italic normal-case tracking-[-0.01em] text-[#19D8F2]">
                    Bigger.
                  </span>
                </span>
              </h1>
            </div>

            <div className="space-y-6 lg:col-span-4">
              <p className="font-editorial text-2xl italic leading-[1.2] text-[#EAF4FA] sm:text-3xl">
                Dark maritime atmosphere, monumental typography, and disciplined documentary
                framing.
              </p>
              <p className="type-body text-[#7892A8]">
                A visual system crafted for cinema scale rather than software templates — defining
                colour ratios, editorial voice, six real photographic compositions, and minimal
                floating interface primitives.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button
                  variant="primary"
                  size="md"
                  iconRight={<ArrowRight className="h-3.5 w-3.5" />}
                  onClick={() => scrollToSection('ds-photography')}
                >
                  Photographic Direction
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => scrollToSection('ds-colour')}
                >
                  Colour &amp; Type
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto mt-16 flex w-full max-w-[1440px] flex-wrap items-end justify-between gap-6 border-t border-[#7892A8]/18 pt-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7892A8]">
            Backdrop: Illustrative Twilight Cranes (Trougnouf, CC BY 4.0) · Not Tema
          </p>
          <ScrollIndicator label="Descend" onClick={() => scrollToSection('ds-colour')} />
        </div>
      </section>

      {/* =====================================================================
          01 · COLOUR ARCHITECTURE (OPEN EDITORIAL TONE BANDS)
         ===================================================================== */}
      <section
        id="ds-colour"
        className="relative border-t border-[#7892A8]/18 bg-gradient-to-b from-[#050B14] via-[#081522]/45 to-[#050B14] py-24 sm:py-36"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <EditorialLabel prefix="dot" accent="cyan">
                01 · Colour Architecture
              </EditorialLabel>
              <h2 className="type-section mt-4 text-[#EAF4FA]">
                Ninety Percent Darkness.{' '}
                <span className="font-editorial font-normal italic text-[#19D8F2]">
                  Rationed Electric Signal.
                </span>
              </h2>
            </div>
            <p className="type-body text-[#7892A8] lg:col-span-5">
              Midnight Navy and Deep Blue establish calm theatrical stillness so genuine Tema
              photography carries full tonal richness. Electric Cyan enters only where the eye must
              lock onto active state or spatial telemetry.
            </p>
          </div>

          {/* Hairline Proportional Spectrum */}
          <div className="mt-14">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#7892A8]">
              <span>Approved Proportional Balance</span>
              <span>Zero Unrelated Accent Colours</span>
            </div>
            <div className="flex h-3 w-full border border-[#7892A8]/25">
              <div className="h-full bg-[#050B14]" style={{ width: '65%' }} />
              <div className="h-full bg-[#081522]" style={{ width: '25%' }} />
              <div className="h-full bg-[#EAF4FA]" style={{ width: '5%' }} />
              <div className="h-full bg-[#7892A8]" style={{ width: '3%' }} />
              <div className="h-full bg-[#19D8F2]" style={{ width: '2%' }} />
            </div>
          </div>

          {/* Architectural Hairline Swatch Columns (no heavy card boxes) */}
          <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
            {COLOUR_SPECS.map((c) => (
              <article key={c.hex} className="flex flex-col">
                <div
                  className="flex h-40 flex-col justify-between border border-[#7892A8]/24 p-5"
                  style={{ backgroundColor: c.hex }}
                >
                  <div
                    className={`flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] ${c.inkClass}`}
                  >
                    <span>{c.share}</span>
                    <span>{c.hex}</span>
                  </div>
                  <p
                    className={`font-display text-base font-bold uppercase tracking-[-0.02em] ${c.inkClass}`}
                  >
                    {c.name}
                  </p>
                </div>
                <div className="mt-5 space-y-2 border-t border-[#7892A8]/20 pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#19D8F2]">
                    {c.role}
                  </p>
                  <p className="text-xs leading-relaxed text-[#7892A8]">{c.notes}</p>
                  <p className="pt-1 font-mono text-[10px] text-[#7892A8]/70">RGB {c.rgb}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          02 · EDITORIAL TYPOGRAPHY SYSTEM
         ===================================================================== */}
      <section id="ds-typography" className="border-t border-[#7892A8]/18 bg-[#050B14] py-24 sm:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <EditorialLabel prefix="dot" accent="cyan">
                02 · Editorial Typography
              </EditorialLabel>
              <h2 className="type-section mt-4 text-[#EAF4FA]">
                Sculptural Force,{' '}
                <span className="font-editorial font-normal italic text-[#19D8F2]">
                  Documentary Stillness.
                </span>
              </h2>
            </div>
            <p className="type-body text-[#7892A8] lg:col-span-5">
              Oversized <strong className="text-[#EAF4FA]">Syne</strong> anchors urban scale;{' '}
              <strong className="text-[#EAF4FA]">Instrument Serif</strong> delivers editorial
              elegance; <strong className="text-[#EAF4FA]">Manrope</strong> and{' '}
              <strong className="text-[#EAF4FA]">IBM Plex Mono</strong> maintain crisp legibility
              from 1440px displays down to 360px phones.
            </p>
          </div>

          <div className="mt-16 divide-y divide-[#7892A8]/18 border-y border-[#7892A8]/18">
            <div className="grid gap-6 py-12 lg:grid-cols-12 lg:items-baseline">
              <div className="space-y-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7892A8] lg:col-span-3">
                <p className="text-[#19D8F2]">Display · Syne 800</p>
                <p>clamp(2.75rem, 8vw, 7.5rem)</p>
                <p>Leading 0.90 · -0.04em</p>
              </div>
              <div className="lg:col-span-9">
                <p className="type-display break-words text-[#EAF4FA]">BUILT FOR SCALE.</p>
              </div>
            </div>

            <div className="grid gap-6 py-12 lg:grid-cols-12 lg:items-baseline">
              <div className="space-y-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7892A8] lg:col-span-3">
                <p className="text-[#19D8F2]">Editorial · Instrument Serif</p>
                <p>clamp(2.15rem, 5vw, 4.6rem)</p>
                <p>Leading 1.02 · -0.015em</p>
              </div>
              <div className="lg:col-span-9">
                <p className="type-editorial text-[#EAF4FA]">
                  Where deep water meets{' '}
                  <em className="italic text-[#19D8F2]">modern African ambition.</em>
                </p>
              </div>
            </div>

            <div className="grid gap-6 py-12 lg:grid-cols-12 lg:items-baseline">
              <div className="space-y-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7892A8] lg:col-span-3">
                <p className="text-[#19D8F2]">Section · Syne 700</p>
                <p>clamp(1.55rem, 2.8vw, 2.65rem)</p>
                <p>Leading 1.08 · -0.025em</p>
              </div>
              <div className="lg:col-span-9">
                <p className="type-section uppercase text-[#EAF4FA]">
                  CHAPTER ARCHITECTURE &amp; URBAN FORM
                </p>
              </div>
            </div>

            <div className="grid gap-6 py-12 lg:grid-cols-12 lg:items-start">
              <div className="space-y-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7892A8] lg:col-span-3">
                <p className="text-[#19D8F2]">Prose · Manrope 400</p>
                <p>Lead 19px · Body 15–16px</p>
                <p>Leading 1.75 · Measure 64ch</p>
              </div>
              <div className="max-w-2xl space-y-5 lg:col-span-9">
                <p className="type-body-lead text-[#EAF4FA]">
                  Spacious editorial prose introduces documentary context calmly before yielding
                  attention back to full-bleed photography and spatial movement.
                </p>
                <p className="type-body text-[#7892A8]">
                  Paragraph measure never exceeds 64 characters, maintaining effortless eye travel
                  and comfortable contrast between Ice White lead statements and Muted Steel
                  supporting narrative across desktop and mobile.
                </p>
              </div>
            </div>

            <div className="grid gap-6 py-12 lg:grid-cols-12 lg:items-center">
              <div className="space-y-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7892A8] lg:col-span-3">
                <p className="text-[#19D8F2]">Labels, Nav &amp; Numerals</p>
                <p>IBM Plex Mono · Manrope · Syne</p>
                <p>Tabular figures (specimen only)</p>
              </div>
              <div className="space-y-8 lg:col-span-9">
                <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                  <EditorialLabel prefix="line" accent="cyan">
                    Editorial Eyebrow
                  </EditorialLabel>
                  <EditorialLabel prefix="dot" accent="white">
                    Telemetry Cue
                  </EditorialLabel>
                  <span className="type-nav border-b border-[#19D8F2] pb-1 text-[#19D8F2]">
                    Active Nav
                  </span>
                  <span className="type-nav text-[#EAF4FA]/70">Inactive Nav</span>
                </div>

                <div className="grid grid-cols-1 gap-6 border-t border-[#7892A8]/16 pt-7 sm:grid-cols-3">
                  {[
                    { numeral: '00', unit: 'Ordinal Format', desc: 'Chapter & index numbering' },
                    { numeral: '00.0', unit: 'Metric Format', desc: 'Aligned decimal readout' },
                    { numeral: '00:00', unit: 'Coordinate Format', desc: 'Spatial telemetry display' },
                  ].map((s) => (
                    <div key={s.unit} className="border-l border-[#7892A8]/28 pl-4">
                      <p className="type-stat text-[#EAF4FA]">{s.numeral}</p>
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#19D8F2]">
                        {s.unit}
                      </p>
                      <p className="mt-1 text-xs text-[#7892A8]">{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03 · DEDICATED PHOTOGRAPHIC ART-DIRECTION SHOWCASE (REAL PHOTOGRAPHY)
         ===================================================================== */}
      <section
        id="ds-photography"
        className="border-t border-[#19D8F2]/20 bg-gradient-to-b from-[#081522]/75 via-[#050B14] to-[#081522]/65 py-24 sm:py-36"
      >
        {/* Editorial Introduction & Live Treatment Controls */}
        <div className="mx-auto max-w-[1440px] px-5 sm:px-12">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <EditorialLabel prefix="line" accent="cyan">
                03 · Photographic Art Direction Showcase
              </EditorialLabel>
              <h2 className="type-section mt-4 text-[#EAF4FA]">
                Six Real Photographic Compositions.{' '}
                <span className="font-editorial font-normal italic text-[#19D8F2]">
                  Live Grading, Scrims &amp; Type.
                </span>
              </h2>
              <p className="type-body mt-5 text-[#7892A8]">
                Every example below uses real open-licensed photography to demonstrate cropping,
                dark atmospheric overlays, tonal contrast, text legibility, and Electric Cyan
                restraint in practice.{' '}
                <strong className="font-medium text-[#EAF4FA]">
                  All six photographs are explicitly illustrative design studies — none are
                  represented as authentic Tema photography.
                </strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
              <Button
                variant={applyPhotoTreatment ? 'primary' : 'secondary'}
                size="sm"
                iconLeft={<SlidersHorizontal className="h-3.5 w-3.5" />}
                onClick={() => setApplyPhotoTreatment((v) => !v)}
              >
                {applyPhotoTreatment ? 'Treatment: On' : 'Raw Unprocessed'}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                iconLeft={<Eye className="h-3.5 w-3.5 text-[#19D8F2]" />}
                onClick={() => setShowOverlayCopy((v) => !v)}
              >
                {showOverlayCopy ? 'Hide Overlay Type' : 'Show Overlay Type'}
              </Button>
            </div>
          </div>

          {/* Transparent Non-Tema Disclaimer Line */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-y border-[#7892A8]/22 py-3.5 font-mono text-[10px] uppercase tracking-[0.22em]">
            <span className="text-[#19D8F2]">
              PROVENANCE NOTICE: ILLUSTRATIVE ART-DIRECTION STUDIES ONLY — NOT AUTHENTIC TEMA
              PHOTOGRAPHY
            </span>
            <span className="text-[#7892A8]">
              Mode: {applyPhotoTreatment ? 'Graded + Midnight Scrim' : 'Raw Comparison'}
            </span>
          </div>
        </div>

        {/* STUDY 01 — FULL-BLEED EDGE-TO-EDGE AERIAL COMPOSITION */}
        <div className="mt-16">
          <MediaTreatmentFrame
            mode={aerialSample.mode}
            presentation="bleed"
            plateCode={aerialSample.plateCode}
            illustrativeNotice="Illustrative · Not Tema"
            eyebrow={aerialSample.overlayEyebrow}
            title={aerialSample.overlayHeadline}
            subline={aerialSample.overlaySubline}
            src={aerialSample.src}
            alt={aerialSample.alt}
            applyTreatment={applyPhotoTreatment}
            showOverlayCopy={showOverlayCopy}
            caption={`${aerialSample.caption} — ${aerialSample.cyanInteraction}`}
            attribution={`Illustrative Sample · ${aerialSample.credit} · ${aerialSample.license}`}
          />
        </div>

        {/* STUDY 02 — WIDE CINEMATIC HARBOUR ANAMORPHIC 21:9 FULL-BLEED */}
        <div className="mt-24 sm:mt-32">
          <div className="mx-auto mb-8 max-w-[1440px] px-5 sm:px-12">
            <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-6">
                <EditorialLabel accent="steel">Study 02 · Wide Anamorphic Scope</EditorialLabel>
                <h3 className="font-editorial mt-2 text-3xl text-[#EAF4FA] sm:text-4xl">
                  Harbour Horizon &amp; Twilight Crane Silhouettes
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-[#7892A8] lg:col-span-6">
                {harbourSample.treatmentSummary}. {harbourSample.cyanInteraction}
              </p>
            </div>
          </div>

          <MediaTreatmentFrame
            mode={harbourSample.mode}
            presentation="bleed"
            plateCode={harbourSample.plateCode}
            illustrativeNotice="Illustrative · Not Tema"
            eyebrow={harbourSample.overlayEyebrow}
            title={harbourSample.overlayHeadline}
            subline={harbourSample.overlaySubline}
            src={harbourSample.src}
            alt={harbourSample.alt}
            applyTreatment={applyPhotoTreatment}
            showOverlayCopy={showOverlayCopy}
            caption={harbourSample.caption}
            attribution={`Illustrative Sample · ${harbourSample.credit} · ${harbourSample.license}`}
          />
        </div>

        {/* STUDY 03 & 04 — ASYMMETRIC EDITORIAL PAIRING (INDUSTRIAL 16:10 + PORTRAIT 4:5) */}
        <div className="mx-auto mt-24 max-w-[1440px] px-5 sm:mt-36 sm:px-12">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-7">
              <MediaTreatmentFrame
                mode={industrialSample.mode}
                plateCode={industrialSample.plateCode}
                illustrativeNotice="Illustrative · Not Tema"
                eyebrow={industrialSample.overlayEyebrow}
                title={industrialSample.overlayHeadline}
                subline={industrialSample.overlaySubline}
                src={industrialSample.src}
                alt={industrialSample.alt}
                applyTreatment={applyPhotoTreatment}
                showOverlayCopy={showOverlayCopy}
                caption={industrialSample.caption}
                attribution={`${industrialSample.credit} · ${industrialSample.license}`}
              />
              <p className="border-l border-[#19D8F2]/55 pl-4 font-mono text-[10px] leading-relaxed text-[#7892A8]">
                {industrialSample.treatmentSummary}
              </p>
            </div>

            <div className="space-y-5 lg:col-span-5 lg:mt-20">
              <MediaTreatmentFrame
                mode={portraitSample.mode}
                plateCode={portraitSample.plateCode}
                illustrativeNotice="Illustrative · Not Tema"
                eyebrow={portraitSample.overlayEyebrow}
                title={portraitSample.overlayHeadline}
                subline={portraitSample.overlaySubline}
                src={portraitSample.src}
                alt={portraitSample.alt}
                objectPositionClass="object-top"
                applyTreatment={applyPhotoTreatment}
                showOverlayCopy={showOverlayCopy}
                caption={portraitSample.caption}
                attribution={`${portraitSample.credit} · ${portraitSample.license}`}
              />
              <p className="border-l border-[#19D8F2]/55 pl-4 font-mono text-[10px] leading-relaxed text-[#7892A8]">
                {portraitSample.treatmentSummary}
              </p>
            </div>
          </div>
        </div>

        {/* STUDY 05 — ARCHITECTURAL 3:2 ASYMMETRIC MONOGRAPH SPREAD */}
        <div className="mx-auto mt-24 max-w-[1440px] px-5 sm:mt-36 sm:px-12">
          <div className="grid gap-10 border-t border-[#7892A8]/20 pt-14 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-4">
              <EditorialLabel prefix="dot" accent="cyan">
                Study 05 · Architectural Framing
              </EditorialLabel>
              <h3 className="font-editorial text-3xl leading-tight text-[#EAF4FA] sm:text-4xl">
                Plumb Geometry &amp; Razor-Sharp Print Edges
              </h3>
              <p className="type-body text-[#7892A8]">{archSample.caption}</p>
              <div className="space-y-2 border-t border-[#7892A8]/18 pt-5 font-mono text-[10px] leading-relaxed text-[#7892A8]">
                <p className="text-[#EAF4FA]">{archSample.treatmentSummary}</p>
                <p>{archSample.cyanInteraction}</p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <MediaTreatmentFrame
                mode={archSample.mode}
                plateCode={archSample.plateCode}
                illustrativeNotice="Illustrative · Not Tema"
                eyebrow={archSample.overlayEyebrow}
                title={archSample.overlayHeadline}
                subline={archSample.overlaySubline}
                src={archSample.src}
                alt={archSample.alt}
                applyTreatment={applyPhotoTreatment}
                showOverlayCopy={showOverlayCopy}
                attribution={`Illustrative Sample · ${archSample.credit} · ${archSample.license}`}
              />
            </div>
          </div>
        </div>

        {/* STUDY 06 — NIGHT-TIME CITY & MARITIME NOCTURNE FULL-BLEED */}
        <div className="mt-24 sm:mt-36">
          <div className="mx-auto mb-8 max-w-[1440px] px-5 sm:px-12">
            <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-6">
                <EditorialLabel prefix="line" accent="cyan">
                  Study 06 · Night-Time Composition
                </EditorialLabel>
                <h3 className="font-editorial mt-2 text-3xl text-[#EAF4FA] sm:text-4xl">
                  Midnight Navy Shadows &amp; Electric Horizon Synergy
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-[#7892A8] lg:col-span-6">
                {nocturneSample.treatmentSummary}. {nocturneSample.cyanInteraction}
              </p>
            </div>
          </div>

          <MediaTreatmentFrame
            mode={nocturneSample.mode}
            presentation="bleed"
            plateCode={nocturneSample.plateCode}
            illustrativeNotice="Illustrative · Not Tema"
            eyebrow={nocturneSample.overlayEyebrow}
            title={nocturneSample.overlayHeadline}
            subline={nocturneSample.overlaySubline}
            src={nocturneSample.src}
            alt={nocturneSample.alt}
            applyTreatment={applyPhotoTreatment}
            showOverlayCopy={showOverlayCopy}
            caption={nocturneSample.caption}
            attribution={`Illustrative Sample · ${nocturneSample.credit} · ${nocturneSample.license}`}
          />
        </div>
      </section>

      {/* =====================================================================
          04 · REUSABLE INTERFACE SYSTEM (OPEN EDITORIAL LAYOUT)
         ===================================================================== */}
      <section id="ds-interface" className="border-t border-[#7892A8]/18 bg-[#050B14] py-24 sm:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <EditorialLabel prefix="dot" accent="cyan">
                04 · Interface Primitives
              </EditorialLabel>
              <h2 className="type-section mt-4 text-[#EAF4FA]">
                Whisper-Quiet Controls,{' '}
                <span className="font-editorial font-normal italic text-[#19D8F2]">
                  Zero Dashboard Clutter.
                </span>
              </h2>
            </div>
            <p className="type-body text-[#7892A8] lg:col-span-5">
              Every reusable primitive is restrained to sharp geometry, accessible keyboard focus
              states, and clear Electric Cyan feedback.
            </p>
          </div>

          {/* Hairline Editorial Bands (no heavy dashboard boxes) */}
          <div className="mt-16 divide-y divide-[#7892A8]/18 border-y border-[#7892A8]/18">
            {/* Row 1: Buttons & Links */}
            <div className="grid gap-10 py-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <EditorialLabel accent="steel">Actions &amp; Text Links</EditorialLabel>
                <p className="mt-3 text-sm leading-relaxed text-[#7892A8]">
                  High-contrast Primary Electric Cyan actions are reserved for singular focal CTAs;
                  Secondary and Ghost variants sit quietly over photography.
                </p>
              </div>
              <div className="space-y-8 lg:col-span-8">
                <div className="flex flex-wrap items-center gap-4">
                  <Button
                    variant="primary"
                    size="md"
                    iconRight={<ArrowRight className="h-3.5 w-3.5" />}
                  >
                    Primary Action
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    iconLeft={<Compass className="h-3.5 w-3.5 text-[#19D8F2]" />}
                  >
                    Secondary Action
                  </Button>
                  <Button variant="ghost" size="sm">
                    Ghost Action
                  </Button>
                  <Button variant="secondary" size="sm" disabled>
                    Disabled
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#7892A8]/16 pt-6">
                  <TextLink href="#ds-principles">Editorial Link</TextLink>
                  <TextLink href="#ds-typography" subtle>
                    Subtle Secondary Link
                  </TextLink>
                  <TextLink href="https://tema.local" external onClick={(e) => e.preventDefault()}>
                    Attribution Link
                  </TextLink>
                </div>
              </div>
            </div>

            {/* Row 2: Sound Control, Scroll Cue & Section Rail */}
            <div className="grid gap-10 py-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <EditorialLabel accent="steel">Ambient Sound &amp; Orientation</EditorialLabel>
                <p className="mt-3 text-sm leading-relaxed text-[#7892A8]">
                  Optional soundscape controls are wired to Zustand and remain muted until explicit
                  user interaction. Section indicators orient without crowding margins.
                </p>
              </div>
              <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
                <div>
                  <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7892A8]">
                    Sound Control
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <SoundControl />
                    <SoundControl compact />
                  </div>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#19D8F2]">
                    {audioEnabled ? 'Active (User Enabled)' : 'Muted (No Autoplay)'}
                  </p>
                </div>

                <div>
                  <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7892A8]">
                    Scroll Cue
                  </p>
                  <ScrollIndicator label="Scroll" />
                </div>

                <div>
                  <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7892A8]">
                    Section Rail
                  </p>
                  <SectionIndicator
                    placement="inline"
                    items={SHOWCASE_SECTIONS.slice(1, 5)}
                    activeId={inlineRailActive}
                    onSelect={setInlineRailActive}
                  />
                </div>
              </div>
            </div>

            {/* Row 3: Loading Telemetry */}
            <div className="grid gap-10 py-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <EditorialLabel accent="steel">Loading Indicators</EditorialLabel>
                <p className="mt-3 text-sm leading-relaxed text-[#7892A8]">
                  Razor-thin Electric Cyan progress hairlines and subtle inline telemetry communicate
                  scene readiness without heavy spinner overlays.
                </p>
              </div>
              <div className="space-y-7 lg:col-span-8">
                <LoadingIndicator
                  label={
                    activeLoadingProgress === undefined
                      ? 'Streaming High-Resolution Plates'
                      : 'Scene Telemetry Progress'
                  }
                  progress={activeLoadingProgress}
                />
                <div className="flex flex-wrap items-center gap-2">
                  {['24%', '68%', '100%', 'Indeterminate'].map((label, idx) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setLoadingPresetIdx(idx)}
                      className={`cursor-pointer border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                        loadingPresetIdx === idx
                          ? 'border-[#19D8F2] bg-[#19D8F2]/12 text-[#19D8F2]'
                          : 'border-[#7892A8]/25 text-[#7892A8] hover:text-[#EAF4FA]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <LoadingIndicator variant="inline" label="Preparing Viewport" progress={68} />
              </div>
            </div>
          </div>

          {/* Provenance Information Panels */}
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            <InfoPanel
              eyebrow="Dossier Panel · Verified"
              title="Verified Spatial Record"
              verificationStatus="verified"
              accentTop
              footer="PRIMARY SOURCE CITATION SLOT"
            >
              Deep Blue (#081522) surfaces paired with a 2px Electric Cyan accent rule present
              verified geographic facts cleanly over dark backdrops.
            </InfoPanel>

            <InfoPanel
              eyebrow="Dossier Panel · Audit"
              title="Pending Verification State"
              verificationStatus="pending_verification"
              footer="RESEARCH REVIEW QUEUE"
            >
              Historical notes or civic boundaries awaiting official institutional confirmation are
              visibly marked so draft data is never mistaken for confirmed fact.
            </InfoPanel>

            <InfoPanel
              eyebrow="Dossier Panel · Transparency"
              title="Visual Gap Disclosure"
              verificationStatus="unverified"
              footer="COMMISSIONING NOTE"
            >
              When verified ground photography is unavailable for a specific neighbourhood, the
              panel discloses the gap transparently instead of substituting unrelated imagery.
            </InfoPanel>
          </div>
        </div>
      </section>

      {/* =====================================================================
          05 · FLOATING NAVIGATION & RESPONSIVE ADAPTATION
         ===================================================================== */}
      <section
        id="ds-responsive"
        className="border-t border-[#7892A8]/18 bg-gradient-to-b from-[#081522]/55 to-[#050B14] py-24 sm:py-36"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <EditorialLabel prefix="dot" accent="cyan">
                05 · Navigation &amp; Responsive Craft
              </EditorialLabel>
              <h2 className="type-section mt-4 text-[#EAF4FA]">
                Floating Over Photography.{' '}
                <span className="font-editorial font-normal italic text-[#19D8F2]">
                  Re-Engineered for Every Screen.
                </span>
              </h2>
            </div>
            <p className="type-body text-[#7892A8] lg:col-span-5">
              Select any route below to test active Electric Cyan highlights directly over real
              nocturne photography. Across tablets and phones, navigation, typography, and section
              orientation adapt intentionally.
            </p>
          </div>

          {/* Embedded Live FloatingNav over Real Illustrative Night Harbour Photo */}
          <div className="relative mt-12 overflow-hidden border border-[#7892A8]/25 bg-[#050B14]">
            <img
              src={nocturneSample.src}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 photo-grade-nocturne"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050B14]/70 via-[#050B14]/35 to-[#050B14]/88"
            />
            <div className="relative z-10 p-5 sm:p-10">
              <FloatingNav
                mode="preview"
                items={PREVIEW_NAV_ITEMS}
                activeId={previewNavActive}
                onSelectSection={setPreviewNavActive}
              />
              <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#7892A8]/25 pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#EAF4FA]/80">
                <span>
                  Active State:{' '}
                  <strong className="text-[#19D8F2]">
                    {previewNavActive.replace('preview-', '')}
                  </strong>
                </span>
                <span className="text-[#7892A8]">
                  56px Height · Backdrop Blur · Electric Cyan Active Hairline
                </span>
              </div>
            </div>
          </div>

          {/* Four-Tier Responsive Architecture */}
          <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: <Monitor className="h-4 w-4 text-[#19D8F2]" />,
                tier: 'Large Desktop',
                range: '1440px+',
                rules:
                  'Full 1440px editorial measure, full-bleed aerial cinema frames, floating right-edge vertical rail, high-DPR 3D tier.',
              },
              {
                icon: <Layers className="h-4 w-4 text-[#19D8F2]" />,
                tier: 'Laptop',
                range: '1024px – 1439px',
                rules:
                  'Fluid clamp() typography prevents vertical clipping on 720p/800p screens while keeping horizontal floating navigation crisp.',
              },
              {
                icon: <Tablet className="h-4 w-4 text-[#19D8F2]" />,
                tier: 'Tablet',
                range: '768px – 1023px',
                rules:
                  'Balanced two-column editorial spreads, full-screen drawer menu, compact bottom progress bar, medium-DPR WebGL cap.',
              },
              {
                icon: <Smartphone className="h-4 w-4 text-[#19D8F2]" />,
                tier: 'Mobile Phone',
                range: '360px – 767px',
                rules:
                  'Dedicated thumb-friendly full-screen menu drawer, compact sound icon, non-colliding photo telemetry, and low-power 2D fallback.',
              },
            ].map((bp) => (
              <div key={bp.tier} className="border-t border-[#7892A8]/28 pt-6">
                <div className="flex items-center justify-between">
                  {bp.icon}
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#19D8F2]">
                    {bp.range}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-lg font-bold uppercase text-[#EAF4FA]">
                  {bp.tier}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#7892A8]">{bp.rules}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          06 · DESIGN PRINCIPLES MANIFESTO
         ===================================================================== */}
      <section id="ds-principles" className="border-t border-[#7892A8]/18 bg-[#050B14] py-24 sm:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-12">
          <EditorialLabel prefix="line" accent="cyan">
            06 · Governing Design Principles
          </EditorialLabel>
          <h2 className="type-section mt-4 max-w-2xl text-[#EAF4FA]">
            Six Rules Protecting{' '}
            <span className="font-editorial font-normal italic text-[#19D8F2]">
              Craft Through Launch.
            </span>
          </h2>

          <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {DESIGN_PRINCIPLES.map((p) => (
              <div key={p.num} className="border-t border-[#7892A8]/28 pt-6">
                <span className="font-mono text-xs text-[#19D8F2]">{p.num}</span>
                <h3 className="font-editorial mt-2 text-2xl text-[#EAF4FA]">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#7892A8]">{p.body}</p>
              </div>
            ))}
          </div>

          <footer className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-[#7892A8]/20 pt-8 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7892A8]">
            <span>GHANA BIG. TEMA BIGGER. · STAGE 2.1 VISUAL REFINEMENT</span>
            <span className="text-[#19D8F2]">AWAITING APPROVAL FOR STAGE 3</span>
          </footer>
        </div>
      </section>
    </div>
  );
}
