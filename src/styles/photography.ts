/**
 * Photographic Language Specifications — GHANA BIG. TEMA BIGGER.
 * Governs aspect ratio, optical grading, dark legibility scrims, and text safe zones
 * for authentic documentary Tema photography across all 6 visual modes.
 */

export type PhotoTreatmentMode =
  | 'aerial-hero'
  | 'harbour-scope'
  | 'industrial-plate'
  | 'documentary-portrait'
  | 'architectural-frame'
  | 'nocturne-plate';

export interface PhotoTreatmentSpec {
  mode: PhotoTreatmentMode;
  label: string;
  aspectClass: string;
  aspectRatioLabel: string;
  gradeClass: string;
  overlayClass: string;
  cropRule: string;
  textLegibilityRule: string;
  usageGuidance: string;
}

export const PHOTO_TREATMENTS: Record<PhotoTreatmentMode, PhotoTreatmentSpec> = {
  'aerial-hero': {
    mode: 'aerial-hero',
    label: 'Full-Screen Aerial',
    aspectClass: 'aspect-[16/9]',
    aspectRatioLabel: '16:9 / 100vh Full-Bleed',
    gradeClass: 'photo-grade-aerial',
    overlayClass:
      'bg-gradient-to-b from-[#050B14]/78 via-[#050B14]/12 to-[#050B14]/92',
    cropRule: 'Centre-horizon lock; never crop coastline or urban grid geometry abruptly.',
    textLegibilityRule:
      'Dual zenith/nadir dark scrim preserves an open photographic horizon while holding >= 7:1 contrast for display type.',
    usageGuidance: 'Reserved for full-bleed city overviews, aerial descents, and opening reveals.',
  },
  'harbour-scope': {
    mode: 'harbour-scope',
    label: 'Wide Cinematic Harbour',
    aspectClass: 'aspect-[21/9]',
    aspectRatioLabel: '21:9 Anamorphic Scope',
    gradeClass: 'photo-grade-harbour',
    overlayClass:
      'bg-gradient-to-t from-[#050B14]/88 via-[#081522]/24 to-[#050B14]/45',
    cropRule: 'Emphasize horizontal gantry lines, breakwaters, vessels, and ocean horizons.',
    textLegibilityRule:
      'Bottom-weighted Midnight Navy fade anchors widescreen captions cleanly along the lower third.',
    usageGuidance: 'Used for maritime operations, port berths, and long coastal panoramas.',
  },
  'industrial-plate': {
    mode: 'industrial-plate',
    label: 'Atmospheric Industrial',
    aspectClass: 'aspect-[16/10]',
    aspectRatioLabel: '16:10 Architectural Plate',
    gradeClass: 'photo-grade-industrial',
    overlayClass:
      'bg-gradient-to-tr from-[#050B14]/88 via-[#081522]/28 to-transparent',
    cropRule: 'Preserve vertical smokestacks, cranes, steel geometry, and structural scale.',
    textLegibilityRule:
      'Diagonal bottom-left shadow scrim supports tabular metrics without dulling highlight detail.',
    usageGuidance: 'Designed for manufacturing, energy, rail infrastructure, and heavy industry.',
  },
  'documentary-portrait': {
    mode: 'documentary-portrait',
    label: 'Documentary Portrait',
    aspectClass: 'aspect-[4/5]',
    aspectRatioLabel: '4:5 Editorial Portrait',
    gradeClass: 'photo-grade-portrait',
    overlayClass:
      'bg-gradient-to-t from-[#050B14]/76 via-transparent to-transparent',
    cropRule: 'Eye-line positioned in the upper third; zero distortion or heavy colour tint over skin.',
    textLegibilityRule:
      'Minimal low-edge vignette keeps human subjects unobstructed; metadata sits beneath the print edge.',
    usageGuidance: 'Dedicated to residents, artisans, market life, and community human stories.',
  },
  'architectural-frame': {
    mode: 'architectural-frame',
    label: 'Architectural Study',
    aspectClass: 'aspect-[3/2]',
    aspectRatioLabel: '3:2 Medium-Format Print',
    gradeClass: 'photo-grade-architectural',
    overlayClass:
      'bg-gradient-to-t from-[#050B14]/72 via-transparent to-[#050B14]/25',
    cropRule: 'Keep vertical building edges plumb; razor-sharp 0px corners like gallery prints.',
    textLegibilityRule:
      'Restrained edge fade paired with an external caption bar for clean architectural inspection.',
    usageGuidance: 'Built for community buildings, civic landmarks, schools, and urban planning essays.',
  },
  'nocturne-plate': {
    mode: 'nocturne-plate',
    label: 'Night Photography',
    aspectClass: 'aspect-[16/9]',
    aspectRatioLabel: '16:9 Cinema Nocturne',
    gradeClass: 'photo-grade-nocturne',
    overlayClass:
      'bg-gradient-to-b from-[#050B14]/55 via-transparent to-[#050B14]/90',
    cropRule: 'Maintain deep Midnight Navy shadow floors while protecting practical street & harbour lights.',
    textLegibilityRule:
      'Dark lower anchor + whisper-thin Electric Cyan structural rule separates night frames from the page.',
    usageGuidance: 'Reserved for illuminated port shifts, motorway arteries, and evening city atmosphere.',
  },
};
