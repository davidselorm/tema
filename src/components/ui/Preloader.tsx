import { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(100);
      setExiting(true);
      const t = window.setTimeout(onComplete, 160);
      return () => window.clearTimeout(t);
    }

    let raf = 0;
    const start = performance.now();
    const duration = 900;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        window.setTimeout(onComplete, 520);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080D12] transition-all duration-700 ease-out ${
        exiting ? 'opacity-0 pointer-events-none scale-[1.02]' : 'opacity-100'
      }`}
      aria-label="Loading Ghana Big. Tema Bigger."
    >
      <div
        className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-[#54D6E8]/40 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 text-center px-6 max-w-xl">
        <div className="font-mono-telemetry text-[10px] sm:text-[11px] tracking-[0.34em] text-[#54D6E8] uppercase mb-5">
          05°38′34″N · 00°00′03″E · PRIME MERIDIAN
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[0.06em] text-[#F5F4EF] leading-[1.02]">
          GHANA BIG.
          <span className="block text-[#54D6E8] mt-1">TEMA BIGGER.</span>
        </h1>

        <p className="font-mono-telemetry text-[10px] tracking-[0.26em] text-[#929DA6] uppercase mt-4">
          AN IMMERSIVE JOURNEY THROUGH TEMA, GHANA
        </p>

        <div className="w-56 sm:w-64 h-px bg-[#F5F4EF]/14 mx-auto mt-8 overflow-hidden">
          <div
            className="h-full bg-[#54D6E8] transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="font-mono-telemetry text-[10px] tracking-[0.24em] text-[#929DA6] mt-3">
          {String(progress).padStart(3, '0')}% · LOADING SATELLITE & ARCHIVE
        </div>
      </div>
    </div>
  );
}
