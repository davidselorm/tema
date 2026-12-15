import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useNavigationStore } from '@/state/useNavigationStore';
import { SoundControl } from './SoundControl';

export interface NavItem {
  label: string;
  to: string;
  sectionId?: string;
}

export interface FloatingNavProps {
  items: readonly NavItem[];
  activeId?: string;
  onSelectSection?: (sectionId: string) => void;
  /** 'fixed' floats transparently over page; 'preview' renders embedded inside a showcase frame. */
  mode?: 'fixed' | 'preview';
}

/**
 * Minimal, transparent floating navigation bar with Electric Cyan active states,
 * integrated user-initiated sound control, and dedicated mobile full-screen drawer.
 */
export function FloatingNav({
  items,
  activeId,
  onSelectSection,
  mode = 'fixed',
}: FloatingNavProps) {
  const location = useLocation();
  const isMenuOpen = useNavigationStore((state) => state.isMenuOpen);
  const setMenuOpen = useNavigationStore((state) => state.setMenuOpen);
  const toggleMenu = useNavigationStore((state) => state.toggleMenu);

  useEffect(() => {
    if (mode !== 'fixed' || !isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mode, isMenuOpen, setMenuOpen]);

  const isItemActive = (item: NavItem) => {
    if (activeId && item.sectionId) return activeId === item.sectionId;
    return location.pathname === item.to;
  };

  const handleNavClick = (item: NavItem) => {
    setMenuOpen(false);
    if (item.sectionId && onSelectSection) {
      onSelectSection(item.sectionId);
    }
  };

  const wrapperClass =
    mode === 'fixed'
      ? 'fixed inset-x-0 top-0 z-40 border-b border-[#7892A8]/16 bg-[#050B14]/58 backdrop-blur-xl'
      : 'relative w-full border border-[#7892A8]/22 bg-[#050B14]/70 backdrop-blur-xl';

  return (
    <>
      <header className={wrapperClass}>
        <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-4 px-5 py-3.5 sm:px-10">
          {/* Minimal Architectural Wordmark */}
          <Link to="/" className="group flex items-center gap-3" onClick={() => setMenuOpen(false)}>
            <span className="h-2 w-2 bg-[#19D8F2] shadow-[0_0_10px_rgba(25,216,242,0.85)] transition-transform duration-300 group-hover:scale-125" />
            <span className="font-display text-xs font-bold uppercase tracking-[0.26em] text-[#EAF4FA]">
              TEMA
            </span>
            <span className="hidden h-3 w-px bg-[#7892A8]/35 sm:inline-block" />
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-[#7892A8] sm:inline-block">
              GHANA BIG. TEMA BIGGER.
            </span>
          </Link>

          {/* Desktop Navigation — Minimal Transparent Links with Electric Cyan Active State */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
            {items.map((item) => {
              const active = isItemActive(item);
              const linkClass = `relative py-1.5 type-nav transition-colors duration-300 ${
                active ? 'text-[#19D8F2]' : 'text-[#EAF4FA]/78 hover:text-[#EAF4FA]'
              }`;

              const activeIndicator = active ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-[15px] h-[1.5px] bg-[#19D8F2] shadow-[0_0_10px_rgba(25,216,242,0.75)]"
                />
              ) : null;

              if (item.sectionId && onSelectSection) {
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    aria-current={active ? 'location' : undefined}
                    className={`cursor-pointer ${linkClass}`}
                  >
                    {item.label}
                    {activeIndicator}
                  </button>
                );
              }

              return (
                <Link
                  key={item.label}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={linkClass}
                >
                  {item.label}
                  {activeIndicator}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Sound Toggle + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <span className="inline-flex sm:hidden">
              <SoundControl compact />
            </span>
            <span className="hidden sm:inline-flex">
              <SoundControl />
            </span>

            {mode === 'fixed' && (
              <button
                type="button"
                onClick={toggleMenu}
                aria-expanded={isMenuOpen}
                aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 border border-[#7892A8]/35 bg-[#081522]/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#EAF4FA] transition-colors hover:border-[#19D8F2] hover:text-[#19D8F2] lg:hidden"
              >
                {isMenuOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
                <span>{isMenuOpen ? 'Close' : 'Menu'}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Dedicated Full-Screen Editorial Mobile Navigation Drawer (never shrunk desktop links) */}
      {mode === 'fixed' && (
        <div
          aria-hidden={!isMenuOpen}
          className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#050B14]/98 px-6 pb-10 pt-24 backdrop-blur-2xl transition-all duration-300 lg:hidden ${
            isMenuOpen
              ? 'pointer-events-auto translate-y-0 opacity-100'
              : 'pointer-events-none -translate-y-4 opacity-0'
          }`}
          data-lenis-prevent
        >
          <div className="absolute right-5 top-4">
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close mobile menu"
              className="inline-flex items-center gap-2 border border-[#7892A8]/35 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#EAF4FA]"
            >
              <span>Close</span>
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="border-t border-[#7892A8]/20">
            {items.map((item, idx) => {
              const active = isItemActive(item);
              const content = (
                <div className="flex items-baseline justify-between border-b border-[#7892A8]/16 py-4">
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-[10px] ${
                        active ? 'text-[#19D8F2]' : 'text-[#7892A8]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`font-display text-2xl font-bold uppercase tracking-[-0.02em] ${
                        active ? 'text-[#19D8F2]' : 'text-[#EAF4FA]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                  {active && <span className="h-1.5 w-1.5 bg-[#19D8F2]" />}
                </div>
              );

              if (item.sectionId && onSelectSection) {
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className="block w-full text-left"
                  >
                    {content}
                  </button>
                );
              }

              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="block w-full"
                >
                  {content}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-between border-t border-[#7892A8]/20 pt-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7892A8]">
              Tema, Ghana
            </span>
            <SoundControl />
          </div>
        </div>
      )}
    </>
  );
}
