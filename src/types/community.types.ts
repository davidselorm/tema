import type {
  GeoCoordinates,
  GeographicClassification,
  MunicipalAssemblyName,
} from './geography.types';
import type { SourceCitation, VerifiableField, VerificationStatus } from './verification.types';

/**
 * Strictly typed union for Tema's 26 original planned communities.
 */
export type PlannedCommunityNumber =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20
  | 21 | 22 | 23 | 24 | 25 | 26;

export type PlannedCommunitySlug = `community-${PlannedCommunityNumber}`;

export type CommunityContentStatus = 'empty' | 'research_in_progress' | 'draft' | 'verified';

export interface NamedFeatureRecord {
  name: string;
  category: 'road' | 'junction' | 'landmark' | 'school' | 'institution' | 'market' | 'recreation';
  verificationStatus: VerificationStatus;
  sources: SourceCitation[];
  notes?: string;
}

/**
 * Data contract for each of Tema's 26 original planned communities.
 * Profiles will only be populated in a later verified-research stage — never fabricated.
 */
export interface CommunityProfile {
  number: PlannedCommunityNumber;
  slug: PlannedCommunitySlug;
  name: string;
  classification: Extract<GeographicClassification, 'planned_community_26'>;
  municipality: VerifiableField<MunicipalAssemblyName>;
  contentStatus: CommunityContentStatus;
  coordinates?: GeoCoordinates;
  geographicalSummary?: VerifiableField<string>;
  historicalNotes?: VerifiableField<string>;
  urbanCharacter?: VerifiableField<string>;
  features: NamedFeatureRecord[];
  neighbouringCommunityNumbers: PlannedCommunityNumber[];
  mediaAssetIds: string[];
  photographyGapNote?: string;
  sources: SourceCitation[];
}
