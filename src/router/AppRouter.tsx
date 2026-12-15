import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ROUTE_PATHS } from '@/config/routes.config';
import { AppShell } from '@/components/layout/AppShell';

const HomePage = lazy(() => import('@/pages/HomePage'));
const DesignSystemPage = lazy(() => import('@/pages/DesignSystemPage'));
const ExplorePage = lazy(() => import('@/pages/ExplorePage'));
const CommunitiesPage = lazy(() => import('@/pages/CommunitiesPage'));
const CommunityDetailPage = lazy(() => import('@/pages/CommunityDetailPage'));
const LandmarksPage = lazy(() => import('@/pages/LandmarksPage'));
const GalleryPage = lazy(() => import('@/pages/GalleryPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={null}>
        <Routes>
          <Route element={<AppShell />}>
            <Route path={ROUTE_PATHS.home} element={<HomePage />} />
            <Route path={ROUTE_PATHS.designSystem} element={<DesignSystemPage />} />
            <Route path={ROUTE_PATHS.explore} element={<ExplorePage />} />
            <Route path={ROUTE_PATHS.communities} element={<CommunitiesPage />} />
            <Route path={ROUTE_PATHS.communityDetail} element={<CommunityDetailPage />} />
            <Route path={ROUTE_PATHS.landmarks} element={<LandmarksPage />} />
            <Route path={ROUTE_PATHS.gallery} element={<GalleryPage />} />
            <Route path={ROUTE_PATHS.about} element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
