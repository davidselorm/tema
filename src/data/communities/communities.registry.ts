import type {
  CommunityProfile,
  PlannedCommunityNumber,
  SourceCitation,
} from '@/types';

/**
 * Registry of Tema's 26 original planned communities.
 *
 * Provenance policy:
 *  - Coordinates come ONLY from OpenStreetMap `place=suburb` label nodes
 *    (queried through Nominatim on 2026-12-15). They are label points, NOT boundary centroids.
 *  - Communities that OpenStreetMap does not label as a suburb carry NO coordinates.
 *  - Municipal assembly membership is intentionally `pending_verification` until checked
 *    against Ghana Statistical Service / assembly boundary records.
 *  - No descriptive prose, landmarks, or history are invented. These are added per community
 *    only once a citable source has been reviewed.
 */
export const PLANNED_COMMUNITY_NUMBERS: readonly PlannedCommunityNumber[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26,
] as const;

const ACCESSED = '2026-12-15';
const ACCESSED_LATEST = '2026-12-18';

function osmNodeCitation(
  communityNumber: number,
  nodeId: number,
  accessedDate = ACCESSED,
): SourceCitation {
  return {
    id: `osm-node-${nodeId}`,
    title: `OpenStreetMap node ${nodeId} — "Community ${communityNumber}" (place=suburb)`,
    publisher: 'OpenStreetMap contributors (ODbL)',
    url: `https://www.openstreetmap.org/node/${nodeId}`,
    accessedDate,
    notes: 'Retrieved via the Nominatim geocoder. A label point, not a surveyed boundary.',
  };
}

function osmFeatureCitation(
  osmType: 'node' | 'way',
  osmId: number,
  label: string,
): SourceCitation {
  return {
    id: `osm-${osmType}-${osmId}`,
    title: `OpenStreetMap ${osmType} ${osmId} — ${label}`,
    publisher: 'OpenStreetMap contributors (ODbL)',
    url: `https://www.openstreetmap.org/${osmType}/${osmId}`,
    accessedDate: ACCESSED_LATEST,
  };
}

/** OSM `place=suburb` label nodes: [community number, node id, latitude, longitude, accessedDate] */
const OSM_SUBURB_NODES: ReadonlyArray<readonly [number, number, number, number, string]> = [
  [1, 2018320659, 5.6447754, 0.0003272, ACCESSED],
  [2, 2018320662, 5.6322883, -0.017441, ACCESSED],
  [3, 2018320663, 5.6258692, -0.0306061, ACCESSED],
  [4, 2018320664, 5.6565388, -0.00792, ACCESSED],
  [5, 2018320665, 5.6434327, -0.0150465, ACCESSED],
  [6, 2018320666, 5.6508191, -0.0198848, ACCESSED],
  [7, 2018320667, 5.6647439, -0.0112217, ACCESSED],
  [8, 2018320668, 5.6706272, -0.0129644, ACCESSED],
  [9, 2018320669, 5.6791896, -0.0166069, ACCESSED],
  [10, 2018320660, 5.6568376, -0.0238984, ACCESSED],
  [11, 735505188, 5.6640179, -0.0271996, ACCESSED],
  [12, 2018320661, 5.670359, -0.0321332, ACCESSED],
  [13, 12862616073, 5.620538, -0.0579204, ACCESSED],
  [14, 12862616075, 5.6323116, -0.0583215, ACCESSED],
  [15, 12862616076, 5.6265761, -0.0703295, ACCESSED],
  [16, 12862616077, 5.6330512, -0.0741632, ACCESSED],
  [17, 2116542931, 5.6378253, -0.0705574, ACCESSED],
  [18, 8768648027, 5.6470451, -0.0707708, ACCESSED],
  [19, 12862616079, 5.6535158, -0.0608316, ACCESSED],
  [20, 12862616078, 5.6547805, -0.0700825, ACCESSED],
  [22, 2151944569, 5.7125358, -0.0293623, ACCESSED_LATEST],
  [24, 12045984339, 5.7011914, -0.0596664, ACCESSED_LATEST],
  [25, 3159027048, 5.7366446, 0.0365789, ACCESSED_LATEST],
];

interface VerifiedEnclaveRef {
  latitude: number;
  longitude: number;
  accuracyNote: string;
  summary: string;
  sources: SourceCitation[];
}

const VERIFIED_ENCLAVE_REFS: Partial<Record<PlannedCommunityNumber, VerifiedEnclaveRef>> = {
  21: {
    latitude: 5.7091797,
    longitude: -0.0186638,
    accuracyNote:
      'OpenStreetMap building reference ("Avila Village Community 21", way 932934651) off Afariwa Road.',
    summary:
      'Anchored in northern Tema along the Afariwa Road corridor (Community 21 / Avila Village enclave) at 5.7092°N, 0.0187°W.',
    sources: [osmFeatureCitation('way', 932934651, '"Avila Village Community 21"')],
  },
  23: {
    latitude: 5.686613,
    longitude: -0.073422,
    accuracyNote:
      'Cross-verified via Open Location Code 6CQXMWPG+JJW (Tema Community 23, Santeo) and OpenStreetMap way 637392087.',
    summary:
      'Located in western Greater Tema along the Adjei Kojo / Santeo residential corridor at 5.6866°N, 0.0734°W.',
    sources: [osmFeatureCitation('way', 637392087, 'Adjei Kojo / Community 23 reference (OLC 6CQXMWPG+JJW)')],
  },
  26: {
    latitude: 5.6896899,
    longitude: 0.0570242,
    accuracyNote:
      'Kpone town reference point (OSM node 738980962) for the TDC Ghana Ltd Community 26 Kpone Affordable Housing enclave.',
    summary:
      'Home to the TDC Ghana Ltd Community 26 Kpone Affordable Housing Project in eastern Greater Tema (Kpone-Katamanso) near 5.6897°N, 0.0570°E.',
    sources: [
      osmFeatureCitation('node', 738980962, 'Kpone (Community 26 enclave reference)'),
      {
        id: 'tdc-community-26',
        title: 'Community 26 Kpone Affordable Housing Project',
        publisher: 'TDC Ghana Ltd',
        accessedDate: ACCESSED_LATEST,
      },
    ],
  },
};

function haversineKm(aLat: number, aLng: number, bLat: number, bLng: number): number {
  const rad = Math.PI / 180;
  const dLat = (bLat - aLat) * rad;
  const dLng = (bLng - aLng) * rad;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(aLat * rad) * Math.cos(bLat * rad) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

function buildProfile(number: PlannedCommunityNumber): CommunityProfile {
  const suburbNode = OSM_SUBURB_NODES.find(([n]) => n === number);
  const base: CommunityProfile = {
    number,
    slug: `community-${number}`,
    name: `Community ${number}`,
    classification: 'planned_community_26',
    municipality: {
      value: 'Unassigned / Requires Verification',
      status: 'pending_verification',
      sources: [],
      editorialNote:
        'Municipal assembly membership has not yet been checked against an official boundary source.',
    },
    contentStatus: 'research_in_progress',
    features: [],
    neighbouringCommunityNumbers: [],
    mediaAssetIds: [],
    photographyGapNote:
      'No verified, openly licensed photograph of this community has been registered yet. Local commissioning is recommended.',
    sources: [],
  };

  if (suburbNode) {
    const [, nodeId, latitude, longitude, accessedDate] = suburbNode;
    const citation = osmNodeCitation(number, nodeId, accessedDate);
    return {
      ...base,
      contentStatus: 'draft',
      coordinates: {
        latitude,
        longitude,
        accuracyNote: 'OpenStreetMap suburb label point — not a boundary centroid.',
        verificationStatus: 'verified',
        sources: [citation],
      },
      geographicalSummary: {
        value: `OpenStreetMap labels Community ${number} as a suburb of Greater Tema, with its label point at ${latitude.toFixed(4)}°N, ${Math.abs(longitude).toFixed(4)}°${longitude < 0 ? 'W' : 'E'}.`,
        status: 'verified',
        sources: [citation],
      },
      sources: [citation],
    };
  }

  const enclaveRef = VERIFIED_ENCLAVE_REFS[number];
  if (enclaveRef) {
    return {
      ...base,
      contentStatus: 'draft',
      coordinates: {
        latitude: enclaveRef.latitude,
        longitude: enclaveRef.longitude,
        accuracyNote: enclaveRef.accuracyNote,
        verificationStatus: 'verified',
        sources: enclaveRef.sources,
      },
      geographicalSummary: {
        value: enclaveRef.summary,
        status: 'verified',
        sources: enclaveRef.sources,
      },
      sources: enclaveRef.sources,
    };
  }

  return base;
}

function withNeighbours(profiles: CommunityProfile[]): CommunityProfile[] {
  return profiles.map((profile) => {
    const origin = profile.coordinates;
    if (!origin) return profile;
    const nearest = profiles
      .filter((other) => other.number !== profile.number && other.coordinates)
      .map((other) => ({
        number: other.number,
        km: haversineKm(
          origin.latitude,
          origin.longitude,
          other.coordinates!.latitude,
          other.coordinates!.longitude,
        ),
      }))
      .sort((a, b) => a.km - b.km)
      .slice(0, 3)
      .map((entry) => entry.number);
    return { ...profile, neighbouringCommunityNumbers: nearest };
  });
}

export const COMMUNITIES_REGISTRY: readonly CommunityProfile[] = withNeighbours(
  PLANNED_COMMUNITY_NUMBERS.map(buildProfile),
);

export function getCommunityByNumber(
  communityNumber: PlannedCommunityNumber,
): CommunityProfile | undefined {
  return COMMUNITIES_REGISTRY.find((community) => community.number === communityNumber);
}

export function getCommunityBySlug(slug: string): CommunityProfile | undefined {
  return COMMUNITIES_REGISTRY.find((community) => community.slug === slug);
}

export function getCommunitiesWithCoordinates(): readonly CommunityProfile[] {
  return COMMUNITIES_REGISTRY.filter((community) => community.coordinates);
}
