import { useEffect, useState } from 'react';
import { CHAPTERS_10 } from '../../data/chapters10';

interface NavigationHUDProps {
  activeChapterIndex: number; // 0 = Hero, 1..10 = Chapters, 11 = Explore/Map
  scrollProgress: number;
  onNavigateTo: (targetId: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', id: 'hero' },
  { label: 'Explore Tema', id: 'interactive-3d-map' },
  { label: '26 Communities', id: 'communities-26' },
  { label: 'History', id: 'chapter-02' },
  { label: 'Landmarks', id: 'associated-settlements' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'About', id: 'about' },
];

export function NavigationHUD({
  activeChapterIndex,
  scrollProgress,
  onNavigateTo,
}: NavigationHUDProps) {
  const [scrolled, setScrolled] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!indexOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIndexOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [indexOpen]);

  const jump = (id: string) => {
    setIndexOpen(false);
    onNavigateTo(id);
  };

  const activeChapter =
    activeChapterIndex >= 1 && activeChapterIndex <= CHAPTERS_10.length
      ? CHAPTERS_10[activeChapterIndex - 1]
      : null;

  return (
    <>
      {/* Razor-thin 1px reading progress hairline at top viewport edge */}
      <div className="fixed top-0 left-0 right-0 h-px z-50 bg-[#F4F0E8]/10 pointer-events-none">
        <div
          className="h-full bg-[#C8A26A] transition-[width] duration-150 ease-out"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Whisper-quiet top navigation bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0A0A0B]/82 backdrop-blur-md border-b border-[#F4F0E8]/8'
            : 'bg-gradient-to-b from-[#0A0A0B]/70 via-[#0A0A0B]/25 to-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 h-16 sm:h-20 flex items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => jump('hero')}
            className="font-editorial text-xl sm:text-2xl tracking-[0.14em] text-[#F4F0E8] hover:text-[#C8A26A] transition-colors cursor-pointer"
          >
            TEMA
          </button>

          {/* Clean Editorial Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jump(item.id)}
                className="text-[11px] uppercase tracking-[0.2em] text-[#F4F0E8]/75 hover:text-[#F4F0E8] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Subtle Chapters / Menu trigger */}
          <button
            type="button"
            onClick={() => setIndexOpen(true)}
            className="text-[11px] uppercase tracking-[0.22em] text-[#F4F0E8]/85 hover:text-[#C8A26A] transition-colors cursor-pointer"
          >
            Chapters
          </button>
        </div>
      </header>

      {/* Whisper-quiet Persistent Chapter Indicator (Bottom Left, Desktop) */}
      {activeChapter && (
        <button
          type="button"
          onClick={() => setIndexOpen(true)}
          className="fixed bottom-7 left-8 z-30 hidden lg:flex items-center gap-3 text-left group cursor-pointer mix-blend-difference"
          aria-label="Open chapter index"
        >
          <span className="text-[11px] tracking-[0.22em] text-[#F4F0E8]/60">
            {activeChapter.number} / 10
          </span>
          <span className="w-6 h-px bg-[#F4F0E8]/30 group-hover:w-10 transition-all" />
          <span className="font-editorial italic text-base text-[#F4F0E8]/90">
            {activeChapter.shortTitle}
          </span>
        </button>
      )}

      {/* Full-Screen Quiet Editorial Chapters & Navigation Overlay */}
      {indexOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0A0A0B]/98 backdrop-blur-xl overflow-y-auto px-6 sm:px-14 py-8 sm:py-12"
          role="dialog"
          aria-modal="true"
          aria-label="Chapter Index"
          data-lenis-prevent
        >
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between pb-6 hairline-b">
              <span className="font-editorial text-2xl tracking-[0.12em] text-[#F4F0E8]">
                Ghana Big. <span className="italic text-[#C8A26A]">Tema Bigger.</span>
              </span>
              <button
                type="button"
                onClick={() => setIndexOpen(false)}
                className="text-[11px] uppercase tracking-[0.22em] text-[#8E8B84] hover:text-[#F4F0E8] cursor-pointer"
              >
                Close
              </button>
            </div>

            {/* Mobile & Quick Section Links */}
            <div className="flex flex-wrap gap-x-8 gap-y-3 py-8 hairline-b">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jump(item.id)}
                  className="text-xs uppercase tracking-[0.22em] text-[#F4F0E8]/80 hover:text-[#C8A26A] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* 10 Chapters Editorial Table of Contents */}
            <div className="py-8">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#8E8B84] mb-6">
                Table of Contents
              </p>
              <div className="divide-y divide-[#F4F0E8]/10">
                {CHAPTERS_10.map((ch, i) => {
                  const isCurrent = activeChapterIndex === i + 1;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => jump(ch.id)}
                      className="group w-full py-4 sm:py-5 flex items-baseline justify-between gap-6 text-left cursor-pointer"
                    >
                      <div className="flex items-baseline gap-6 sm:gap-10">
                        <span className="text-xs tracking-[0.2em] text-[#8E8B84] w-7">
                          {ch.number}
                        </span>
                        <div>
                          <span
                            className={`font-editorial text-2xl sm:text-4xl font-light tracking-[0.01em] transition-colors ${
                              isCurrent
                                ? 'text-[#C8A26A] italic'
                                : 'text-[#F4F0E8] group-hover:text-[#C8A26A]'
                            }`}
                          >
                            {ch.title
                              .toLowerCase()
                              .replace(/\b\w/g, (l) => l.toUpperCase())}
                          </span>
                          <p className="text-xs text-[#8E8B84] mt-1 hidden sm:block">
                            {ch.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#8E8B84] group-hover:text-[#F4F0E8] transition-colors shrink-0">
                        Enter
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
