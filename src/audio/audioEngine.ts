import { AUDIO_TRACKS_REGISTRY } from '@/data/narrative/chapters.registry';
import type { AudioTrackContract } from '@/types';

export type AudioEngineStatus =
  | 'idle'
  | 'standby_no_licensed_tracks'
  | 'playing'
  | 'paused'
  | 'error';

/**
 * Strictly user-initiated optional cinematic & ambient audio engine.
 * - Never creates audio elements or plays audio on initial page load.
 * - Respects AUDIO_TRACKS_REGISTRY without inventing or downloading unlicensed audio.
 */
class AmbientAudioEngine {
  private element: HTMLAudioElement | null = null;
  private status: AudioEngineStatus = 'idle';

  public getStatus(): AudioEngineStatus {
    return this.status;
  }

  public hasLicensedTracks(): boolean {
    return AUDIO_TRACKS_REGISTRY.length > 0;
  }

  public syncUserPreference(enabled: boolean, volume: number): AudioEngineStatus {
    if (!enabled) {
      if (this.element) {
        this.element.pause();
        this.status = 'paused';
      } else {
        this.status = 'idle';
      }
      return this.status;
    }

    const primaryTrack: AudioTrackContract | undefined = AUDIO_TRACKS_REGISTRY[0];
    if (!primaryTrack) {
      this.status = 'standby_no_licensed_tracks';
      return this.status;
    }

    try {
      if (!this.element) {
        this.element = new Audio(primaryTrack.path);
        this.element.loop = primaryTrack.loop;
        this.element.preload = 'none';
      }
      this.element.volume = Math.max(0, Math.min(1, volume));
      void this.element.play();
      this.status = 'playing';
    } catch {
      this.status = 'error';
    }

    return this.status;
  }

  public dispose(): void {
    if (this.element) {
      this.element.pause();
      this.element.src = '';
      this.element = null;
    }
    this.status = 'idle';
  }
}

export const ambientAudioEngine = new AmbientAudioEngine();
