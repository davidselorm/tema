import { useEffect } from 'react';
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
      className="fixed inset-0 z-50 bg-[#0A0A0B]/96 backdrop-blur-xl flex flex-col justify-between p-6 sm:p-12"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
    >
      <div
        className="max-w-6xl w-full mx-auto flex items-center justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-[11px] uppercase tracking-[0.24em] text-[#8E8B84]">
          {photo.locationLabel}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="text-[11px] uppercase tracking-[0.24em] text-[#F4F0E8]/80 hover:text-[#C8A26A] cursor-pointer"
        >
          Close
        </button>
      </div>

      <div
        className="flex-1 flex items-center justify-center my-6 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          className="max-h-[74vh] max-w-full object-contain"
        />
      </div>

      <div
        className="max-w-5xl w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-5 hairline-t"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <h3 className="font-editorial text-2xl text-[#F4F0E8] font-light">
            {photo.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#8E8B84] mt-1 max-w-2xl leading-relaxed">
            {photo.caption}
          </p>
        </div>
        <a
          href={photo.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] uppercase tracking-[0.2em] text-[#C8A26A] hover:text-[#F4F0E8] transition-colors shrink-0"
        >
          {photo.credit} · {photo.license} ↗
        </a>
      </div>
    </div>
  );
}
