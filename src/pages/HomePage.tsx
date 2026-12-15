import { useCallback, useEffect, useState } from 'react';
import { TheDescent } from '@/components/descent/TheDescent';
import { JourneyContinues } from '@/components/descent/JourneyContinues';
import { CinematicOpening } from '@/components/opening/CinematicOpening';
import type { NavItem } from '@/components/ui';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const HOME_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Opening', to: '/', sectionId: 'opening' },
  { label: 'The Descent', to: '/', sectionId: 'the-descent' },
  { label: 'Explore', to: '/explore' },
  { label: 'Communities', to: '/communities' },
  { label: 'Gallery', to: '/gallery' },
];

export default function HomePage() {
  const reducedMotion = useReducedMotion();
  const [activeNavId, setActiveNavId] = useState<'opening' | 'the-descent'>('opening');

  useEffect(() => {
    document.title = 'GHANA BIG. TEMA BIGGER. — Tema, Ghana';
  }, []);

  const handleChapterActiveChange = useCallback((inDescent: boolean) => {
    setActiveNavId(inDescent ? 'the-descent' : 'opening');
  }, []);

  const handleSelectNavSection = useCallback(
    (sectionId: string) => {
      if (sectionId === 'opening') {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        return;
      }
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion],
  );

  const handleReturnToOpening = useCallback(() => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [reducedMotion]);

  return (
    <div className="relative w-full bg-[#050B14] text-[#EAF4FA]">
      <CinematicOpening
        navItems={HOME_NAV_ITEMS}
        activeNavId={activeNavId}
        onSelectNavSection={handleSelectNavSection}
        hasContinuation
      />
      <TheDescent
        onReturnToOpening={handleReturnToOpening}
        onChapterActiveChange={handleChapterActiveChange}
      />
      <JourneyContinues />
    </div>
  );
}
