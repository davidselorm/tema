export interface ScrollIndicatorProps {
  label?: string;
  onClick?: () => void;
  className?: string;
}

export function ScrollIndicator({
  label = 'Scroll to Explore',
  onClick,
  className = '',
}: ScrollIndicatorProps) {
  const content = (
    <>
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#7892A8] transition-colors group-hover:text-[#EAF4FA]">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="relative block h-11 w-px overflow-hidden bg-[#7892A8]/25"
      >
        <span className="animate-scroll-drop absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-transparent via-[#19D8F2] to-[#EAF4FA]" />
      </span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`group inline-flex cursor-pointer flex-col items-center gap-3 ${className}`}
      >
        {content}
      </button>
    );
  }

  return (
    <div className={`group inline-flex flex-col items-center gap-3 ${className}`}>{content}</div>
  );
}
