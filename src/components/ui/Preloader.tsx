import { useEffect, useState } from 'react';
import { MEDIA_ARCHIVE } from '../../data/mediaArchive';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [parting, setParting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onComplete();
      return;
    }

    // Preload opening 3 hero frames silently during counter sweep
    [
      MEDIA_ARCHIVE.aerialSakumonoCity.src,
      MEDIA_ARCHIVE.cityscapeGphaTower.src,
      MEDIA_ARCHIVE.portContainersCranes.src,
    ].forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const start = performance.now();
    const duration = 1150;
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setParting(true);
        window.setTimeout(onComplete, 680);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#07080A] transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        parting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-label="Loading Tema Digital Experience"
    >
      {/* Top & bottom architectural shutter halves */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[#07080A] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{ transform: parting ? 'translateY(-100%)' : 'translateY(0)' }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[#07080A] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{ transform: parting ? 'translateY(100%)' : 'translateY(0)' }}
      />

      {/* Meridian Vertical Hairline */}
      <div
        className={`relative z-10 flex flex-col items-center text-center transition-all duration-500 ${
          parting ? 'scale-95 opacity-0' : 'opacity-100'
        }`}
      >
        <p className="font-mono-spatial text-[10px] uppercase tracking-[0.42em] text-[#C8A26A]">
          05°38′N · 00°00′E · REPUBLIC OF GHANA
        </p>

        <h1 className="font-editorial mt-5 text-4xl font-light tracking-[0.06em] text-[#F3EFE6] sm:text-6xl">
          Ghana Big. <span className="italic text-[#C8A26A]">Tema Bigger.</span>
        </h1>

        <div className="mt-10 flex items-center gap-6">
          <div className="h-[1px] w-44 overflow-hidden bg-[#F3EFE6]/15 sm:w-64">
            <div
              className="h-full bg-[#C8A26A] transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-mono-spatial w-10 text-right text-xs tabular-nums text-[#F3EFE6]/70">
            {String(progress).padStart(2, '0')}
          </span>
        </div>

        <p className="mt-4 text-[10px] uppercase tracking-[0.34em] text-[#8F8C84]">
          26 Communities · 10 Chapters · 60 Verified Plates
        </p>
      </div>
    </div>
  );
}
