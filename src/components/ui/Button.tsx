import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconRight?: ReactNode;
  iconLeft?: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'border border-[#19D8F2] bg-[#19D8F2] text-[#050B14] hover:bg-transparent hover:text-[#EAF4FA] hover:shadow-[0_0_24px_rgba(25,216,242,0.18)]',
  secondary:
    'border border-[#7892A8]/40 bg-[#081522]/75 text-[#EAF4FA] hover:border-[#19D8F2] hover:text-[#19D8F2]',
  ghost:
    'border border-transparent bg-transparent text-[#EAF4FA]/85 hover:border-[#7892A8]/35 hover:bg-[#081522]/60 hover:text-[#19D8F2]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[10px] tracking-[0.22em]',
  md: 'px-6 py-3 text-[11px] tracking-[0.22em]',
  lg: 'px-8 py-4 text-xs tracking-[0.24em]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`group inline-flex cursor-pointer items-center justify-center gap-2.5 font-body font-semibold uppercase transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-40 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {iconLeft && <span className="shrink-0">{iconLeft}</span>}
      <span>{children}</span>
      {iconRight && (
        <span className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">
          {iconRight}
        </span>
      )}
    </button>
  );
}
