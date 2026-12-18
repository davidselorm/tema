import type { GeographicClassification, GeoLocationRecord } from '@/types';

/**
 * Sourced geographic landmark registry for Greater Tema.
 * Every coordinate entry carries a named source and explicit verification status.
 * Enforces explicit separation between:
 *  1. planned_community_26
 *  2. wider_tema_development
 *  3. neighbouring_municipality
 */
const ACCESSED = '2026-12-18';

export const GEO_LOCATIONS_REGISTRY: readonly GeoLocationRecord[] = [
  {
    id: 'port-of-tema',
    slug: 'port-of-tema',
    name: 'Port of Tema (GHTEM)',
    classification: 'wider_tema_development',
    municipality: 'Tema Metropolitan Assembly',
    municipalityDistinctionNote:
      'Deep-water commercial seaport opened in 1962 along the Gulf of Guinea.',
    coordinates: {
      latitude: 5.63285,
      longitude: 0.0127,
      accuracyNote: 'Port reference coordinate (UN/LOCODE GHTEM).',
      verificationStatus: 'verified',
      sources: [
        {
          id: 'marineradar-ghtem',
          title: 'Port of Tema (GHTEM) — Vessels & Details',
          publisher: 'MarineRadar / World Ports Directory',
          url: 'https://www.marineradar.com/port/GHTEM',
          accessedDate: ACCESSED,
        },
      ],
    },
    verificationStatus: 'verified',
    sources: [
      {
        id: 'marineradar-ghtem',
        title: 'Port of Tema (GHTEM) — Vessels & Details',
        publisher: 'MarineRadar / World Ports Directory',
        url: 'https://www.marineradar.com/port/GHTEM',
        accessedDate: ACCESSED,
      },
    ],
  },
  {
    id: 'sakumono-lagoon',
    slug: 'sakumono-lagoon',
    name: 'Sakumono Lagoon (Ramsar Site)',
    classification: 'wider_tema_development',
    municipality: 'Unassigned / Requires Verification',
    municipalityDistinctionNote:
      'Coastal lagoon wetland spanning the Tema West / Tema Metropolitan boundary near Community 3.',
    coordinates: {
      latitude: 5.62472,
      longitude: -0.03709,
      accuracyNote: 'OpenStreetMap way 191244793 centre point (approx. 1.29 km² water body).',
      verificationStatus: 'verified',
      sources: [
        {
          id: 'osm-way-191244793',
          title: 'OpenStreetMap way 191244793 — Sakumono Lagoon',
          publisher: 'OpenStreetMap contributors (ODbL)',
          url: 'https://www.openstreetmap.org/way/191244793',
          accessedDate: ACCESSED,
        },
      ],
    },
    verificationStatus: 'verified',
    sources: [
      {
        id: 'osm-way-191244793',
        title: 'OpenStreetMap way 191244793 — Sakumono Lagoon',
        publisher: 'OpenStreetMap contributors (ODbL)',
        url: 'https://www.openstreetmap.org/way/191244793',
        accessedDate: ACCESSED,
      },
    ],
  },
  {
    id: 'ghacem-industrial',
    slug: 'ghacem-industrial',
    name: 'GHACEM Industrial Corridor',
    classification: 'wider_tema_development',
    municipality: 'Tema Metropolitan Assembly',
    municipalityDistinctionNote:
      'Heavy industrial cement works footprint (approx. 0.155 km²) in Tema.',
    coordinates: {
      latitude: 5.63677,
      longitude: 0.00718,
      accuracyNote: 'OpenStreetMap way 666646527 polygon centre point.',
      verificationStatus: 'verified',
      sources: [
        {
          id: 'osm-way-666646527',
          title: 'OpenStreetMap way 666646527 — Ghacem (Industrial)',
          publisher: 'OpenStreetMap contributors (ODbL)',
          url: 'https://www.openstreetmap.org/way/666646527',
          accessedDate: ACCESSED,
        },
      ],
    },
    verificationStatus: 'verified',
    sources: [
      {
        id: 'osm-way-666646527',
        title: 'OpenStreetMap way 666646527 — Ghacem (Industrial)',
        publisher: 'OpenStreetMap contributors (ODbL)',
        url: 'https://www.openstreetmap.org/way/666646527',
        accessedDate: ACCESSED,
      },
    ],
  },
  {
    id: 'tema-fishing-harbour',
    slug: 'tema-fishing-harbour',
    name: 'Tema Fishing Harbour',
    classification: 'wider_tema_development',
    municipality: 'Tema Metropolitan Assembly',
    municipalityDistinctionNote:
      'Artisanal canoe landing harbour adjacent to the main commercial port along Fishing Harbour Road.',
    coordinates: {
      latitude: 5.6440032,
      longitude: 0.0137926,
      accuracyNote:
        'Verified via OpenStreetMap Fishing Harbour waterfront reference (way 363524851 & station node 9937916700).',
      verificationStatus: 'verified',
      sources: [
        {
          id: 'osm-way-363524851',
          title: 'OpenStreetMap way 363524851 — Fishing Harbour Police Station (Fishing Harbour Road)',
          publisher: 'OpenStreetMap contributors (ODbL)',
          url: 'https://www.openstreetmap.org/way/363524851',
          accessedDate: ACCESSED,
        },
        {
          id: 'osm-node-9937916700',
          title: 'OpenStreetMap node 9937916700 — Tema Fishing Harbour Train Station',
          publisher: 'OpenStreetMap contributors (ODbL)',
          url: 'https://www.openstreetmap.org/node/9937916700',
          accessedDate: ACCESSED,
        },
      ],
    },
    verificationStatus: 'verified',
    sources: [
      {
        id: 'osm-way-363524851',
        title: 'OpenStreetMap way 363524851 — Fishing Harbour Police Station (Fishing Harbour Road)',
        publisher: 'OpenStreetMap contributors (ODbL)',
        url: 'https://www.openstreetmap.org/way/363524851',
        accessedDate: ACCESSED,
      },
      {
        id: 'osm-node-9937916700',
        title: 'OpenStreetMap node 9937916700 — Tema Fishing Harbour Train Station',
        publisher: 'OpenStreetMap contributors (ODbL)',
        url: 'https://www.openstreetmap.org/node/9937916700',
        accessedDate: ACCESSED,
      },
    ],
  },
];

export function getLocationsByClassification(
  classification: GeographicClassification,
): readonly GeoLocationRecord[] {
  return GEO_LOCATIONS_REGISTRY.filter(
    (location) => location.classification === classification,
  );
}
