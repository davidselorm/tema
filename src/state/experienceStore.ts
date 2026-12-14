// High-frequency transient state synchronizing Lenis + GSAP ScrollTrigger with the WebGL MapLibre 3D camera.

export interface MapCameraPose {
  lng: number;
  lat: number;
  zoom: number;
  pitch: number;
  bearing: number;
}

export interface CameraFocusOverride {
  active: boolean;
  pose: MapCameraPose;
  label: string;
}

export type MapVisualStyle = 'satellite' | 'architectural';

export interface ExperienceTelemetry {
  scrollProgress: number; // 0..1 across Hero -> Chapter 10 -> Finale
  scrollVelocity: number;
  cameraLat: number;
  cameraLng: number;
  zoom: number;
  pitch: number;
  bearing: number;
  altitudeMeters: number;
  activeChapterIndex: number; // 0 = Hero, 1..10 = 10 Chapters, 11 = Finale/Explore
  isMobile: boolean;
  reducedMotion: boolean;
  override: CameraFocusOverride | null;
}

export const experienceState: ExperienceTelemetry = {
  scrollProgress: 0,
  scrollVelocity: 0,
  cameraLat: 5.635,
  cameraLng: -0.004,
  zoom: 11.4,
  pitch: 32,
  bearing: -14,
  altitudeMeters: 5200,
  activeChapterIndex: 0,
  isMobile: false,
  reducedMotion: false,
  override: null,
};

type ChapterListener = (chapterIndex: number) => void;
const chapterListeners = new Set<ChapterListener>();

export function setActiveChapterIndex(index: number): void {
  if (experienceState.activeChapterIndex === index) return;
  experienceState.activeChapterIndex = index;
  chapterListeners.forEach((fn) => fn(index));
}

export function subscribeActiveChapter(fn: ChapterListener): () => void {
  chapterListeners.add(fn);
  return () => {
    chapterListeners.delete(fn);
  };
}
