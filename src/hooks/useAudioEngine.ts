import { useEffect, useState } from 'react';
import { ambientAudioEngine, type AudioEngineStatus } from '@/audio/audioEngine';
import { useExperienceStore } from '@/state/useExperienceStore';

/**
 * Synchronizes user-initiated audio toggles from Zustand with AmbientAudioEngine.
 * Strictly guards against autoplay: never triggers playback until hasUserEnabledAudio is true.
 */
export function useAudioEngine(): {
  status: AudioEngineStatus;
  hasLicensedTracks: boolean;
} {
  const audioEnabled = useExperienceStore((state) => state.audioEnabled);
  const audioVolume = useExperienceStore((state) => state.audioVolume);
  const hasUserEnabledAudio = useExperienceStore((state) => state.hasUserEnabledAudio);
  const [status, setStatus] = useState<AudioEngineStatus>('idle');

  useEffect(() => {
    if (!hasUserEnabledAudio) {
      setStatus('idle');
      return;
    }
    const next = ambientAudioEngine.syncUserPreference(audioEnabled, audioVolume);
    setStatus(next);
  }, [audioEnabled, audioVolume, hasUserEnabledAudio]);

  useEffect(() => {
    return () => {
      ambientAudioEngine.dispose();
    };
  }, []);

  return {
    status,
    hasLicensedTracks: ambientAudioEngine.hasLicensedTracks(),
  };
}
