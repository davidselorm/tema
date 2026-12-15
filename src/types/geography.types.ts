import type { SourceCitation, VerificationStatus } from './verification.types';

/**
 * Mandatory three-tier geographic distinction for Greater Tema.
 * Prevents conflating Tema's original 26 planned communities with newer developments
 * or neighbouring municipalities.
 */
export type GeographicClassification =
  | 'planned_community_26'
  | 'wider_tema_development'
  | 'neighbouring_municipality';

export type MunicipalAssemblyName =
  | 'Tema Metropolitan Assembly'
  | 'Tema West Municipal Assembly'
  | 'Kpone-Katamanso Municipal Assembly'
  | 'Ashaiman Municipal Assembly'
  | 'Unassigned / Requires Verification';

export interface GeoCoordinates {
  latitude: number;
  longitude: number;
  elevationMeters?: number;
  accuracyNote?: string;
  verificationStatus: VerificationStatus;
  sources: SourceCitation[];
}

export interface GeoBoundingBox {
  west: number;
  south: number;
  east: number;
  north: number;
}

export interface GeoLocationRecord {
  id: string;
  slug: string;
  name: string;
  classification: GeographicClassification;
  municipality: MunicipalAssemblyName;
  municipalityDistinctionNote?: string;
  coordinates?: GeoCoordinates;
  boundaryGeoJsonPath?: string;
  verificationStatus: VerificationStatus;
  sources: SourceCitation[];
}
