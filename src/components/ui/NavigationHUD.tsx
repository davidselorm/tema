import { useEffect, useState } from 'react';
import { CHAPTERS_10 } from '../../data/chapters10';
import { COMMUNITIES_26 } from '../../data/communities26';
import { useRouter } from '../../lib/router';

interface NavigationHUDProps {
  activeChapterIndex: number;
  scrollProgress: number;
  onScrollHomeSection: (sectionId: string) => void;
  onOpenAssetDatabase: () => void;
}

const PRIMARY_ROUTES = [
  { label: 'Home', to: '/', view: 'home' as const },
  { label: 'Explore 3D', to: '/explore', view: 'explore' as const },
  { label: '26 Communities', to: '/communities', view: 'communities' as const },
  { label: 'Landmarks', to: '/landmarks', view: 'landmarks' as const },
  { label: 'Gallery', to: '/gallery', view: 'gallery' as const },
  { label: 'About', to: '/about', view: 'about' as const },
];

export function NavigationHUD({
  activeChapterIndex,
  scrollProgress,
  onScrollHomeSection,
  onOpenAssetDatabase,
}: NavigationHUDProps) {
  const { route, navigate } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleGoRoute = (to: string) => {
    setMenuOpen(false);
    navigate(to);
  };

  const handleGoChapter = (sectionId: string) => {
    setMenuOpen(false);
    if (route.view === 'home') {
      onScrollHomeSection(sectionId);
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  const isHome = route.view === 'home';
  const activeChapter =
    isHome && activeChapterIndex >= 1 && activeChapterIndex <= CHAPTERS_10.length
      ? CHAPTERS_10[activeChapterIndex - 1]
      : null;

  return (
    <>
      {/* Top Scroll Progress Hairline */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-[#F4F1E9]/8">
        <div
          className="h-full bg-gradient-to-r from-[#176080] via-[#C7A66A] to-[#F4F1E9] transition-[width] duration-150 ease-out"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
        />
      </div>

      {/* Architectural Glass Header — razor legible across Midnight Black, Deep Ocean & Warm Ivory */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[#F4F1E9]/10 bg-[#080B10]/76 px-5 py-3.5 text-[#F4F1E9] backdrop-blur-xl sm:px-10 sm:py-4">
        <div className="mx-auto flex max-w-[1640px] items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleGoRoute('/')}
            className="group flex items-center gap-3 text-left"
            data-cursor="HOME"
          >
            <span className="inline-flex h-2 w-2 bg-[#C7A66A] transition-transform duration-300 group-hover:scale-125" />
            <span className="font-display text-xs font-bold uppercase tracking-[0.26em] text-[#F4F1E9]">
              TEMA
            </span>
            <span className="hidden h-3 w-[1px] bg-[#F4F1E9]/22 sm:inline-block" />
            <span className="hidden font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#A5ADB5] sm:inline-block">
              05°38′N · 00°00′E
            </span>
          </button>

          {/* Desktop Primary Route Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {PRIMARY_ROUTES.map((item) => {
              const active =
                route.view === item.view ||
                (item.view === 'communities' && route.view === 'community-detail');
              return (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => handleGoRoute(item.to)}
                  className={`relative py-1 font-display text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                    active ? 'text-[#C7A66A]' : 'text-[#F4F1E9]/78 hover:text-[#F4F1E9]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#C7A66A]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Live Chapter Readout + Architectural Index Trigger */}
          <div className="flex items-center gap-4">
            {activeChapter && (
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="hidden items-center gap-2 font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#A5ADB5] transition-colors hover:text-[#F4F1E9] xl:flex"
                data-cursor="INDEX"
              >
                <span className="text-[#C7A66A]">{activeChapter.number}</span>
                <span className="opacity-45">/</span>
                <span className="max-w-[130px] truncate">{activeChapter.shortTitle}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="Open Complete City Index and Chapters"
              className="flex items-center gap-2.5 border border-[#C7A66A]/45 bg-[#102A3A]/55 px-3.5 py-1.5 font-display text-[10px] font-medium uppercase tracking-[0.22em] text-[#F4F1E9] transition-colors hover:border-[#C7A66A] hover:bg-[#C7A66A] hover:text-[#080B10]"
              data-cursor={menuOpen ? 'CLOSE' : 'INDEX'}
            >
              <span>{menuOpen ? 'Close' : 'City Index'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Persistent Right-Edge Chapter Progress Rail (Homepage Desktop) */}
      {isHome && (
        <aside
          aria-label="Chapter progress rail"
          className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2 xl:flex"
        >
          {CHAPTERS_10.map((ch, idx) => {
            const isCurrent = activeChapterIndex === idx + 1;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleGoChapter(ch.id)}
                className="group flex items-center gap-3 py-0.5 text-right"
                title={`Chapter ${ch.number}: ${ch.shortTitle}`}
              >
                <span
                  className={`rounded-none bg-[#080B10]/80 px-2 py-0.5 font-mono-spatial text-[9px] uppercase tracking-[0.2em] backdrop-blur-sm transition-all duration-300 ${
                    isCurrent
                      ? 'translate-x-0 text-[#C7A66A] opacity-100'
                      : 'translate-x-2 text-[#F4F1E9] opacity-0 group-hover:translate-x-0 group-hover:opacity-90'
                  }`}
                >
                  {ch.number} · {ch.shortTitle}
                </span>
                <span
                  className={`block h-[2px] transition-all duration-300 ${
                    isCurrent
                      ? 'w-7 bg-[#C7A66A]'
                      : 'w-2.5 bg-[#A5ADB5]/50 group-hover:w-5 group-hover:bg-[#F4F1E9]'
                  }`}
                />
              </button>
            );
          })}
        </aside>
      )}

      {/* Full-Screen Architectural Index Overlay (Routes + 10 Chapters + All 26 Communities) */}
      <div
        className={`fixed inset-0 z-50 overflow-y-auto bg-[#080B10]/98 backdrop-blur-2xl transition-all duration-500 ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        data-lenis-prevent
      >
        <div className="mx-auto flex min-h-screen max-w-[1480px] flex-col justify-between px-6 py-8 sm:px-12 sm:py-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F1E9]/12 pb-6">
            <div>
              <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#C7A66A]">
                GHANA BIG. TEMA BIGGER.
              </p>
              <p className="mt-1 text-xs text-[#A5ADB5]">
                Complete 3D City Experience · 10 Documentary Chapters · 26 Planned Communities
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenAssetDatabase();
                }}
                className="border border-[#176080]/70 bg-[#102A3A]/60 px-4 py-2 font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#F4F1E9] transition-colors hover:border-[#C7A66A] hover:text-[#C7A66A]"
              >
                77-Plate Database
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="border border-[#F4F1E9]/25 px-4 py-2 font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#F4F1E9] transition-colors hover:bg-[#F4F1E9] hover:text-[#080B10]"
              >
                Close [ESC]
              </button>
            </div>
          </div>

          <div className="my-10 grid gap-12 lg:grid-cols-12">
            {/* Primary Pages */}
            <div className="lg:col-span-4">
              <p className="font-mono-spatial text-[10px] uppercase tracking-[0.3em] text-[#A5ADB5]">
                Dedicated Pages
              </p>
              <div className="mt-5 flex flex-col border-t border-[#F4F1E9]/12">
                {PRIMARY_ROUTES.map((item) => (
                  <button
                    key={item.to}
                    type="button"
                    onClick={() => handleGoRoute(item.to)}
                    className="group flex items-center justify-between border-b border-[#F4F1E9]/12 py-3.5 text-left transition-colors"
                  >
                    <span className="font-display text-2xl font-medium tracking-[-0.02em] text-[#F4F1E9] group-hover:text-[#C7A66A]">
                      {item.label}
                    </span>
                    <span className="font-mono-spatial text-[10px] tracking-[0.2em] text-[#A5ADB5] transition-transform group-hover:translate-x-1 group-hover:text-[#C7A66A]">
                      →
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* All 10 Documentary Chapters */}
            <div className="lg:col-span-8">
              <p className="font-mono-spatial text-[10px] uppercase tracking-[0.3em] text-[#A5ADB5]">
                Ten Cinematic Chapters (Homepage Scrollytelling)
              </p>
              <div className="mt-5 grid gap-x-8 sm:grid-cols-2">
                {CHAPTERS_10.map((ch, idx) => {
                  const active = isHome && activeChapterIndex === idx + 1;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => handleGoChapter(ch.id)}
                      className="group flex items-baseline gap-4 border-b border-[#F4F1E9]/10 py-3.5 text-left transition-colors hover:border-[#C7A66A]/55"
                    >
                      <span
                        className={`font-mono-spatial text-xs ${
                          active ? 'text-[#C7A66A]' : 'text-[#A5ADB5]'
                        }`}
                      >
                        {ch.number}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`font-editorial text-xl transition-colors sm:text-2xl ${
                            active
                              ? 'italic text-[#C7A66A]'
                              : 'text-[#F4F1E9] group-hover:text-[#C7A66A]'
                          }`}
                        >
                          {ch.title}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-[#A5ADB5]">{ch.subtitle}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Instant Direct Jump Matrix for All 26 Communities */}
              <div className="mt-9">
                <p className="font-mono-spatial text-[10px] uppercase tracking-[0.3em] text-[#A5ADB5]">
                  Direct Community Pages (C01 → C26)
                </p>
                <div className="mt-4 grid grid-cols-6 gap-1.5 sm:grid-cols-9 md:grid-cols-13">
                  {COMMUNITIES_26.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleGoRoute(`/communities/${c.id}`)}
                      className="border border-[#F4F1E9]/14 bg-[#102A3A]/35 py-2 text-center font-mono-spatial text-[11px] text-[#F4F1E9] transition-colors hover:border-[#C7A66A] hover:bg-[#C7A66A] hover:text-[#080B10]"
                      title={c.name}
                    >
                      {String(c.number).padStart(2, '0')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F1E9]/12 pt-5 font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#A5ADB5]">
            <span>Tema Metropolitan · Tema West · Kpone-Katamanso</span>
            <span>05°38′N · 00°00′E</span>
          </div>
        </div>
      </div>
    </>
  );
}
