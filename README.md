# GHANA BIG. TEMA BIGGER.

A cinematic, interactive 3D digital documentary showcasing the entire city of **Tema, Ghana** — its harbour, coastline, indigenous heritage, industrial legacy, and original 26 planned communities.

> **Current Phase:** **Stage 1 — Technical Architecture & Foundation**. No visual sections, homepage layouts, placeholder photography, fake 3D models, or fabricated geographical datasets are implemented yet.

---

## Project Vision

**GHANA BIG. TEMA BIGGER.** is engineered to unite:

- **Cinematic Scrollytelling** — Synchronized scroll choreography (Level 2 baseline with selective Level 3 signature moments).
- **Geographically Grounded Exploration** — Accurate interactive mapping clearly distinguishing Tema's 26 original planned communities, newer wider-Tema developments, and neighbouring municipalities.
- **Interactive 3D City Experience** — Hardware-aware React Three Fiber / Three.js camera scenes paired with MapLibre GL JS and graceful 2D fallbacks.
- **Authentic Documentary Photography** — Verified, legally licensed real photographs of Tema across nine thematic archives — never generic stock or AI city substitutions.
- **Optional User-Initiated Sound** — Cinematic score and ambient city soundscapes controlled explicitly by the visitor (never autoplayed).

---

## Technology Stack

| Layer | Package | Purpose |
| --- | --- | --- |
| UI & Language | React 18, TypeScript 5 | Strongly-typed component architecture |
| Build Tooling | Vite 6 | Fast HMR development and code-split production builds |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) | Design-token-driven styling |
| Scroll & Motion | GSAP + ScrollTrigger, Lenis | Frame-synced smooth scroll and cinematic scroll timelines |
| 3D Graphics | Three.js, React Three Fiber | Interactive 3D scenes and camera choreography |
| Mapping | MapLibre GL JS | Geographically accurate interactive city exploration |
| State Management | Zustand | Lightweight decoupled stores (navigation, experience/audio, device capabilities) |
| Routing | React Router 7 (`react-router-dom`) | Client-side navigation with lazy-loaded route bundles |
| Icons | Lucide React | Crisp minimal UI iconography |

---

## Folder Structure

```text
tema/
├── docs/
│   ├── ARCHITECTURE.md            # System boundaries, lifecycle & performance architecture
│   ├── DESIGN_DIRECTION.md        # Approved colours, typography, opening, nav & audio policies
│   └── ROADMAP.md                 # Planned multi-stage build roadmap (Stages 1–7)
├── public/
│   └── media/
│       ├── audio/                 # Optional user-initiated music & ambient city sound stems
│       └── photography/           # 9 authentic Tema documentary photography categories
│           ├── aerial-drone/
│           ├── coastal-waterfront/
│           ├── harbour-port/
│           ├── industrial-areas/
│           ├── markets-businesses/
│           ├── night-photography/
│           ├── people-everyday-life/
│           ├── residential-communities/
│           └── roads-infrastructure/
└── src/
    ├── animation/                 # Lenis <-> GSAP ScrollTrigger engine & motion presets
    ├── components/
    │   ├── common/                # ErrorBoundary & WebGLFallback primitives
    │   └── layout/                # Minimal structural AppShell
    ├── config/                    # App policies, route paths & performance budgets
    ├── data/                      # Typed empty registries (communities, geography, media, narrative)
    ├── hooks/                     # Reduced-motion, device capabilities & smooth scroll hooks
    ├── maps/                      # Isolated MapLibre GL JS viewport & config contracts
    ├── pages/                     # Code-split route entry shells (unimplemented in Stage 1)
    ├── router/                    # React Router route definitions
    ├── state/                     # Zustand stores (navigation, experience/audio, device)
    ├── styles/                    # Approved design tokens (colours, z-index, motion)
    ├── three/                     # Isolated R3F SceneViewport, WebGL capabilities & camera rig
    ├── types/                     # Domain models & strict verification/provenance contracts
    └── utils/                     # Verification helpers & media path builders
```

---

## Getting Started

### Prerequisites

- **Node.js** `20+` (verified on Node `26.14.0`)
- **npm** `10+` (verified on npm `11.21.3`)

### Installation

```bash
npm install
```

### Development Commands

```bash
# Start local Vite development server
npm run dev

# Run strict TypeScript type-checking
npm run typecheck
```

### Build & Preview Commands

```bash
# Type-check and generate production bundle in dist/
npm run build

# Preview production bundle locally
npm run preview
```

---

## Key Architectural Decisions

1. **Strict Module Isolation:** 3D rendering (`src/three`), geographic mapping (`src/maps`), scroll animation (`src/animation`), state (`src/state`), and storytelling/data (`src/data`) are cleanly separated so no subsystem leaks into another.
2. **Unified RAF Clock:** Lenis smooth scrolling runs on GSAP's ticker with `ScrollTrigger.update()` synchronized on every scroll event and full cleanup on unmount.
3. **Content & Geographic Verification Guardrails:** Data contracts (`src/types/verification.types.ts`, `src/types/geography.types.ts`) require explicit `VerificationStatus`, `SourceCitation[]`, and three-tier `GeographicClassification` (`planned_community_26`, `wider_tema_development`, `neighbouring_municipality`).
4. **Device-Aware 3D & Accessibility:** WebGL capability, DPR limits, viewport tier (`mobile` / `tablet` / `desktop`), and `prefers-reduced-motion` are detected centrally in `useDeviceStore`, with `ErrorBoundary` + `WebGLFallback` protection around 3D and map viewports.
5. **No Autoplay Audio:** Audio state defaults to disabled and can only be activated through explicit user interaction.

---

## Documentation & Roadmap

- [Design Direction](./docs/DESIGN_DIRECTION.md)
- [Technical Architecture](./docs/ARCHITECTURE.md)
- [Implementation Roadmap](./docs/ROADMAP.md)
