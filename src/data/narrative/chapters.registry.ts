import type { AudioTrackContract, StoryChapter } from '@/types';

/**
 * Stage 1 empty storytelling & optional audio registries.
 * Documentary chapters and user-initiated audio stems will be authored in later stages.
 */
export const STORY_CHAPTERS_REGISTRY: readonly StoryChapter[] = [];

export const AUDIO_TRACKS_REGISTRY: readonly AudioTrackContract[] = [];
