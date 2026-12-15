import type { GeographicClassification } from './geography.types';
import type { PlannedCommunityNumber } from './community.types';
import type { VerificationStatus } from './verification.types';

/**
 * Nine approved photography folders under public/media/photography/.
 */
export type PhotographyCategory =
  | 'aerial-drone'
  | 'harbour-port'
  | 'roads-infrastructure'
  | 'residential-communities'
  | 'industrial-areas'
  | 'markets-businesses'
  | 'people-everyday-life'
  | 'coastal-waterfront'
  | 'night-photography';

export type MediaOrientation = 'landscape' | 'portrait' | 'square' | 'panoramic';

export interface MediaDimensions {
  width: number;
  height: number;
}

export interface MediaLicenseRecord {
  licenseName: string;
  attributionRequired: boolean;
  attributionText: string;
  commercialUsePermitted: boolean;
  sourceUrl: string;
}

export interface MediaAsset {
  id: string;
  category: PhotographyCategory;
  /** Relative path under public/media/photography/<category>/ */
  path: string;
  title: string;
  alt: string;
  caption: string;
  locationLabel: string;
  classification: GeographicClassification;
  communityNumber?: PlannedCommunityNumber;
  capturedDate?: string;
  photographer: string;
  sourcePlatform: string;
  dimensions: MediaDimensions;
  orientation: MediaOrientation;
  license: MediaLicenseRecord;
  /** Guardrail: must remain true for every documentary photo displayed as Tema */
  isAuthenticTemaPhotography: true;
  verificationStatus: VerificationStatus;
}

export interface MediaManifest {
  version: string;
  updatedAt: string;
  assets: MediaAsset[];
}
