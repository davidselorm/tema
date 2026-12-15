export interface SectionIndicatorItem {
  id: string;
  number: string;
  label: string;
}

export interface SectionIndicatorProps {
  items: readonly SectionIndicatorItem[];
  activeId: string;
  onSelect: (id: string) => void;
  /** 'floating' renders desktop right-edge rail + mobile bottom strip; 'inline' renders showcase specimen. */
  placement?: 'floating' | 'inline';
}

export function SectionIndicator({
  items,
  activeId,
  onSelect,
  placement = 'floating',
}: SectionIndicatorProps) {
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId),
  );
  const activeItem = items[activeIndex] ?? items[0];

  if (placement === 'inline') {
    return (
      <nav aria-label="Section indicator specimen" className="flex flex-col gap-2">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className="group flex cursor-pointer items-center gap-4 py-1 text-left"
            >
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  isActive
                    ? 'w-10 bg-[#19D8F2] shadow-[0_0_10px_rgba(25,216,242,0.55)]'
                    : 'w-4 bg-[#7892A8]/40 group-hover:w-7 group-hover:bg-[#EAF4FA]/75'
                }`}
              />
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.24em] transition-colors ${
                  isActive ? 'text-[#19D8F2]' : 'text-[#7892A8] group-hover:text-[#EAF4FA]'
                }`}
              >
                {item.number} · {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    );
  }

  return (
    <>
      {/* Desktop Floating Right-Edge Rail — sits cleanly in outer margin; labels reveal strictly on hover */}
      <aside
        aria-label="Document section progress"
        className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              aria-current={isActive ? 'location' : undefined}
              title={`${item.number} · ${item.label}`}
              className="group relative flex cursor-pointer items-center justify-end py-1"
            >
              <span className="pointer-events-none absolute right-8 whitespace-nowrap border border-[#7892A8]/25 bg-[#050B14]/92 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#EAF4FA] opacity-0 backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
                <span className="text-[#19D8F2]">{item.number}</span> · {item.label}
              </span>
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  isActive
                    ? 'w-5 bg-[#19D8F2] shadow-[0_0_10px_rgba(25,216,242,0.7)]'
                    : 'w-2 bg-[#7892A8]/45 group-hover:w-4 group-hover:bg-[#EAF4FA]'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Mobile & Tablet Compact Section Progress Bar */}
      {activeItem && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#7892A8]/18 bg-[#050B14]/88 px-5 py-2.5 backdrop-blur-md xl:hidden">
          <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#EAF4FA]">
              <span className="text-[#19D8F2]">{activeItem.number}</span> · {activeItem.label}
            </span>
            <div className="flex items-center gap-1.5">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(item.id)}
                  aria-label={`Jump to ${item.label}`}
                  className={`h-[3px] transition-all duration-300 ${
                    item.id === activeId ? 'w-6 bg-[#19D8F2]' : 'w-2 bg-[#7892A8]/35'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
