import type { VerifiableField, VerificationStatus } from '@/types';

export function isVerifiedField<T>(field: VerifiableField<T> | undefined): boolean {
  return Boolean(field && field.status === 'verified' && field.sources.length > 0);
}

export function formatVerificationBadge(status: VerificationStatus): string {
  switch (status) {
    case 'verified':
      return 'Verified';
    case 'pending_verification':
      return 'Pending Verification';
    case 'unverified':
      return 'Unverified';
  }
}
