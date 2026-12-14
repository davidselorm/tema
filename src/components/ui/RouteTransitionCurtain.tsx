interface RouteTransitionCurtainProps {
  active: boolean;
  label: string;
}

export function RouteTransitionCurtain({ active, label }: RouteTransitionCurtainProps) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="animate-route-curtain pointer-events-none fixed inset-0 z-[92] flex flex-col items-center justify-center border-y border-[#C7A66A]/45 bg-[#080B10]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(23,96,128,0.22),transparent_70%)]" />
      <p className="relative z-10 font-mono-spatial text-[10px] uppercase tracking-[0.42em] text-[#C7A66A]">
        05°38′N · 00°00′E
      </p>
      <p className="font-display relative z-10 mt-3 text-xl font-semibold uppercase tracking-[0.14em] text-[#F4F1E9] sm:text-3xl">
        {label}
      </p>
    </div>
  );
}
