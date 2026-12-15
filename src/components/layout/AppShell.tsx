import { Outlet } from 'react-router-dom';

/**
 * Minimal Stage 1 structural application shell.
 * Floating navigation, sound controls, and transition curtains will be added in Stage 2+.
 */
export function AppShell() {
  return (
    <main>
      <Outlet />
    </main>
  );
}
