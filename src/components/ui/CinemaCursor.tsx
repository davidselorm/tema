import { useEffect, useRef, useState } from 'react';

/**
 * Ultra-refined desktop cinema cursor with spring-interpolated follower.
 * Morphs into a crisp minimal editorial pill ("VIEW", "EXPLORE", "3D", "OPEN")
 * whenever hovering any element carrying `data-cursor="..."`.
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export function CinemaCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const target = useRef({ x: -100, y: -100 });
  const current = useRef({ x: -100, y: -100 });
  const visibleRef = useRef(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
      const el = (e.target as HTMLElement | null)?.closest?.('[data-cursor]') as HTMLElement | null;
      const nextLabel = el ? el.getAttribute('data-cursor') : null;
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
      setLabel(null);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    let rafId = 0;
    const render = () => {
      current.current.x += (target.current.x - current.current.x) * 0.16;
      current.current.y += (target.current.y - current.current.y) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.current.x}px, ${target.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Tiny crisp dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[95] h-1.5 w-1.5 rounded-full bg-[#C8A26A] transition-opacity duration-300 ${
          visible && !label ? 'opacity-80' : 'opacity-0'
        }`}
      />
      {/* Morphing editorial ring / label pill */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[94] flex items-center justify-center rounded-full border transition-[width,height,opacity,background-color,border-color] duration-300 ease-out ${
          !visible
            ? 'h-8 w-8 border-transparent opacity-0'
            : label
              ? 'h-16 w-16 border-[#C8A26A]/70 bg-[#07080A]/85 opacity-100 backdrop-blur-sm'
              : 'h-9 w-9 border-[#F3EFE6]/30 bg-transparent opacity-60'
        }`}
      >
        {label && (
          <span className="font-mono-spatial text-[9px] uppercase tracking-[0.22em] text-[#F3EFE6]">
            {label}
          </span>
        )}
      </div>
    </>
  );
}
