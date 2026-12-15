import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to?: string;
  external?: boolean;
  subtle?: boolean;
  children: ReactNode;
}

export function TextLink({
  to,
  href,
  external = false,
  subtle = false,
  className = '',
  children,
  ...props
}: TextLinkProps) {
  const baseClass = `group relative inline-flex items-center gap-1.5 pb-1 font-body text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
    subtle ? 'text-[#7892A8] hover:text-[#EAF4FA]' : 'text-[#EAF4FA] hover:text-[#19D8F2]'
  } ${className}`;

  const underline = (
    <span
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-px bg-[#7892A8]/35 transition-colors duration-300 group-hover:bg-[#19D8F2]"
    />
  );

  const inner = (
    <>
      <span>{children}</span>
      {external && (
        <ArrowUpRight className="h-3.5 w-3.5 text-[#19D8F2] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      )}
      {underline}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClass}>
        {inner}
      </Link>
    );
  }

  return (
    <a
      href={href ?? '#'}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className={baseClass}
      {...props}
    >
      {inner}
    </a>
  );
}
