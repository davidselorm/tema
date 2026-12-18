import { Outlet } from 'react-router-dom';

/**
 * Minimal structural route outlet. Page-level layout and landmarks are owned by MeridianShell.
 */
export function AppShell() {
  return <Outlet />;
}
