import { useState } from 'react';
import { PHOTO_TREATMENTS, type PhotoTreatmentMode } from '@/styles/photography';
import type { MediaAsset } from '@/types';

export interface DocumentaryImageProps {
  asset: MediaAsset | undefined;
  treatment: PhotoTreatmentMode;
  /** Tailwind aspect or height class for the outer frame; defaults to treatment aspectClass */
  frameClassName?: string;
  imgClassName?: string;
  objectPosition?: string;
  priority?: boolean;
  showAttributionBar?: boolean;
  missingSlotLabel?: string;
  children?: React.ReactNode;
}

/**
 * Resilient authentic documentary photography frame.
 * Applies the approved Stage 2 optical grading, lazy-loads non-critical assets,
 * and falls back gracefully if an asset is missing or fails to load — never substituting non-Tema imagery.
 */
export function DocumentaryImage({
  asset,
  treatment,
  frameClassName,
  imgClassName = '',
  objectPosition = 'object-center',
  priority = false,
  showAttributionBar = false,
  missingSlotLabel = 'Verified Tema Photograph Pending Acquisition',
  children,
}: DocumentaryImageProps) {
  const [hasError, setHasError] = useState(false);
  const spec = PHOTO_TREATMENTS[treatment];

  const showFallback = !asset || hasError;

  return (
    <figure className="m-0 w-full">
      <div
        className={`relative w-full overflow-hidden bg-[#081522] ${
          frameClassName ?? spec.aspectClass
        }`}
      >
        {!showFallback ? (
          <img
            src={asset.path}
            alt={asset.alt}
            width={asset.dimensions.width}
            height={asset.dimensions.height}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover ${objectPosition} ${spec.gradeClass} ${imgClassName}`}
          />
        ) : (
          <div className="flex h-full min-h-[260px] w-full flex-col items-center justify-center border border-[#7892A8]/24 bg-[#081522] px-6 py-10 text-center">
            <span className="h-1.5 w-1.5 bg-[#19D8F2]" aria-hidden="true" />
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.28em] text-[#19D8F2]">
              Missing Verified Media Slot
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#7892A8]">
              {missingSlotLabel}
            </p>
          </div>
        )}

        {/* Approved Stage 2 photographic scrim */}
        {!showFallback && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 ${spec.overlayClass}`}
          />
        )}

        {children}
      </div>

      {showAttributionBar && asset && !showFallback && (
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-[#7892A8]/18 pt-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#7892A8]">
          <span className="text-[#EAF4FA]/78">{asset.locationLabel}</span>
          <span>
            Photo: {asset.photographer} · {asset.license.licenseName}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
