import { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hold = reduced ? 120 : 850;
    const t1 = window.setTimeout(() => setFading(true), hold);
    const t2 = window.setTimeout(onComplete, hold + (reduced ? 150 : 650));
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0A0B] transition-opacity duration-700 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="Opening Tema Documentary"
    >
      <div className="text-center px-6">
        <p className="text-[11px] uppercase tracking-[0.35em] text-[#8E8B84] mb-5">
          Tema · Ghana
        </p>
        <h1 className="font-editorial font-light text-4xl sm:text-6xl tracking-[0.04em] text-[#F4F0E8]">
          Ghana Big. <span className="italic text-[#C8A26A]">Tema Bigger.</span>
        </h1>
      </div>
    </div>
  );
}
