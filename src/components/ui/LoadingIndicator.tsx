export interface LoadingIndicatorProps {
  label?: string;
  /** Optional 0–100 progress; omit for continuous cinematic indeterminate sweep. */
  progress?: number;
  variant?: 'bar' | 'inline';
  className?: string;
}

export function LoadingIndicator({
  label = 'Loading Experience',
  progress,
  variant = 'bar',
  className = '',
}: LoadingIndicatorProps) {
  const clamped =
    progress !== undefined ? Math.max(0, Math.min(100, Math.round(progress))) : undefined;

  if (variant === 'inline') {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#7892A8] ${className}`}
      >
        <span
          aria-hidden="true"
          className="h-3.5 w-3.5 animate-spin rounded-full border border-[#7892A8]/30 border-t-[#19D8F2]"
        />
        <span>{label}</span>
        {clamped !== undefined && (
          <span className="tabular-nums text-[#EAF4FA]">{String(clamped).padStart(2, '0')}%</span>
        )}
      </div>
    );
  }

  return (
    <div role="status" aria-live="polite" className={`w-full max-w-sm ${className}`}>
      <div className="mb-2.5 flex items-center justify-between gap-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#7892A8]">
          {label}
        </span>
        {clamped !== undefined && (
          <span className="font-mono text-[11px] tabular-nums text-[#19D8F2]">
            {String(clamped).padStart(2, '0')}%
          </span>
        )}
      </div>
      <div className="relative h-[2px] w-full overflow-hidden bg-[#7892A8]/20">
        {clamped !== undefined ? (
          <div
            className="h-full bg-[#19D8F2] shadow-[0_0_12px_rgba(25,216,242,0.55)] transition-[width] duration-300"
            style={{ width: `${clamped}%` }}
          />
        ) : (
          <div className="animate-loading-sweep h-full w-1/3 bg-gradient-to-r from-transparent via-[#19D8F2] to-transparent" />
        )}
      </div>
    </div>
  );
}
