import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, Minimize2, X } from 'lucide-react';
import type { ArchivePhoto } from '../../data/mediaArchive';

interface PhotoLightboxProps {
  photo: ArchivePhoto | null;
  collection?: ArchivePhoto[];
  onSelectPhoto?: (photo: ArchivePhoto) => void;
  onNavigateCommunity?: (communityNumber: number) => void;
  onClose: () => void;
}

export function PhotoLightbox({
  photo,
  collection,
  onSelectPhoto,
  onNavigateCommunity,
  onClose,
}: PhotoLightboxProps) {
  const [zoomed, setZoomed] = useState(false);

  const currentIndex =
    photo && collection && collection.length > 1
      ? collection.findIndex((p) => p.id === photo.id)
      : -1;

  const canStep = currentIndex >= 0 && collection && collection.length > 1 && Boolean(onSelectPhoto);

  useEffect(() => {
    setZoomed(false);
  }, [photo?.id]);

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
      className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#080B10]/98 p-4 backdrop-blur-2xl sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={onClose}
      data-lenis-prevent
    >
      {/* Top Bar */}
      <div
        className="mx-auto flex w-full max-w-[1540px] flex-wrap items-center justify-between gap-4 pb-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-mono-spatial text-[10px] uppercase tracking-[0.28em] text-[#C7A66A]">
            {photo.locationLabel}
          </span>
          {canStep && collection && (
            <span className="font-mono-spatial text-[10px] text-[#A5ADB5]">
              {String(currentIndex + 1).padStart(2, '0')} / {String(collection.length).padStart(2, '0')}
            </span>
          )}
          {photo.communityNumber && onNavigateCommunity && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateCommunity(photo.communityNumber!);
              }}
              className="border border-[#176080]/70 bg-[#102A3A]/70 px-2.5 py-1 font-mono-spatial text-[9px] uppercase tracking-[0.22em] text-[#F4F1E9] transition-colors hover:border-[#C7A66A] hover:text-[#C7A66A]"
            >
              Open Community {photo.communityNumber} Page →
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="inline-flex items-center gap-1.5 border border-[#F4F1E9]/20 px-3 py-1.5 font-mono-spatial text-[10px] uppercase tracking-[0.2em] text-[#F4F1E9] transition-colors hover:border-[#C7A66A] hover:text-[#C7A66A]"
            aria-label={zoomed ? 'Fit to screen' : 'Zoom photograph'}
          >
            {zoomed ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            <span>{zoomed ? 'Fit' : 'Zoom'}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 border border-[#F4F1E9]/25 px-3.5 py-1.5 font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#F4F1E9] transition-colors hover:bg-[#F4F1E9] hover:text-[#080B10]"
            aria-label="Close photograph"
          >
            <span>Close</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Main Untouched Photograph Stage */}
      <div
        className="relative mx-auto flex min-h-0 w-full max-w-[1540px] flex-1 items-center justify-center overflow-auto py-2"
        onClick={(e) => e.stopPropagation()}
      >
        {canStep && (
          <button
            type="button"
            onClick={stepPrev}
            aria-label="Previous photograph"
            className="absolute left-0 z-10 flex h-11 w-11 items-center justify-center border border-[#F4F1E9]/20 bg-[#080B10]/80 text-[#F4F1E9] transition-colors hover:border-[#C7A66A] hover:text-[#C7A66A] md:h-12 md:w-12"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <img
          src={photo.src}
          alt={photo.alt}
          onClick={() => setZoomed((z) => !z)}
          className={`transition-transform duration-500 ease-out shadow-2xl ${
            zoomed
              ? 'max-h-[85vh] w-auto scale-125 cursor-zoom-out object-contain'
              : 'max-h-[68vh] w-auto max-w-full cursor-zoom-in object-contain'
          }`}
        />

        {canStep && (
          <button
            type="button"
            onClick={stepNext}
            aria-label="Next photograph"
            className="absolute right-0 z-10 flex h-11 w-11 items-center justify-center border border-[#F4F1E9]/20 bg-[#080B10]/80 text-[#F4F1E9] transition-colors hover:border-[#C7A66A] hover:text-[#C7A66A] md:h-12 md:w-12"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Editorial Caption & Attribution Footer */}
      <div
        className="mx-auto w-full max-w-[1540px] border-t border-[#F4F1E9]/14 pt-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <h3 className="font-editorial text-2xl font-normal text-[#F4F1E9] sm:text-3xl">
              {photo.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#A5ADB5]">{photo.caption}</p>
          </div>
          <div className="flex flex-col items-start gap-2 md:items-end">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono-spatial text-[10px] uppercase tracking-[0.18em] text-[#A5ADB5]">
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
                className="inline-flex items-center gap-1.5 text-[#C7A66A] hover:underline"
              >
                Source <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <p className="text-[11px] text-[#A5ADB5]/80">{photo.attributionRequirement}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
