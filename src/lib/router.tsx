import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { COMMUNITIES_26 } from '../data/communities26';

export type AppRoute =
  | { view: 'home'; section?: string }
  | { view: 'communities' }
  | { view: 'community-detail'; communityId: string }
  | { view: 'explore'; focusId?: string }
  | { view: 'landmarks' }
  | { view: 'gallery'; communityFilter?: number }
  | { view: 'about' };

export function parseRoute(pathname: string, search: string, hash: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);

  if (clean === '/' || clean === '/home') {
    const section = hash ? hash.replace(/^#/, '') : undefined;
    return { view: 'home', section };
  }

  if (clean === '/communities') {
    return { view: 'communities' };
  }

  const commMatch = clean.match(/^\/communities\/(community-)?(\d{1,2})$/i);
  if (commMatch) {
    const num = Number(commMatch[2]);
    if (num >= 1 && num <= 26) {
      return { view: 'community-detail', communityId: `community-${num}` };
    }
    return { view: 'communities' };
  }

  if (clean === '/explore' || clean === '/map') {
    return { view: 'explore', focusId: params.get('focus') ?? undefined };
  }

  if (clean === '/landmarks' || clean === '/heritage') {
    return { view: 'landmarks' };
  }

  if (clean === '/gallery' || clean === '/archive') {
    const cParam = params.get('community');
    const parsed = cParam ? Number(cParam) : undefined;
    return {
      view: 'gallery',
      communityFilter: parsed && parsed >= 1 && parsed <= 26 ? parsed : undefined,
    };
  }

  if (clean === '/about') {
    return { view: 'about' };
  }

  return { view: 'home' };
}

export function getRouteLabel(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return 'GHANA BIG. TEMA BIGGER.';
    case 'communities':
      return 'THE 26 PLANNED COMMUNITIES';
    case 'community-detail': {
      const c = COMMUNITIES_26.find((item) => item.id === route.communityId);
      return c ? `${c.shortName} · ${c.name.toUpperCase()}` : 'TEMA COMMUNITY';
    }
    case 'explore':
      return 'INTERACTIVE 3D CITY EXPLORER';
    case 'landmarks':
      return 'LANDMARKS & WIDER TEMA';
    case 'gallery':
      return 'PHOTOGRAPHIC ARCHIVE · 77 PLATES';
    case 'about':
      return 'ABOUT & PROVENANCE';
  }
}

export function getDocumentTitle(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return 'GHANA BIG. TEMA BIGGER. — An Immersive Journey Through Tema, Ghana';
    case 'communities':
      return 'All 26 Planned Communities — GHANA BIG. TEMA BIGGER.';
    case 'community-detail': {
      const c = COMMUNITIES_26.find((item) => item.id === route.communityId);
      return c
        ? `${c.name} (${c.municipality}) — GHANA BIG. TEMA BIGGER.`
        : 'Community Atlas — GHANA BIG. TEMA BIGGER.';
    }
    case 'explore':
      return 'Interactive 3D Map of Tema — GHANA BIG. TEMA BIGGER.';
    case 'landmarks':
      return 'Landmarks, Harbour & Wider Tema — GHANA BIG. TEMA BIGGER.';
    case 'gallery':
      return 'Photographic Archive (77 Verified Plates) — GHANA BIG. TEMA BIGGER.';
    case 'about':
      return 'About, Sources & Commissioning — GHANA BIG. TEMA BIGGER.';
  }
}

interface RouterContextValue {
  route: AppRoute;
  pathname: string;
  isTransitioning: boolean;
  transitionLabel: string;
  navigate: (to: string, opts?: { instant?: boolean }) => void;
  navigateToHomeSection: (sectionId: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRoute(window.location.pathname, window.location.search, window.location.hash),
  );
  const [pathname, setPathname] = useState<string>(() => window.location.pathname || '/');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionLabel, setTransitionLabel] = useState('');
  const timerRef = useRef<number | null>(null);
  const endTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.title = getDocumentTitle(route);
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      const next = parseRoute(window.location.pathname, window.location.search, window.location.hash);
      setRoute(next);
      setPathname(window.location.pathname || '/');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (endTimerRef.current) window.clearTimeout(endTimerRef.current);
    };
  }, []);

  const navigate = useCallback((to: string, opts?: { instant?: boolean }) => {
    const url = new URL(to, window.location.origin);
    const nextRoute = parseRoute(url.pathname, url.search, url.hash);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (
      url.pathname === window.location.pathname &&
      url.search === window.location.search &&
      url.hash === window.location.hash
    ) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (endTimerRef.current) window.clearTimeout(endTimerRef.current);

    const commit = () => {
      window.history.pushState({}, '', url.pathname + url.search + url.hash);
      setRoute(nextRoute);
      setPathname(url.pathname);
      if (!url.hash) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    if (opts?.instant || reduced) {
      commit();
      return;
    }

    setTransitionLabel(getRouteLabel(nextRoute));
    setIsTransitioning(true);
    timerRef.current = window.setTimeout(() => {
      commit();
    }, 340);
    endTimerRef.current = window.setTimeout(() => {
      setIsTransitioning(false);
    }, 740);
  }, []);

  const navigateToHomeSection = useCallback(
    (sectionId: string) => {
      if (route.view === 'home') {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }
      navigate(`/#${sectionId}`);
    },
    [route.view, navigate],
  );

  const value = useMemo<RouterContextValue>(
    () => ({
      route,
      pathname,
      isTransitioning,
      transitionLabel,
      navigate,
      navigateToHomeSection,
    }),
    [route, pathname, isTransitioning, transitionLabel, navigate, navigateToHomeSection],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within RouterProvider');
  }
  return ctx;
}
