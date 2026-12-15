/**
 * Stage 2 Visual Foundation & Design Tokens — GHANA BIG. TEMA BIGGER.
 * Strict 5-colour hierarchy: Midnight Navy & Deep Blue dominance,
 * Ice White & Muted Steel legibility, and strategic Electric Cyan highlights.
 */

export const DESIGN_TOKENS = {
  colors: {
    midnightNavy: '#050B14',
    deepBlue: '#081522',
    electricCyan: '#19D8F2',
    iceWhite: '#EAF4FA',
    mutedSteel: '#7892A8',
  },
  surfaces: {
    canvas: '#050B14',
    elevated: '#081522',
    glass: 'rgba(5, 11, 20, 0.62)',
    glassElevated: 'rgba(8, 21, 34, 0.78)',
    borderSubtle: 'rgba(120, 146, 168, 0.20)',
    borderStrong: 'rgba(234, 244, 250, 0.16)',
    borderActive: 'rgba(25, 216, 242, 0.55)',
    cyanWash: 'rgba(25, 216, 242, 0.08)',
  },
  typography: {
    families: {
      display: "'Syne', 'Manrope', sans-serif",
      editorial: "'Instrument Serif', Georgia, serif",
      body: "'Manrope', -apple-system, BlinkMacSystemFont, sans-serif",
      mono: "'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace",
    },
    scale: {
      displayHero: {
        size: 'clamp(2.15rem, 6.2vw, 6.2rem)',
        lineHeight: 0.92,
        letterSpacing: '-0.04em',
        weight: 800,
      },
      editorialLarge: {
        size: 'clamp(2.25rem, 5.2vw, 4.75rem)',
        lineHeight: 1.02,
        letterSpacing: '-0.015em',
        weight: 400,
      },
      sectionHeading: {
        size: 'clamp(1.65rem, 3vw, 2.75rem)',
        lineHeight: 1.08,
        letterSpacing: '-0.025em',
        weight: 700,
      },
      bodyLead: {
        size: 'clamp(1.05rem, 1.3vw, 1.25rem)',
        lineHeight: 1.7,
        letterSpacing: '-0.005em',
        weight: 400,
      },
      body: {
        size: 'clamp(0.9375rem, 1vw, 1rem)',
        lineHeight: 1.75,
        letterSpacing: '0em',
        weight: 400,
      },
      label: {
        size: '0.6875rem',
        lineHeight: 1.4,
        letterSpacing: '0.28em',
        weight: 500,
      },
      nav: {
        size: '0.75rem',
        lineHeight: 1.2,
        letterSpacing: '0.2em',
        weight: 500,
      },
      statistic: {
        size: 'clamp(2.25rem, 4.5vw, 4.25rem)',
        lineHeight: 0.95,
        letterSpacing: '-0.03em',
        weight: 700,
      },
    },
  },
  spacing: {
    containerMax: '1480px',
    sectionYDesktop: 'clamp(5.5rem, 10vw, 9.5rem)',
    sectionYMobile: '4rem',
  },
  zIndex: {
    canvasBase: 0,
    content: 10,
    floatingNav: 40,
    soundControls: 45,
    overlay: 60,
    modal: 80,
    curtain: 90,
  },
  motion: {
    intensityDefault: 'level-2' as const,
    intensitySignature: 'level-3' as const,
    lenisDuration: 1.15,
    easeCinema: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
} as const;

export type DesignTokens = typeof DESIGN_TOKENS;
