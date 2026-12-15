export interface WebGLFallbackProps {
  context?: string;
}

/**
 * Minimal structural fallback displayed whenever WebGL is unsupported or unavailable.
 */
export function WebGLFallback({ context = 'interactive 3D view' }: WebGLFallbackProps) {
  return (
    <div role="status" aria-live="polite">
      <p>
        Hardware-accelerated WebGL is unavailable on this device. A lightweight 2D fallback will
        render for the {context}.
      </p>
    </div>
  );
}
