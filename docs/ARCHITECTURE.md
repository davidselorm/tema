# Technical Architecture — GHANA BIG. TEMA BIGGER.

## 1. Core Architectural Principle: Strict Separation of Concerns

To prevent a complex 3D, mapping, and scrollytelling application from tangling into an unmaintainable monolith, the codebase is partitioned into decoupled vertical domains:

| Layer | Location | Responsibility | Forbidden Coupling |
| --- | --- | --- | --- |
| **Configuration** | `src/config/` | Routes, feature policies, viewport/DPR budgets | No React rendering or WebGL calls |
| **Domain Types** | `src/types/` | Pure TypeScript models & verification contracts | No runtime dependencies |
| **Design Tokens** | `src/styles/tokens.ts`, `src/index.css` | Colour tokens, z-index layers, motion defaults | No page layout logic |
| **State** | `src/state/` | Lightweight Zustand stores (navigation, audio/experience, device capability) | No direct Three.js/MapLibre instances stored in React state |
| **Animation Engine** | `src/animation/` | Lenis smooth scroll synced cleanly with GSAP ticker & ScrollTrigger | No Three.js mesh logic or data fetching |
| **3D Engine** | `src/three/` | R3F `SceneViewport`, WebGL capability detector, camera rig math, GPU resource disposal | No narrative copy or community datasets |
| **Mapping Engine** | `src/maps/` | MapLibre GL JS `MapViewport` shell & map camera config | No hardcoded fabricated coordinates |
| **Verified Data** | `src/data/` | Typed registries for communities, locations, media, and narrative chapters | Zero unverified facts disguised as verified |
| **Routing & Pages** | `src/router/`, `src/pages/` | React Router v7 with `React.lazy` code splitting | Heavy 3D/map chunks never bundled eagerly into shell |

---

## 2. Lenis + GSAP ScrollTrigger Integration

`src/animation/scrollEngine.ts` owns the single scroll synchronization loop:

1. Registers `ScrollTrigger` once.
2. Connects `lenis.on('scroll', ScrollTrigger.update)` so pinned and scrubbed ScrollTrigger scenes stay frame-accurate.
3. Drives `lenis.raf(time * 1000)` from `gsap.ticker.add(...)` with `gsap.ticker.lagSmoothing(0)` so animations and smooth scroll share one unified RAF clock.
4. Returns a deterministic `destroy()` teardown that removes the ticker listener, unbinds scroll handlers, and disposes Lenis.
5. Automatically bypasses smooth-wheel inertia when `prefers-reduced-motion: reduce` is active.

---

## 3. Geographical & Content Integrity Model

Every dataset follows `src/types/verification.types.ts` and `src/types/geography.types.ts`:

- **Mandatory Three-Tier Geographic Classification (`GeographicClassification`):**
  1. `planned_community_26` — Tema's original 26 planned communities (`community-1` through `community-26`).
  2. `wider_tema_development` — Newer urban estates, industrial areas, port zones, and associated settlements within the wider Tema area.
  3. `neighbouring_municipality` — Distinct neighbouring municipalities (e.g., Tema West Municipal Assembly, Kpone-Katamanso, Ashaiman) documented clearly without falsely conflating them with Tema Metropolitan Assembly.
- **Explicit Provenance (`VerifiableField<T>`):** Facts, coordinates, historical statements, and community features carry a `VerificationStatus` (`verified`, `pending_verification`, or `unverified`) and `SourceCitation[]`.

---

## 4. Performance, GPU & Accessibility Safeguards

- **Chunk Splitting (`vite.config.ts`):** `react`, `motion` (`gsap` + `lenis`), `three` (`three` + `@react-three/fiber`), and `maplibre` (`maplibre-gl`) are split into dedicated vendor chunks alongside route-level `React.lazy()` loading.
- **Adaptive Quality Tiers (`src/three/webglCapabilities.ts`):** Detects WebGL2, WebGL, viewport tier (`mobile` / `tablet` / `desktop`), and `prefers-reduced-motion` to derive `qualityTier` (`fallback-2d`, `low`, `medium`, `high`) and cap DPR (`1`, `1.5`, `2`).
- **Graceful WebGL Fallbacks:** Both `SceneViewport` and `MapViewport` check capabilities and wrap rendering in an `ErrorBoundary`, automatically rendering `WebGLFallback` or custom 2D fallbacks when WebGL is unavailable.
- **Resource Cleanup:** `disposeThreeObjectTree()` frees geometries, materials, and textures on unmount; `MapViewport` calls `map.remove()` on cleanup; `SceneViewport` supports pausing `frameloop="never"` when scrolled off-screen.
