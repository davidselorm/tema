import { Volume2, VolumeX } from 'lucide-react';
import { ambientAudioEngine } from '@/audio/audioEngine';
import { useExperienceStore } from '@/state/useExperienceStore';

export interface SoundControlProps {
  compact?: boolean;
  className?: string;
}

/**
 * Visible, user-initiated sound controller wired to Zustand useExperienceStore.
 * Audio defaults to off and never autoplays without explicit user interaction.
 */
export function SoundControl({ compact = false, className = '' }: SoundControlProps) {
  const audioEnabled = useExperienceStore((state) => state.audioEnabled);
  const toggleAudioByUser = useExperienceStore((state) => state.toggleAudioByUser);
  const hasLicensedTracks = ambientAudioEngine.hasLicensedTracks();

  const statusTitle = !audioEnabled
    ? 'Sound off — click to enable optional ambient soundscape'
    : hasLicensedTracks
      ? 'Ambient soundscape active — click to mute'
      : 'Ambient sound enabled — no audio track currently loaded';

  return (
    <button
      type="button"
      onClick={toggleAudioByUser}
      aria-pressed={audioEnabled}
      title={statusTitle}
      aria-label={audioEnabled ? 'Mute ambient soundscape' : 'Enable ambient soundscape'}
      className={`inline-flex cursor-pointer items-center gap-2.5 border px-3 py-1.5 transition-all duration-300 ${
        audioEnabled
          ? 'border-[#19D8F2]/65 bg-[#19D8F2]/10 text-[#EAF4FA]'
          : 'border-[#7892A8]/28 bg-[#050B14]/50 text-[#7892A8] hover:border-[#7892A8]/65 hover:text-[#EAF4FA]'
      } ${className}`}
    >
      {/* Subtle 4-bar acoustic visualizer */}
      <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
        {[0.55, 1, 0.72, 0.88].map((heightRatio, idx) => (
          <span
            key={idx}
            style={{
              height: `${Math.round(heightRatio * 12)}px`,
              animationDelay: `${idx * 140}ms`,
            }}
            className={`block w-[2px] transition-colors ${
              audioEnabled
                ? 'animate-sound-bar bg-[#19D8F2]'
                : 'h-[3px] bg-[#7892A8]/60'
            }`}
          />
        ))}
      </span>

      {!compact && (
        <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
          {audioEnabled ? 'Sound On' : 'Sound Off'}
        </span>
      )}

      {compact &&
        (audioEnabled ? (
          <Volume2 className="h-3.5 w-3.5 text-[#19D8F2]" />
        ) : (
          <VolumeX className="h-3.5 w-3.5" />
        ))}
    </button>
  );
}
