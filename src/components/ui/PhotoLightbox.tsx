import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ArchivePhoto } from '../../data/mediaArchive';

interface PhotoLightboxProps {
  photo: ArchivePhoto | null;
  onClose: () => void;
}

export function PhotoLightbox({ photo, onClose }: PhotoLightboxProps) {
  useEffect(() => {
    if (!photo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#080D12]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
    >
      <div
        className="relative max-w-6xl w-full glass-editorial overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#F5F4EF]/12">
          <div className="flex items-center gap-3">
            <span className="font-mono-telemetry text-[10px] tracking-[0.22em] text-[#54D6E8] uppercase">
              {photo.locationLabel}
            </span>
            <span className="hidden sm:inline font-mono-telemetry text-[10px] text-[#929DA6]">
              · {photo.resolution}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photograph viewer"
            className="p-1.5 text-[#929DA6] hover:text-[#F5F4EF] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-[#080D12] flex items-center justify-center max-h-[74vh] overflow-hidden">
          <img
            src={photo.src}
            alt={photo.alt}
            className="max-h-[74vh] w-auto object-contain"
          />
        </div>

        <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#F5F4EF]/12">
          <div className="max-w-3xl">
            <h3 className="font-display text-lg font-bold text-[#F5F4EF]">{photo.title}</h3>
            <p className="text-sm text-[#CBD5DC] leading-relaxed mt-1">{photo.caption}</p>
            <p className="font-mono-telemetry text-[10px] tracking-[0.14em] text-[#929DA6] mt-2">
              PHOTOGRAPHER: {photo.credit} · LICENSE: {photo.license}
            </p>
          </div>

          <a
            href={photo.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#54D6E8]/45 text-[#54D6E8] font-mono-telemetry text-[10px] tracking-[0.16em] uppercase hover:bg-[#54D6E8]/15 transition-colors shrink-0"
          >
            <span>Wikimedia Record</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
