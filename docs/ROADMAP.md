# Implementation Roadmap — GHANA BIG. TEMA BIGGER.

This roadmap tracks sequential build stages against the actual state of the repository.

---

## Stage 1 — Technical Architecture & Foundation *(Completed)*
- Clean React 18 + TypeScript 5 + Vite 6 + Tailwind CSS v4 scaffold.
- Core stack installed: GSAP + ScrollTrigger, Lenis, Three.js + React Three Fiber, MapLibre GL JS, Zustand, React Router 7, Lucide React.
- Decoupled folder structure separating config, types, design tokens, animation engine, 3D infrastructure, mapping infrastructure, registries, hooks, utilities, and routes.
- Strict geographical verification schema and 9-category authentic Tema photography directory structure.
- Core documentation (`README.md`, `DESIGN_DIRECTION.md`, `ARCHITECTURE.md`, `ROADMAP.md`).

## Stage 2 — Verified Research, Geographic Data & Photography Acquisition *(In Progress)*
- **Completed:** 14 verified documentary photographs of Tema across 7 categories (`public/media/photography/`) with full photographer/licence attribution in `src/data/media/media.registry.ts`.
- **Completed:** 20 OpenStreetMap `place=suburb` label nodes plus 1 flagged approximate hint (Community 25) in `src/data/communities/communities.registry.ts`.
- **Remaining:** Remaining 5 planned communities lacking OSM suburb nodes, municipal assembly verification (TMA / Tema West / Kpone-Katamanso), and photography gaps for `roads-infrastructure` and `residential-communities`.

## Stage 3 — Design System, Typography & Global Chrome *(Completed)*
- Editorial display & body typography, dark obsidian palette (`#050B14`), Electric Cyan (`#19D8F2`) accents, and responsive type scale.
- Floating transparent navigation, sound controller primitive, `DocumentaryImage`, `ErrorBoundary`, `WebGLFallback`, and `/design-system` showcase.

## Stage 4 — Cinematic Opening & Scrollytelling Documentary Core *(Completed)*
- Black-screen cinematic opening (`CinematicOpening.tsx`) transitioning into the aerial view of Tema.
- Narrative scroll experience (`TheDescent.tsx`) closing into `JourneyContinues.tsx`.

## Stage 5 — Interactive 3D City Experience & MapLibre Geographic Explorer *(In Progress)*
- **Completed:** Interactive MapLibre GL JS explorer (`/explore`) plotting verified Tema community label nodes.
- **Remaining:** Populating `src/data/geography/locations.registry.ts` with verified landmark coordinates and expanding optional Three.js / R3F camera experiences where GPU budget permits.

## Stage 6 — All 26 Planned Community Profiles & Curated Photography Gallery *(In Progress)*
- **Completed:** Directory (`/communities`) with live search and verification-status filters, 26 dedicated community detail routes (`/communities/community-1` through `/communities/community-26`), curated landmarks page (`/landmarks`) with 7 verified plates and category filters, and filterable photography gallery (`/gallery`) with keyboard/button lightbox navigation (`ArrowLeft`, `ArrowRight`, `Esc`).
- **Remaining:** Adding sourced narrative prose, landmarks, and dedicated photography per community as primary sources are verified.

## Stage 7 — Performance Tuning, Accessibility Audit & Production Launch *(Upcoming)*
- Full desktop, tablet, and mobile responsive QA, WebGL memory/FPS profiling, reduced-motion audit, broken-asset verification, and final deployment polish.
