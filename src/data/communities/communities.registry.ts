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

function osmNodeCitation(communityNumber: number, nodeId: number): SourceCitation {
  return {
    id: `osm-node-${nodeId}`,
    title: `OpenStreetMap node ${nodeId} — "Community ${communityNumber}" (place=suburb)`,
    publisher: 'OpenStreetMap contributors (ODbL)',
    url: `https://www.openstreetmap.org/node/${nodeId}`,
    accessedDate: ACCESSED,
    notes: 'Retrieved via the Nominatim geocoder. A label point, not a surveyed boundary.',
  };
}

/** OSM `place=suburb` label nodes: [community number, node id, latitude, longitude] */
const OSM_SUBURB_NODES: ReadonlyArray<readonly [number, number, number, number]> = [
  [1, 2018320659, 5.6447754, 0.0003272],
  [2, 2018320662, 5.6322883, -0.017441],
  [3, 2018320663, 5.6258692, -0.0306061],
  [4, 2018320664, 5.6565388, -0.00792],
  [5, 2018320665, 5.6434327, -0.0150465],
  [6, 2018320666, 5.6508191, -0.0198848],
  [7, 2018320667, 5.6647439, -0.0112217],
  [8, 2018320668, 5.6706272, -0.0129644],
  [9, 2018320669, 5.6791896, -0.0166069],
  [10, 2018320660, 5.6568376, -0.0238984],
  [11, 735505188, 5.6640179, -0.0271996],
  [12, 2018320661, 5.670359, -0.0321332],
  [13, 12862616073, 5.620538, -0.0579204],
  [14, 12862616075, 5.6323116, -0.0583215],
  [15, 12862616076, 5.6265761, -0.0703295],
  [16, 12862616077, 5.6330512, -0.0741632],
  [17, 2116542931, 5.6378253, -0.0705574],
  [18, 8768648027, 5.6470451, -0.0707708],
  [19, 12862616079, 5.6535158, -0.0608316],
  [20, 12862616078, 5.6547805, -0.0700825],
];

/**
 * Community 25: OpenStreetMap has no suburb node, only a business named "Community 25 Supermarket".
 * Recorded as an approximate area hint and clearly flagged as pending verification.
 */
const COMMUNITY_25_HINT = {
  nodeId: 6466793971,
  latitude: 5.7232871,
  longitude: 0.0178025,
} as const;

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
    const [, nodeId, latitude, longitude] = suburbNode;
    const citation = osmNodeCitation(number, nodeId);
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
        value: `OpenStreetMap labels Community ${number} as a suburb of Tema, with its label point at ${latitude.toFixed(4)}°N, ${Math.abs(longitude).toFixed(4)}°${longitude < 0 ? 'W' : 'E'}.`,
        status: 'verified',
        sources: [citation],
      },
      sources: [citation],
    };
  }

  if (number === 25) {
    const citation: SourceCitation = {
      id: `osm-node-${COMMUNITY_25_HINT.nodeId}`,
      title: `OpenStreetMap node ${COMMUNITY_25_HINT.nodeId} — "Community 25 Supermarket"`,
      publisher: 'OpenStreetMap contributors (ODbL)',
      url: `https://www.openstreetmap.org/node/${COMMUNITY_25_HINT.nodeId}`,
      accessedDate: ACCESSED,
      notes: 'A business named for the community; used only as an approximate area hint.',
    };
    return {
      ...base,
      contentStatus: 'research_in_progress',
      coordinates: {
        latitude: COMMUNITY_25_HINT.latitude,
        longitude: COMMUNITY_25_HINT.longitude,
        accuracyNote:
          'Approximate area hint from a business named "Community 25 Supermarket". OpenStreetMap has no suburb label for Community 25.',
        verificationStatus: 'pending_verification',
        sources: [citation],
      },
      sources: [citation],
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
