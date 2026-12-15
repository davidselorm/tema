# Implementation Roadmap — GHANA BIG. TEMA BIGGER.

This roadmap defines the planned sequential build stages. Only **Stage 1** is complete; Stages 2 through 7 await approval and will be executed deliberately in order.

---

## Stage 1 — Technical Architecture & Foundation *(Completed)*
- Clean React + TypeScript + Vite + Tailwind CSS v4 scaffold.
- Installation of core stack: GSAP + ScrollTrigger, Lenis, Three.js + React Three Fiber, MapLibre GL JS, Zustand, React Router, Lucide React.
- Decoupled folder structure separating config, types, design tokens, animation engine, 3D infrastructure, mapping infrastructure, registries, hooks, utilities, and routes.
- Strict geographical verification schema and 9-category authentic Tema photography directory structure.
- Core documentation (`README.md`, `DESIGN_DIRECTION.md`, `ARCHITECTURE.md`, `ROADMAP.md`).

## Stage 2 — Verified Research, Geographic Data & Photography Acquisition *(Next — Pending Approval)*
- Research and verify accurate Tema geography, municipal distinctions (TMA, Tema West, Kpone-Katamanso, neighbouring areas), history, maritime data, and institutions from reliable primary sources.
- Conduct multi-source legal acquisition and visual QA of genuine Tema photography across all 9 categories (`public/media/photography/`).
- Populate verified registries in `src/data/` and explicitly document any remaining community photography gaps for local commissioning.

## Stage 3 — Design System, Typography & Global Chrome
- Finalize editorial display & body typography loading and responsive type scale.
- Build minimal floating transparent navigation with Electric Cyan (`#19D8F2`) active states, mobile navigation drawer, visible user-initiated sound controller, and accessible UI primitives.

## Stage 4 — Cinematic Opening & Scrollytelling Documentary Core
- Implement the black-screen cinematic reveal opening into an authentic aerial view of Tema.
- Choreograph GSAP ScrollTrigger + Lenis narrative chapters (Cinematic Level 2 baseline with selective Level 3 signature transitions) and responsive mobile alternatives.

## Stage 5 — Interactive 3D City Experience & MapLibre Geographic Explorer
- Build geographically grounded MapLibre GL JS exploration covering Tema's 26 planned communities, harbour, coastline, roads, and landmarks.
- Integrate purposeful, photorealistic Three.js / React Three Fiber 3D camera experiences with GPU budget management and 2D WebGL fallbacks.

## Stage 6 — All 26 Planned Community Profiles & Curated Photography Gallery
- Build the interactive 26-community directory and dedicated pages (`/communities/community-1` through `/communities/community-26`) with verified descriptions, photography collections, map locations, and neighbouring community navigation.
- Build the filterable photographic gallery, full-screen lightbox viewer, attribution panels, and optional ambient audio integration.

## Stage 7 — Performance Tuning, Accessibility Audit & Production Launch
- Full desktop, tablet, and mobile responsive testing, WebGL memory/FPS profiling, reduced-motion QA, broken-asset verification, and production deployment.
