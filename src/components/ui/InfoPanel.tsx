import type { ReactNode } from 'react';
import type { VerificationStatus } from '@/types';
import { formatVerificationBadge } from '@/utils/verification';

export interface InfoPanelProps {
  eyebrow?: string;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  verificationStatus?: VerificationStatus;
  accentTop?: boolean;
  className?: string;
}

export function InfoPanel({
  eyebrow,
  title,
  children,
  footer,
  verificationStatus,
  accentTop = false,
  className = '',
}: InfoPanelProps) {
  return (
    <section
      className={`border border-[#7892A8]/22 bg-[#081522]/80 p-6 backdrop-blur-md sm:p-8 ${
        accentTop ? 'border-t-2 border-t-[#19D8F2]' : ''
      } ${className}`}
    >
      {(eyebrow || verificationStatus) && (
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
          {eyebrow && <span className="type-label text-[#19D8F2]">{eyebrow}</span>}
          {verificationStatus && (
            <span
              className={`border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] ${
                verificationStatus === 'verified'
                  ? 'border-[#19D8F2]/45 text-[#19D8F2]'
                  : 'border-[#7892A8]/40 text-[#7892A8]'
              }`}
            >
              {formatVerificationBadge(verificationStatus)}
            </span>
          )}
        </div>
      )}

      <h3 className="font-editorial text-2xl leading-snug text-[#EAF4FA] sm:text-3xl">{title}</h3>

      <div className="mt-3.5 text-sm leading-[1.78] text-[#7892A8]">{children}</div>

      {footer && (
        <div className="mt-6 border-t border-[#7892A8]/18 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7892A8]">
          {footer}
        </div>
      )}
    </section>
  );
}
