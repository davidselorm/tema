# Design Direction & Visual Foundation — GHANA BIG. TEMA BIGGER.

This document records the approved Stage 1 creative direction and finalized **Stage 2 Visual Foundation & Design System** (inspectable live at `/design-system`).

---

## 1. Disciplined Colour System

No unrelated accent colours are permitted. Dark maritime tones anchor 90% of visual weight:

| Token | Hex | Visual Weight | Role |
| --- | --- | --- | --- |
| **Midnight Navy** | `#050B14` | ~65% | Primary cinema canvas, opening void, dark vignette anchor |
| **Deep Blue** | `#081522` | ~25% | Elevated panels, atmospheric ocean depth, hover surfaces |
| **Ice White** | `#EAF4FA` | ~5% | Primary display & reading typography (avoids pure-white halation) |
| **Muted Steel** | `#7892A8` | ~3% | Secondary body prose, captions, quiet `1px` hairlines (`18–25%` alpha) |
| **Electric Cyan** | `#19D8F2` | `<2%` | Strategic precision accent: active nav states, focal CTA, telemetry dots, focus rings |

---

## 2. Finalized Typography System

Chosen specifically to avoid generic startup aesthetics while delivering architectural scale, documentary elegance, and dark-mode legibility:

| Role | Typeface | Weight | Fluid Scale | Leading / Tracking |
| --- | --- | --- | --- | --- |
| **Display Headlines** | **Syne** | `800` | `clamp(2.75rem, 8vw, 7.5rem)` | `0.90` / `-0.04em` |
| **Large Editorial Headings** | **Instrument Serif** | `400` / *Italic* | `clamp(2.15rem, 5vw, 4.6rem)` | `1.02` / `-0.015em` |
| **Section Headings** | **Syne** | `700` | `clamp(1.55rem, 2.8vw, 2.65rem)` | `1.08` / `-0.025em` |
| **Body Lead / Body Text** | **Manrope** | `400` | `15–16px` (Lead `18–20px`) | `1.75` / `0em` |
| **Navigation Typography** | **Manrope** | `500` | `11.5px` uppercase | `1.20` / `+0.20em` |
| **Small Labels & Telemetry** | **IBM Plex Mono** | `500` | `11px` uppercase | `1.40` / `+0.28em` |
| **Numbers & Statistics** | **Syne** (`tabular-nums`) | `700` | `clamp(2.15rem, 4.4vw, 4.1rem)` | `0.95` / `-0.03em` |

---

## 3. Photographic Language (6 Framing Modes)

Defined in `src/styles/photography.ts` and enforced via `src/components/ui/MediaTreatmentFrame.tsx` with sharp `0px` photographic edges, dark legibility scrims, and subtle analog grain:

1. **Full-Screen Aerial (`aerial-hero`)** — `16:9` / `100vh`, dual zenith/nadir dark scrim preserving an unobstructed horizon.
2. **Wide Cinematic Harbour (`harbour-scope`)** — `21:9` anamorphic scope highlighting gantries, vessels, and breakwaters.
3. **Atmospheric Industrial (`industrial-plate`)** — `16:10` architectural plate with bottom-left diagonal scrim for telemetry.
4. **Documentary Portrait (`documentary-portrait`)** — `4:5` editorial vertical ratio preserving natural skin tones with zero heavy colour tint.
5. **Architectural Study (`architectural-frame`)** — `3:2` medium-format print framing with external caption bar.
6. **Night Photography (`nocturne-plate`)** — `16:9` deep shadow floor with whisper-thin Electric Cyan bottom horizon rule.

---

## 4. Interface, Opening, Navigation & Audio Policies

- **Opening Concept (Stage 4):** Black-screen cinematic reveal gradually introducing an authentic aerial view of Tema.
- **Navigation (`FloatingNav`):** Minimal, transparent, floating (`56px` height) with subtle Electric Cyan active indicators on desktop; reworked into a dedicated full-screen editorial drawer on mobile/tablet (`< 1024px`).
- **Section Progress (`SectionIndicator`):** Right-edge vertical hairline rail on large desktops (`>= 1280px`), adapting cleanly to a compact bottom progress strip on smaller screens.
- **Sound Policy (`SoundControl`):** Strictly user-initiated optional cinematic score and ambient city soundscapes wired to Zustand (`audioEnabled: false` by default; never autoplays).
- **Animation Intensity:** Cinematic Level 2 baseline with selected Level 3 signature moments, fully respecting `prefers-reduced-motion: reduce`.
