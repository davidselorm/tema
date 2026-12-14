import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import type { ArchivePhoto } from '../../data/mediaArchive';

interface PhotoLightboxProps {
  photo: ArchivePhoto | null;
  collection?: ArchivePhoto[];
  onSelectPhoto?: (photo: ArchivePhoto) => void;
  onClose: () => void;
}

export function PhotoLightbox({
  photo,
  collection,
  onSelectPhoto,
  onClose,
}: PhotoLightboxProps) {
  const currentIndex =
    photo && collection && collection.length > 1
      ? collection.findIndex((p) => p.id === photo.id)
      : -1;

  const canStep = currentIndex >= 0 && collection && collection.length > 1 && Boolean(onSelectPhoto);

  useEffect(() => {
    if (!photo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (canStep && collection && onSelectPhoto) {
        if (e.key === 'ArrowRight') {
          onSelectPhoto(collection[(currentIndex + 1) % collection.length]);
        } else if (e.key === 'ArrowLeft') {
          onSelectPhoto(collection[(currentIndex - 1 + collection.length) % collection.length]);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [photo, canStep, collection, currentIndex, onSelectPhoto, onClose]);

  if (!photo) return null;

  const stepPrev = () => {
    if (!canStep || !collection || !onSelectPhoto) return;
    onSelectPhoto(collection[(currentIndex - 1 + collection.length) % collection.length]);
  };

  const stepNext = () => {
    if (!canStep || !collection || !onSelectPhoto) return;
    onSelectPhoto(collection[(currentIndex + 1) % collection.length]);
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#050608]/97 p-4 backdrop-blur-xl sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={onClose}
      data-lenis-prevent
    >
      {/* Top Bar */}
      <div
        className="mx-auto flex w-full max-w-[1520px] items-center justify-between gap-4 pb-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-4">
          <span className="font-mono-spatial text-[10px] uppercase tracking-[0.28em] text-[#C8A26A]">
            {photo.locationLabel}
          </span>
          {canStep && collection && (
            <span className="font-mono-spatial text-[10px] text-[#8F8C84]">
              {String(currentIndex + 1).padStart(2, '0')} / {String(collection.length).padStart(2, '0')}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 border border-[#F3EFE6]/20 px-3.5 py-1.5 font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#F3EFE6] transition-colors hover:bg-[#F3EFE6] hover:text-[#07080A]"
          aria-label="Close photograph"
        >
          <span>Close</span>
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Main Untouched Photograph Stage */}
      <div
        className="relative mx-auto flex min-h-0 w-full max-w-[1520px] flex-1 items-center justify-center py-2"
        onClick={(e) => e.stopPropagation()}
      >
        {canStep && (
          <button
            type="button"
            onClick={stepPrev}
            aria-label="Previous photograph"
            className="absolute left-0 z-10 hidden h-12 w-12 items-center justify-center border border-[#F3EFE6]/18 bg-[#07080A]/75 text-[#F3EFE6] transition-colors hover:border-[#C8A26A] hover:text-[#C8A26A] md:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <img
          src={photo.src}
          alt={photo.alt}
          className="max-h-[70vh] w-auto max-w-full object-contain shadow-2xl"
        />

        {canStep && (
          <button
            type="button"
            onClick={stepNext}
            aria-label="Next photograph"
            className="absolute right-0 z-10 hidden h-12 w-12 items-center justify-center border border-[#F3EFE6]/18 bg-[#07080A]/75 text-[#F3EFE6] transition-colors hover:border-[#C8A26A] hover:text-[#C8A26A] md:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Editorial Caption & Attribution Footer */}
      <div
        className="mx-auto w-full max-w-[1520px] border-t border-[#F3EFE6]/12 pt-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <h3 className="font-editorial text-2xl font-light text-[#F3EFE6] sm:text-3xl">
              {photo.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#F3EFE6]/72">
              {photo.caption}
            </p>
          </div>
          <div className="flex flex-col items-start gap-2 md:items-end">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono-spatial text-[10px] uppercase tracking-[0.18em] text-[#8F8C84]">
              <span>{photo.resolution}</span>
              <span>
                {photo.communityNumber
                  ? `Community ${String(photo.communityNumber).padStart(2, '0')}`
                  : 'Wider Tema'}
              </span>
              <span>Credit: {photo.credit}</span>
              <span>{photo.sourcePlatform}</span>
              <span>{photo.license}</span>
              <a
                href={photo.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#C8A26A] hover:underline"
              >
                Source <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <p className="text-[11px] text-[#8F8C84]/85">{photo.attributionRequirement}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
