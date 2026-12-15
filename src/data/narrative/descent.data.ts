/**
 * STAGE 4 REWORK — THE DESCENT INTO TEMA
 * Six continuous scroll-scrubbed cinematic scenes driven inside one pinned 100svh viewport.
 *
 * Every factual milestone is sourced from official records:
 * - Ghana Ports and Harbours Authority (GPHA) — Port constructed 1954, opened 1962
 * - Tema Development Corporation (est. 1952) & Constantinos Doxiadis 1960 Master Plan — 26 planned communities
 * - Ghana Statistical Service (2021 PHC) — 177,924 (Tema Metropolitan) & 196,224 (Tema West Municipal)
 * - Accra–Tema Motorway — Opened November 30, 1965 (~19 km dual carriageway)
 */

export interface DescentSceneDefinition {
  id: string;
  number: string;
  shortLabel: string;
  eyebrow: string;
  headlinePrimary: string;
  headlineItalic: string;
  caption: string;
  mediaId: string;
  secondaryMediaId?: string;
  /** Target scroll progress (0..1) inside the pinned stage when clicking this scene marker */
  jumpProgress: number;
}

export const DESCENT_SCENES: readonly DescentSceneDefinition[] = [
  {
    id: 'descent-aerial',
    number: '01',
    shortLabel: 'Aerial Descent',
    eyebrow: '01 · The Aerial Descent',
    headlinePrimary: 'Descending Into',
    headlineItalic: 'Tema.',
    caption: 'From the Sakumono basin horizon straight into Ghana’s planned coastal metropolis.',
    mediaId: 'tema-opening-aerial-01',
    jumpProgress: 0.04,
  },
  {
    id: 'descent-city-emerges',
    number: '02',
    shortLabel: 'The City Emerges',
    eyebrow: '02 · The City Emerges',
    headlinePrimary: 'Engineered From',
    headlineItalic: 'Scratch.',
    caption: '26 planned communities, green avenues, and the GPHA headquarters tower at the core.',
    mediaId: 'tema-descent-cityscape-gpha-01',
    jumpProgress: 0.23,
  },
  {
    id: 'descent-coastline',
    number: '03',
    shortLabel: 'The Coastline',
    eyebrow: '03 · The Coastline',
    headlinePrimary: 'Wetland, Rail &',
    headlineItalic: 'Ocean.',
    caption: 'Sakumono Ramsar lagoon, coastal rail, and Beach Road hugging the Gulf of Guinea in Tema West.',
    mediaId: 'tema-descent-coast-corridor-01',
    jumpProgress: 0.41,
  },
  {
    id: 'descent-harbour',
    number: '04',
    shortLabel: 'The Harbour',
    eyebrow: '04 · Port of Tema · Opened 1962',
    headlinePrimary: 'West Africa’s',
    headlineItalic: 'Gateway.',
    caption: 'Deep-water berths, gantry cranes, and ocean trade serving Ghana and landlocked neighbours.',
    mediaId: 'tema-descent-harbour-vessels-01',
    secondaryMediaId: 'tema-descent-harbour-cranes-01',
    jumpProgress: 0.57,
  },
  {
    id: 'descent-industrial',
    number: '05',
    shortLabel: 'Industrial City',
    eyebrow: '05 · The Industrial City',
    headlinePrimary: 'Concrete, Steel &',
    headlineItalic: 'Power.',
    caption: 'Heavy industry, rail freight spurs, and GHACEM towers anchoring Ghana’s manufacturing belt.',
    mediaId: 'tema-descent-industrial-ghacem-01',
    jumpProgress: 0.75,
  },
  {
    id: 'descent-living-city',
    number: '06',
    shortLabel: 'The Living City',
    eyebrow: '06 · The Living City',
    headlinePrimary: 'Where Steel Meets',
    headlineItalic: 'The People.',
    caption: 'From hundreds of Ga fishing canoes to the bustling Tema New Town quay — the human heartbeat ahead.',
    mediaId: 'tema-descent-fishing-boats-aerial-01',
    secondaryMediaId: 'tema-descent-fishing-port-usaid-01',
    jumpProgress: 0.93,
  },
];

export interface VerifiedMilestoneAnchor {
  id: string;
  figure: string;
  label: string;
  source: string;
}

export const DESCENT_VERIFIED_ANCHORS: readonly VerifiedMilestoneAnchor[] = [
  {
    id: 'port-1962',
    figure: '1962',
    label: 'Port of Tema Opened',
    source: 'GPHA',
  },
  {
    id: 'communities-26',
    figure: '26',
    label: 'Planned Communities',
    source: 'TDC / Doxiadis 1960',
  },
  {
    id: 'census-2021',
    figure: '177,924 · 196,224',
    label: 'Tema Metro · Tema West',
    source: 'GSS 2021 Census',
  },
  {
    id: 'motorway-1965',
    figure: '1965',
    label: 'Accra–Tema Motorway (~19 km)',
    source: 'Historical Record',
  },
];

export interface MissingPhotographyRecord {
  id: string;
  subject: string;
  reason: string;
}

export const DESCENT_MISSING_PHOTOGRAPHY: readonly MissingPhotographyRecord[] = [
  {
    id: 'gap-residential-streets',
    subject: 'Contemporary Street-Level Residential Communities (Communities 1–26)',
    reason:
      'High-resolution, unobstructed modern street & market photography inside the original numbered residential communities requires dedicated local commissioning.',
  },
  {
    id: 'gap-motorway-clean',
    subject: 'Accra–Tema Motorway (Unobstructed Aerial / Roadway)',
    reason:
      'Available open-licensed motorway shots were obstructed by vehicle dashboards and excluded to uphold photographic quality.',
  },
];
