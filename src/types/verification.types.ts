/**
 * Verification & editorial provenance contracts.
 * Every geographic, historical, statistical, or media fact must carry explicit verification state
 * so unverified information is never silently presented as established fact.
 */

export type VerificationStatus = 'verified' | 'pending_verification' | 'unverified';

export interface SourceCitation {
  id: string;
  title: string;
  publisher: string;
  url?: string;
  publicationDate?: string;
  accessedDate?: string;
  notes?: string;
}

export interface VerifiableField<T> {
  value: T;
  status: VerificationStatus;
  sources: SourceCitation[];
  editorialNote?: string;
}
