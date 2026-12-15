# Tema Documentary Media Repository

This directory holds **verified, authentic documentary photography and optional user-initiated audio assets** for **GHANA BIG. TEMA BIGGER.**

## Strict Editorial & Legal Rules

1. **No placeholder, generic stock, or AI-generated imagery** may be added or presented as authentic Tema photography.
2. **No images from other cities** (such as Accra, Kumasi, or Lagos) may be labelled as Tema.
3. Every asset added to `public/media/photography/<category>/` must be registered in `src/data/media/media.registry.ts` with:
   - Verified Tema location & geographic classification (`planned_community_26`, `wider_tema_development`, or `neighbouring_municipality`).
   - Photographer/creator credit, original source URL, resolution, usage licence, and attribution string.
   - Explicit verification status (`verified`, `pending_verification`, or `unverified`).
4. Audio stems placed in `public/media/audio/` must never autoplay without explicit user interaction.

## Photography Categories

- `photography/aerial-drone/` — Aerial and licensed drone photography of Tema.
- `photography/harbour-port/` — Tema Harbour, container terminals, berths, cranes, and maritime operations.
- `photography/roads-infrastructure/` — Motorways, interchanges, rail corridors, avenues, and civic infrastructure.
- `photography/residential-communities/` — Tema's 26 original planned communities and residential architecture.
- `photography/industrial-areas/` — Heavy and Light Industrial Areas, energy, refineries, and manufacturing.
- `photography/markets-businesses/` — Commercial centres, markets, and local businesses.
- `photography/people-everyday-life/` — Residents, craft, portraits, and everyday urban life.
- `photography/coastal-waterfront/` — Gulf of Guinea coastline, fishing harbour, lagoons, and beaches.
- `photography/night-photography/` — Evening and night architectural, maritime, and street photography.
