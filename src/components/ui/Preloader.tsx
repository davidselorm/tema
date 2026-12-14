import { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [parting, setParting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(100);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 1150;
    let rafId = 0;
    let doneTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setParting(true);
        doneTimer = window.setTimeout(onComplete, 620);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#080B10] transition-opacity duration-500 ${
        parting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-label="Loading Ghana Big. Tema Bigger."
    >
      {/* Subtle Deep Ocean atmospheric horizon glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(23,96,128,0.22)_0%,rgba(16,42,58,0.14)_38%,rgba(8,11,16,1)_78%)]"
        aria-hidden="true"
      />

      {/* Parting architectural shutter curtains */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-1/2 border-b border-[#C7A66A]/20 bg-[#080B10] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          parting ? '-translate-y-full' : 'translate-y-0'
        }`}
      />
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-1/2 border-t border-[#C7A66A]/20 bg-[#080B10] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          parting ? 'translate-y-full' : 'translate-y-0'
        }`}
      />

      {/* Centered Editorial Title Plate */}
      <div
        className={`relative z-10 flex flex-col items-center px-6 text-center transition-all duration-500 ${
          parting ? 'scale-95 opacity-0' : 'opacity-100'
        }`}
      >
        <p className="font-mono-spatial text-[10px] uppercase tracking-[0.42em] text-[#C7A66A]">
          05°38′N · 00°00′E · REPUBLIC OF GHANA
        </p>

        <h1 className="font-display mt-5 text-3xl font-bold uppercase tracking-[-0.03em] text-[#F4F1E9] sm:text-6xl">
          GHANA BIG.{' '}
          <span className="font-editorial font-normal italic normal-case text-[#C7A66A]">
            Tema Bigger.
          </span>
        </h1>

        <div className="mt-10 flex items-center gap-6">
          <div className="h-[2px] w-48 overflow-hidden bg-[#F4F1E9]/14 sm:w-72">
            <div
              className="h-full bg-gradient-to-r from-[#176080] via-[#C7A66A] to-[#F4F1E9] transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-mono-spatial w-10 text-right text-xs tabular-nums text-[#F4F1E9]/75">
            {String(progress).padStart(2, '0')}
          </span>
        </div>

        <p className="mt-4 font-mono-spatial text-[10px] uppercase tracking-[0.34em] text-[#A5ADB5]">
          26 Communities · 10 Chapters · 77 Verified Plates
        </p>
      </div>
    </div>
  );
}
