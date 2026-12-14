import { useEffect, useState } from 'react';
import { CHAPTERS_10 } from '../../data/chapters10';

interface NavigationHUDProps {
  activeChapterIndex: number;
  scrollProgress: number;
  onNavigateTo: (sectionId: string) => void;
}

const PRIMARY_NAV = [
  { label: 'Home', target: 'hero' },
  { label: 'Explore Tema', target: 'interactive-3d-map' },
  { label: '26 Communities', target: 'communities-directory' },
  { label: 'History', target: 'chapter-02' },
  { label: 'Landmarks', target: 'wider-tema' },
  { label: 'Gallery', target: 'gallery' },
  { label: 'About', target: 'about' },
];

export function NavigationHUD({
  activeChapterIndex,
  scrollProgress,
  onNavigateTo,
}: NavigationHUDProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleJump = (id: string) => {
    setMenuOpen(false);
    onNavigateTo(id);
  };

  const activeChapter =
    activeChapterIndex >= 1 && activeChapterIndex <= CHAPTERS_10.length
      ? CHAPTERS_10[activeChapterIndex - 1]
      : null;

  return (
    <>
      {/* Top Progress Hairline */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent">
        <div
          className="h-full bg-[#C8A26A] transition-[width] duration-150 ease-out"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
        />
      </div>

      {/* Adaptive Editorial Header (mix-blend-difference stays crisp on BOTH Obsidian & Warm Ivory acts!) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-5 py-5 text-[#F3EFE6] mix-blend-difference sm:px-10 sm:py-6">
        <div className="mx-auto flex max-w-[1680px] items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleJump('hero')}
            className="pointer-events-auto group flex items-center gap-3 text-left"
            data-cursor="TOP"
          >
            <span className="font-display text-xs font-semibold uppercase tracking-[0.28em]">
              TEMA
            </span>
            <span className="hidden h-3 w-[1px] bg-[#F3EFE6]/40 sm:inline-block" />
            <span className="hidden font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#F3EFE6]/75 sm:inline-block">
              05°38′N · 00°00′E
            </span>
          </button>

          {/* Desktop Primary Nav */}
          <nav
            aria-label="Primary navigation"
            className="pointer-events-auto hidden items-center gap-7 lg:flex"
          >
            {PRIMARY_NAV.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleJump(item.target)}
                className="relative py-1 text-[11px] uppercase tracking-[0.2em] text-[#F3EFE6]/80 transition-colors hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls: Active Chapter Readout + Index Overlay Trigger */}
          <div className="pointer-events-auto flex items-center gap-5">
            {activeChapter && (
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="hidden items-center gap-2 font-mono-spatial text-[10px] uppercase tracking-[0.22em] text-[#F3EFE6]/80 hover:text-white md:flex"
                data-cursor="INDEX"
              >
                <span>{activeChapter.number}</span>
                <span className="opacity-45">/</span>
                <span className="max-w-[130px] truncate">{activeChapter.shortTitle}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="Open Chapter Index and Navigation"
              className="flex items-center gap-2.5 border border-[#F3EFE6]/35 px-3.5 py-1.5 font-mono-spatial text-[10px] uppercase tracking-[0.24em] transition-colors hover:bg-[#F3EFE6] hover:text-[#07080A]"
              data-cursor={menuOpen ? 'CLOSE' : 'MENU'}
            >
              <span>{menuOpen ? 'Close' : 'Chapters'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Persistent Right-Edge Minimal Vertical Chapter Rail (Desktop) */}
      <aside
        aria-label="Chapter progress rail"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2 mix-blend-difference xl:flex"
      >
        {CHAPTERS_10.map((ch, idx) => {
          const isCurrent = activeChapterIndex === idx + 1;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => handleJump(ch.id)}
              className="group flex items-center gap-3 py-0.5 text-right"
              title={`Chapter ${ch.number}: ${ch.shortTitle}`}
            >
              <span
                className={`font-mono-spatial text-[9px] uppercase tracking-[0.2em] text-[#F3EFE6] transition-all duration-300 ${
                  isCurrent
                    ? 'translate-x-0 opacity-100'
                    : 'translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-80'
                }`}
              >
                {ch.number} · {ch.shortTitle}
              </span>
              <span
                className={`block h-[1px] transition-all duration-300 ${
                  isCurrent
                    ? 'w-7 bg-[#F3EFE6]'
                    : 'w-2.5 bg-[#F3EFE6]/35 group-hover:w-5 group-hover:bg-[#F3EFE6]/75'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Full-Screen Architectural Index Overlay */}
      <div
        className={`fixed inset-0 z-50 overflow-y-auto bg-[#07080A]/98 backdrop-blur-xl transition-all duration-500 ${
          menuOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        data-lenis-prevent
      >
        <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col justify-between px-6 py-8 sm:px-12 sm:py-10">
          <div className="flex items-center justify-between border-b border-[#F3EFE6]/12 pb-6">
            <div>
              <p className="font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#C8A26A]">
                GHANA BIG. TEMA BIGGER.
              </p>
              <p className="mt-1 text-xs text-[#8F8C84]">
                Complete Ten-Chapter Digital Documentary & 26-Community Atlas
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="border border-[#F3EFE6]/25 px-4 py-2 font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#F3EFE6] transition-colors hover:bg-[#F3EFE6] hover:text-[#07080A]"
            >
              Close [ESC]
            </button>
          </div>

          <div className="my-10 grid gap-12 lg:grid-cols-12">
            {/* Primary Sections */}
            <div className="lg:col-span-4">
              <p className="font-mono-spatial text-[10px] uppercase tracking-[0.3em] text-[#8F8C84]">
                Sections
              </p>
              <div className="mt-6 flex flex-col border-t border-[#F3EFE6]/12">
                {PRIMARY_NAV.map((item) => (
                  <button
                    key={item.target}
                    type="button"
                    onClick={() => handleJump(item.target)}
                    className="group flex items-center justify-between border-b border-[#F3EFE6]/12 py-3.5 text-left transition-colors hover:text-[#C8A26A]"
                  >
                    <span className="font-editorial text-2xl font-light text-[#F3EFE6] group-hover:text-[#C8A26A] sm:text-3xl">
                      {item.label}
                    </span>
                    <span className="font-mono-spatial text-[10px] tracking-[0.2em] text-[#8F8C84] transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* All 10 Chapters */}
            <div className="lg:col-span-8">
              <p className="font-mono-spatial text-[10px] uppercase tracking-[0.3em] text-[#8F8C84]">
                Ten Cinematic Chapters
              </p>
              <div className="mt-6 grid gap-x-8 sm:grid-cols-2">
                {CHAPTERS_10.map((ch, idx) => {
                  const active = activeChapterIndex === idx + 1;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => handleJump(ch.id)}
                      className="group flex items-baseline gap-4 border-b border-[#F3EFE6]/10 py-4 text-left transition-colors hover:border-[#C8A26A]/50"
                    >
                      <span
                        className={`font-mono-spatial text-xs ${
                          active ? 'text-[#C8A26A]' : 'text-[#8F8C84]'
                        }`}
                      >
                        {ch.number}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`font-editorial text-xl font-light transition-colors sm:text-2xl ${
                            active
                              ? 'italic text-[#C8A26A]'
                              : 'text-[#F3EFE6] group-hover:text-[#C8A26A]'
                          }`}
                        >
                          {ch.title}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-[#8F8C84]">
                          {ch.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F3EFE6]/12 pt-5 font-mono-spatial text-[10px] uppercase tracking-[0.24em] text-[#8F8C84]">
            <span>Tema Metropolitan · Tema West · Kpone-Katamanso</span>
            <span>05°38′N · 00°00′E</span>
          </div>
        </div>
      </div>
    </>
  );
}
