import { create } from 'zustand';
import { APP_CONFIG } from '@/config/app.config';
import type { PlannedCommunityNumber } from '@/types';

interface ExperienceState {
  /** Strictly user-initiated optional audio — defaults to off and never autoplays. */
  audioEnabled: boolean;
  audioVolume: number;
  hasUserEnabledAudio: boolean;
  activeChapterId: string | null;
  activeCommunityNumber: PlannedCommunityNumber | null;
  scrollProgress: number;

  toggleAudioByUser: () => void;
  setAudioVolume: (volume: number) => void;
  setActiveChapterId: (chapterId: string | null) => void;
  setActiveCommunityNumber: (communityNumber: PlannedCommunityNumber | null) => void;
  setScrollProgress: (progress: number) => void;
}

export const useExperienceStore = create<ExperienceState>((set) => ({
  audioEnabled: APP_CONFIG.audio.defaultEnabled,
  audioVolume: APP_CONFIG.audio.defaultVolume,
  hasUserEnabledAudio: false,
  activeChapterId: null,
  activeCommunityNumber: null,
  scrollProgress: 0,

  toggleAudioByUser: () =>
    set((state) => ({
      audioEnabled: !state.audioEnabled,
      hasUserEnabledAudio: true,
    })),

  setAudioVolume: (volume) =>
    set({ audioVolume: Math.max(0, Math.min(1, volume)) }),

  setActiveChapterId: (activeChapterId) => set({ activeChapterId }),

  setActiveCommunityNumber: (activeCommunityNumber) => set({ activeCommunityNumber }),

  setScrollProgress: (progress) =>
    set({ scrollProgress: Math.max(0, Math.min(1, progress)) }),
}));
