/**
 * Core application-level metadata, creative policy, and feature switches.
 */

export const APP_CONFIG = {
  projectName: 'GHANA BIG. TEMA BIGGER.',
  subject: 'Tema, Ghana',
  stage: 'Stage 1 — Technical Architecture & Foundation',
  motion: {
    defaultIntensity: 'level-2' as const,
    allowLevel3SignatureMoments: true,
    respectReducedMotion: true,
  },
  audio: {
    /** Strictly user-initiated: audio must never autoplay on page load. */
    autoplayAllowed: false,
    defaultEnabled: false,
    defaultVolume: 0.45,
  },
  contentIntegrity: {
    allowFabricatedGeoData: false,
    allowArtificialPlaceholderPhotos: false,
    distinguishAdministrativeBoundaries: true,
  },
} as const;
