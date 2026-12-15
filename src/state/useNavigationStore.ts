import { create } from 'zustand';

interface NavigationState {
  isMenuOpen: boolean;
  activeSectionId: string | null;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  setActiveSectionId: (id: string | null) => void;
}

export const useNavigationStore = create<NavigationState>((set) => ({
  isMenuOpen: false,
  activeSectionId: null,
  setMenuOpen: (open) => set({ isMenuOpen: open }),
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
  setActiveSectionId: (id) => set({ activeSectionId: id }),
}));
