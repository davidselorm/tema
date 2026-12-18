import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

interface MeridianShellProps {
  title: string;
  children: ReactNode;
  /** Light travertine alabaster canvas instead of dark volcanic basalt */
  surface?: 'dark' | 'light';
  /** Fullscreen viewport without footer (e.g., interactive atlas map) */
  immersive?: boolean;
}

const NAV_LINKS = [
  { label: 'Index', to: '/' },
  { label: 'Atlas', to: '/explore' },
  { label: 'Districts', to: '/communities' },
  { label: 'Landmarks', to: '/landmarks' },
  { label: 'Archive', to: '/gallery' },
  { label: 'Colophon', to: '/about' },
] as const;

function useGmtClock() {
  const [time, setTime] = useState(() => formatGmt());
  useEffect(() => {
    const id = window.setInterval(() => setTime(formatGmt()), 30_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

function formatGmt(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Africa/Accra',
    }).format(new Date());
  } catch {
    return '00:00';
  }
}

export function MeridianShell({
  title,
  children,
  surface = 'dark',
  immersive = false,
}: MeridianShellProps) {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const gmtTime = useGmtClock();

  useEffect(() => {
    document.title = title === 'Home' ? 'TEMA — Meridian 0° | Ghana Big. Tema Bigger.' : `${title} — TEMA Meridian 0°`;
  }, [title]);

  useEffect(() => {
    setMenuOpen(false);
    if (!immersive) window.scrollTo(0, 0);
  }, [pathname, immersive]);

  const isLight = surface === 'light';

  return (
    <div
      className={`min-h-screen w-full transition-colors ${
        isLight ? 'bg-[#F4EFE6] text-[#141210]' : 'bg-[#0D0C0A] text-[#F4EFE6]'
      }`}
    >
      {/* Editorial Floating Masthead */}
      <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-3 sm:px-6">
        <div
          className={`mx-auto flex h-12 max-w-[1440px] items-center justify-between rounded-full border px-4 backdrop-blur-xl transition-colors sm:px-5 ${
            isLight
              ? 'border-[#141210]/12 bg-[#F4EFE6]/85 text-[#141210]'
              : 'border-[#F4EFE6]/12 bg-[#0D0C0A]/78 text-[#F4EFE6]'
          }`}
        >
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <span className="h-2 w-2 rounded-full bg-[#D4A359] meridian-pulse" aria-hidden="true" />
            <span className="font-display-ed text-xs font-bold uppercase tracking-[0.22em]">
              Tema <span className="text-[#D4A359]">0°</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `font-mono-ed text-[10px] uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? 'text-[#D4A359]'
                      : isLight
                        ? 'text-[#141210]/65 hover:text-[#141210]'
                        : 'text-[#F4EFE6]/65 hover:text-[#F4EFE6]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <span
              className={`hidden font-mono-ed text-[10px] tracking-[0.14em] sm:inline ${
                isLight ? 'text-[#6E675C]' : 'text-[#F4EFE6]/55'
              }`}
            >
              5.63°N · 0.00° · {gmtTime} GMT
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-current/15 md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="mx-auto mt-2 max-w-[1440px] rounded-3xl border border-[#F4EFE6]/12 bg-[#141210]/95 p-5 text-[#F4EFE6] backdrop-blur-xl md:hidden">
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `font-display-ed text-lg font-semibold uppercase tracking-wide ${
                      isActive ? 'text-[#D4A359]' : 'text-[#F4EFE6]/85'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <p className="mt-4 border-t border-[#F4EFE6]/10 pt-3 font-mono-ed text-[10px] uppercase tracking-[0.18em] text-[#D4A359]">
              Tema, Ghana · {gmtTime} GMT (UTC+0)
            </p>
          </div>
        )}
      </header>

      <main>{children}</main>

      {!immersive && (
        <footer className="relative overflow-hidden border-t border-[#F4EFE6]/10 bg-[#0D0C0A] px-5 pb-12 pt-20 text-[#F4EFE6] sm:px-10">
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
              <div>
                <p className="font-mono-ed text-[10px] uppercase tracking-[0.24em] text-[#D4A359]">
                  Greenwich Meridian · Gulf of Guinea
                </p>
                <p className="mt-3 font-serif-ed text-5xl italic leading-none text-[#F4EFE6] sm:text-7xl">
                  Ghana Big. Tema Bigger.
                </p>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono-ed text-[10px] uppercase tracking-[0.2em] text-[#F4EFE6]/65">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="transition-colors hover:text-[#D4A359]"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/design-system"
                  className="transition-colors hover:text-[#D4A359]"
                >
                  System
                </Link>
              </div>
            </div>

            <div className="mt-14 flex flex-col justify-between gap-3 border-t border-[#F4EFE6]/10 pt-6 font-mono-ed text-[10px] uppercase tracking-[0.16em] text-[#F4EFE6]/45 sm:flex-row">
              <span>All photography sourced &amp; credited locally · Zero fabricated records</span>
              <span>Meridian 0° Editorial Edition</span>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
