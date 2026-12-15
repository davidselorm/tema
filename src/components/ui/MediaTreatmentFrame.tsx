import type { ReactNode } from 'react';
import { PHOTO_TREATMENTS, type PhotoTreatmentMode } from '@/styles/photography';

export interface MediaTreatmentFrameProps {
  mode: PhotoTreatmentMode;
  plateCode?: string;
  eyebrow?: string;
  title?: string;
  subline?: string;
  caption?: string;
  attribution?: string;
  /** Explicit provenance notice when showing illustrative (non-Tema) demonstration photography. */
  illustrativeNotice?: string;
  /** 'framed' renders sharp bordered editorial print; 'bleed' stretches full-bleed across wide cinema stages. */
  presentation?: 'framed' | 'bleed';
  /** Toggles optical colour grade + dark legibility scrim for live before/after inspection. */
  applyTreatment?: boolean;
  /** Toggles lower-third editorial overlay typography. */
  showOverlayCopy?: boolean;
  /** Optional custom object-position focal anchor (e.g. 'object-center', 'object-top'). */
  objectPositionClass?: string;
  src?: string;
  alt?: string;
  abstractSample?: ReactNode;
  className?: string;
}

/**
 * Reusable photographic frame enforcing GHANA BIG. TEMA BIGGER.'s optical grading,
 * sharp 0px print geometry, dark legibility scrims, responsive overlay typography,
 * and transparent provenance labelling.
 */
export function MediaTreatmentFrame({
  mode,
  plateCode,
  eyebrow,
  title,
  subline,
  caption,
  attribution,
  illustrativeNotice,
  presentation = 'framed',
  applyTreatment = true,
  showOverlayCopy = true,
  objectPositionClass = 'object-center',
  src,
  alt,
  abstractSample,
  className = '',
}: MediaTreatmentFrameProps) {
  const spec = PHOTO_TREATMENTS[mode];
  const isBleed = presentation === 'bleed';

  const containerAspect =
    isBleed && mode === 'aerial-hero'
      ? 'min-h-[68vh] sm:min-h-[78vh] lg:min-h-[84vh]'
      : isBleed && mode === 'harbour-scope'
        ? 'aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]'
        : mode === 'harbour-scope'
          ? 'aspect-[16/10] sm:aspect-[21/9]'
          : spec.aspectClass;

  return (
    <figure className={`group flex flex-col ${className}`}>
      <div
        className={`relative w-full overflow-hidden bg-[#081522] ${
          isBleed ? 'border-y border-[#7892A8]/22' : 'border border-[#7892A8]/22'
        } ${containerAspect}`}
      >
        {src ? (
          <img
            src={src}
            alt={alt ?? title ?? spec.label}
            loading="lazy"
            className={`${
              applyTreatment ? spec.gradeClass : 'transition-transform duration-700'
            } ${objectPositionClass} absolute inset-0 h-full w-full object-cover group-hover:scale-[1.025]`}
          />
        ) : (
          <div className="absolute inset-0 h-full w-full">{abstractSample}</div>
        )}

        {/* Approved Dark Legibility Overlay Scrim */}
        {applyTreatment && (
          <div
            className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${spec.overlayClass}`}
            aria-hidden="true"
          />
        )}

        {/* Subtle analog cinema grain */}
        {applyTreatment && <div className="surface-grain absolute inset-0" aria-hidden="true" />}

        {/* Top Telemetry Bar — responsive wrap prevents collisions on 360px/390px mobile */}
        {(plateCode || illustrativeNotice) && (
          <div
            className={`pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-2 p-4 sm:p-6 ${
              isBleed ? 'mx-auto max-w-[1440px] sm:px-12' : ''
            }`}
          >
            {plateCode && (
              <div className="inline-flex items-center gap-2 bg-[#050B14]/72 px-2.5 py-1 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 shrink-0 bg-[#19D8F2] shadow-[0_0_8px_rgba(25,216,242,0.85)]" />
                <span className="font-mono text-[9px] font-medium uppercase tracking-[0.22em] text-[#EAF4FA] sm:text-[10px]">
                  {plateCode}
                </span>
              </div>
            )}

            {illustrativeNotice && (
              <span className="border border-[#7892A8]/35 bg-[#050B14]/78 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#EAF4FA]/80 backdrop-blur-sm">
                {illustrativeNotice}
              </span>
            )}
          </div>
        )}

        {/* Lower-Third Overlay Editorial Typography */}
        {showOverlayCopy && title && (
          <div
            className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 ${
              isBleed
                ? 'mx-auto max-w-[1440px] px-5 pb-7 pt-16 sm:px-12 sm:pb-12'
                : 'p-5 pt-14 sm:p-8'
            }`}
          >
            {eyebrow && (
              <p className="font-mono text-[9px] font-medium uppercase tracking-[0.26em] text-[#19D8F2] sm:text-[10px]">
                {eyebrow}
              </p>
            )}
            <p
              className={`mt-2 leading-[0.98] text-[#EAF4FA] drop-shadow-[0_6px_24px_rgba(5,11,20,0.85)] ${
                isBleed && mode === 'aerial-hero'
                  ? 'font-display text-3xl font-extrabold uppercase tracking-[-0.03em] sm:text-5xl lg:text-6xl'
                  : 'font-editorial text-2xl sm:text-4xl'
              }`}
            >
              {title}
            </p>
            {subline && (
              <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-[#EAF4FA]/85 drop-shadow-[0_2px_12px_rgba(5,11,20,0.9)] sm:text-sm">
                {subline}
              </p>
            )}
          </div>
        )}

        {/* Electric Cyan subtle nocturnal horizon rule */}
        {applyTreatment && mode === 'nocturne-plate' && (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-px bg-gradient-to-r from-transparent via-[#19D8F2]/75 to-transparent"
            aria-hidden="true"
          />
        )}
      </div>

      {/* External Documentary Caption & Provenance Bar */}
      {(caption || attribution) && (
        <figcaption
          className={`mt-3.5 flex flex-col justify-between gap-2 border-t border-[#7892A8]/18 pt-3 sm:flex-row sm:items-baseline ${
            isBleed ? 'mx-auto w-full max-w-[1440px] px-5 sm:px-12' : ''
          }`}
        >
          {caption && (
            <p className="max-w-2xl text-xs leading-relaxed text-[#7892A8]">{caption}</p>
          )}
          {attribution && (
            <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.18em] text-[#7892A8]/85 sm:text-[10px]">
              {attribution}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
