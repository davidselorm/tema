import { create } from 'zustand';
import type { DeviceCapabilities } from '@/types';

const DEFAULT_CAPABILITIES: DeviceCapabilities = {
  hasWebGL: false,
  hasWebGL2: false,
  prefersReducedMotion: false,
  viewportTier: 'desktop',
  qualityTier: 'fallback-2d',
  maxDevicePixelRatio: 1,
};

interface DeviceState {
  capabilities: DeviceCapabilities;
  hydrated: boolean;
  setCapabilities: (capabilities: DeviceCapabilities) => void;
}

export const useDeviceStore = create<DeviceState>((set) => ({
  capabilities: DEFAULT_CAPABILITIES,
  hydrated: false,
  setCapabilities: (capabilities) => set({ capabilities, hydrated: true }),
}));
