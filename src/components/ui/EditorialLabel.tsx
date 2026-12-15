import type { ReactNode } from 'react';

export interface EditorialLabelProps {
  children: ReactNode;
  accent?: 'cyan' | 'steel' | 'white';
  prefix?: 'none' | 'line' | 'dot';
  className?: string;
}

const COLOR_MAP = {
  cyan: 'text-[#19D8F2]',
  steel: 'text-[#7892A8]',
  white: 'text-[#EAF4FA]',
};

export function EditorialLabel({
  children,
  accent = 'cyan',
  prefix = 'none',
  className = '',
}: EditorialLabelProps) {
  return (
    <span className={`inline-flex items-center gap-3 type-label ${COLOR_MAP[accent]} ${className}`}>
      {prefix === 'line' && (
        <span className="inline-block h-px w-7 bg-[#19D8F2]" aria-hidden="true" />
      )}
      {prefix === 'dot' && (
        <span
          className="inline-block h-1.5 w-1.5 bg-[#19D8F2] shadow-[0_0_8px_rgba(25,216,242,0.85)]"
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
    </span>
  );
}
