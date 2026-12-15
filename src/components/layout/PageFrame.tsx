import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { FloatingNav, type NavItem } from '@/components/ui';

export const SITE_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Explore', to: '/explore' },
  { label: 'Communities', to: '/communities' },
  { label: 'Landmarks', to: '/landmarks' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About', to: '/about' },
];

export interface PageFrameProps {
  title: string;
  children: ReactNode;
  /** Full-bleed pages (e.g. the map) skip the footer and top padding. */
  immersive?: boolean;
}

/**
 * Shared chrome for every content page: floating navigation, document title and sourced footer.
 */
export function PageFrame({ title, children, immersive = false }: PageFrameProps) {
  useEffect(() => {
    document.title = `${title} — GHANA BIG. TEMA BIGGER.`;
    window.scrollTo({ top: 0 });
  }, [title]);

  return (
    <div className="relative min-h-screen w-full bg-[#050B14] text-[#EAF4FA]">
      <FloatingNav items={SITE_NAV_ITEMS} />
      <div className={immersive ? '' : 'pt-[72px]'}>{children}</div>
      {!immersive && (
        <footer className="mt-24 border-t border-[#7892A8]/18 px-5 py-10 sm:px-10">
          <div className="mx-auto flex max-w-[1480px] flex-wrap items-baseline justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7892A8]">
            <span>Ghana Big. Tema Bigger.</span>
            <span>
              Map data © OpenStreetMap contributors ·{' '}
              <Link to="/about" className="text-[#19D8F2] hover:underline">
                Sources &amp; attributions
              </Link>
            </span>
          </div>
        </footer>
      )}
    </div>
  );
}
