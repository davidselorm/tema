import type { PhotoTreatmentMode } from './photography';

/**
 * Illustrative photographic samples used EXCLUSIVELY inside the Stage 2.1
 * Design System Showcase to visually demonstrate cropping, tonal grading,
 * dark legibility overlays, and Electric Cyan interplay.
 *
 * STRICT PROVENANCE RULE: None of these files represent authentic Tema photography.
 * Authentic Tema photography will live strictly under public/media/photography/ in Stage 3+.
 */
export interface DesignSystemPhotoSample {
  mode: PhotoTreatmentMode;
  plateCode: string;
  src: string;
  alt: string;
  overlayEyebrow: string;
  overlayHeadline: string;
  overlaySubline: string;
  caption: string;
  credit: string;
  license: string;
  treatmentSummary: string;
  cyanInteraction: string;
}

export const DESIGN_SYSTEM_PHOTO_SAMPLES: readonly DesignSystemPhotoSample[] = [
  {
    mode: 'aerial-hero',
    plateCode: 'STUDY 01 · AERIAL',
    src: '/media/design-system-samples/aerial-hero-sample.jpg',
    alt: 'Illustrative aerial harbour pier and coastal waterway study (not Tema)',
    overlayEyebrow: 'Full-Screen Aerial Composition · 16:9 / Viewport Bleed',
    overlayHeadline: 'Scale From Altitude.',
    overlaySubline:
      'Dual zenith and nadir Midnight Navy scrims leave the coastal horizon completely unobstructed while securing AAA display legibility.',
    caption:
      'Centre-horizon composition locks water and engineered piers cleanly across desktop and mobile without harsh edge crops.',
    credit: 'Steve Fischer (Wikimedia Commons)',
    license: 'Public Domain',
    treatmentSummary: 'Contrast 1.06 · Saturation 1.04 · Brightness 0.95 · Dual zenith/nadir scrim',
    cyanInteraction: 'Electric Cyan (#19D8F2) acts solely as a precision beacon dot and hairline anchor against sea-teal water.',
  },
  {
    mode: 'harbour-scope',
    plateCode: 'STUDY 02 · HARBOUR',
    src: '/media/design-system-samples/harbour-scope-sample.jpg',
    alt: 'Illustrative twilight container cranes silhouetted along a wide port horizon (not Tema)',
    overlayEyebrow: 'Wide Cinematic Harbour · 21:9 Anamorphic Scope',
    overlayHeadline: 'Maritime Steel at Dusk.',
    overlaySubline:
      'Anamorphic widescreen framing accentuates horizontal crane silhouettes and berth lights along the lower-third Midnight Navy fade.',
    caption:
      'Wide scope cropping eliminates foreground clutter while allowing vertical gantry geometry to puncture the twilight sky.',
    credit: 'Trougnouf (Wikimedia Commons)',
    license: 'CC BY 4.0',
    treatmentSummary: 'Contrast 1.08 · Saturation 1.02 · Brightness 0.94 · Bottom-weighted fade',
    cyanInteraction: 'Electric Cyan hairline rules echo pinpoints of twilight harbour illumination without overpowering warm crane lights.',
  },
  {
    mode: 'industrial-plate',
    plateCode: 'STUDY 03 · INDUSTRIAL',
    src: '/media/design-system-samples/industrial-plate-sample.jpg',
    alt: 'Illustrative monumental steel blast furnace and industrial smokestacks (not Tema)',
    overlayEyebrow: 'Atmospheric Industrial · 16:10 Architectural Plate',
    overlayHeadline: 'Monumental Engineering.',
    overlaySubline:
      'Diagonal bottom-left scrim creates an effortless dark pocket for narrative copy while keeping riveted steel silhouettes razor sharp.',
    caption:
      'Restrained saturation (-4%) calms harsh daytime sky glare so structural ironwork and concrete stacks integrate seamlessly into Deep Blue.',
    credit: 'Dietmar Rabich (Wikimedia Commons)',
    license: 'CC BY-SA 4.0',
    treatmentSummary: 'Contrast 1.10 · Saturation 0.96 · Brightness 0.93 · Diagonal lower-left scrim',
    cyanInteraction: 'Muted Steel hairlines frame structural rhythm; Electric Cyan tags mark technical callouts with high contrast.',
  },
  {
    mode: 'documentary-portrait',
    plateCode: 'STUDY 04 · PORTRAIT',
    src: '/media/design-system-samples/documentary-portrait-sample.jpg',
    alt: 'Illustrative natural-light documentary portrait with warm skin tones (not Tema)',
    overlayEyebrow: 'Documentary Portrait · 4:5 Editorial Vertical',
    overlayHeadline: 'Human Presence, Unfiltered.',
    overlaySubline:
      'Zero cool tint distortion over human skin — natural warmth stands prominently against the surrounding Midnight Navy frame.',
    caption:
      'Eye-line anchored in the upper third with only a whisper-quiet low-edge vignette so typography never encroaches on the subject.',
    credit: 'RForster (Wikimedia Commons)',
    license: 'CC BY-SA 4.0',
    treatmentSummary: 'Contrast 1.03 · Saturation 1.02 · Natural skin-tone preservation · Minimal bottom edge fade',
    cyanInteraction: 'Electric Cyan stays completely off the subject, appearing only in external editorial metadata beneath the print edge.',
  },
  {
    mode: 'architectural-frame',
    plateCode: 'STUDY 05 · ARCHITECTURE',
    src: '/media/design-system-samples/architectural-frame-sample.jpg',
    alt: 'Illustrative upward geometric glass and steel architectural facade study (not Tema)',
    overlayEyebrow: 'Architectural Study · 3:2 Medium-Format Print',
    overlayHeadline: 'Disciplined Urban Geometry.',
    overlaySubline:
      'Sharp 0px print corners echo architectural mullions and structural symmetry without rounded card softness.',
    caption:
      'Balanced edge contrast keeps glass reflections cool and crisp, harmonizing naturally with Deep Blue (#081522) and Muted Steel.',
    credit: 'Dietmar Rabich (Wikimedia Commons)',
    license: 'CC BY-SA 4.0',
    treatmentSummary: 'Contrast 1.06 · Saturation 1.01 · Brightness 0.96 · Plumb 0px gallery framing',
    cyanInteraction: 'Architectural cool glass reflections mirror Electric Cyan micro-indicators without visual tension.',
  },
  {
    mode: 'nocturne-plate',
    plateCode: 'STUDY 06 · NOCTURNE',
    src: '/media/design-system-samples/nocturne-plate-sample.jpg',
    alt: 'Illustrative illuminated container terminal reflected in dark night water (not Tema)',
    overlayEyebrow: 'Night-Time City & Maritime · 16:9 Cinema Nocturne',
    overlayHeadline: 'After Dark, Still in Motion.',
    overlaySubline:
      'Deep Midnight Navy sky blends imperceptibly into the page canvas while practical floodlights and reflections carry full luminance.',
    caption:
      'A whisper-thin Electric Cyan bottom horizon hairline anchors nocturnal darkness without interrupting water reflections.',
    credit: 'Dllu (Wikimedia Commons)',
    license: 'CC BY-SA 4.0',
    treatmentSummary: 'Contrast 1.08 · Brightness 0.97 · Deep #050B14 shadow floor · Cyan horizon rule',
    cyanInteraction: 'Nocturne frames deliver the strongest synergy with #050B14 canvas darkness and luminous Electric Cyan telemetry.',
  },
] as const;
