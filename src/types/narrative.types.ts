import type { CameraPose, AnimationIntensityLevel } from './scene.types';
import type { SourceCitation, VerificationStatus } from './verification.types';

export interface NarrativeBeat {
  id: string;
  headline: string;
  body: string;
  mediaAssetIds: string[];
  cameraPose?: CameraPose;
  verificationStatus: VerificationStatus;
  sources: SourceCitation[];
}

export interface StoryChapter {
  id: string;
  order: number;
  slug: string;
  title: string;
  subtitle?: string;
  animationIntensity: AnimationIntensityLevel;
  beats: NarrativeBeat[];
  contentStatus: 'planned' | 'draft' | 'verified';
}

export interface AudioTrackContract {
  id: string;
  title: string;
  kind: 'cinematic_score' | 'ambient_city';
  path: string;
  loop: boolean;
  defaultVolume: number;
  attribution?: string;
}
