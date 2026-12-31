/**
 * SONORA ZINE · Shared Performance & Craft Kit
 * - HiDPI Canvas with recursive matchMedia DPI listener + ResizeObserver sync redraw
 * - Visibility & Intersection-aware rAF loop with clamped delta-time (zero idle CPU)
 * - Privacy-mode-safe localStorage wrapper
 * - Pointer-capture drag helper
 */

export const safeStorage = {
  get(key: string, fallback: string | null = null): string | null {
    if (typeof window === 'undefined') return fallback;
    try {
      const val = window.localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch {
      return fallback;
    }
  },
  set(key: string, value: string): boolean {
    if (typeof window === 'undefined') return false;
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  },
  remove(key: string): void {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.removeItem(key);
    } catch {
      // ignore in private/sandboxed webviews
    }
  },
};

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * High-DPI Canvas manager:
 * - Scales backing store by Math.min(devicePixelRatio || 1, 2)
 * - Uses ResizeObserver to resize and IMMEDIATELY redraw synchronously (zero flash)
 * - Recursively listens to matchMedia(resolution) for cross-monitor / zoom DPI changes
 */
export function setupHiDPICanvas(
  canvas: HTMLCanvasElement,
  render: (ctx: CanvasRenderingContext2D, width: number, height: number, dpr: number) => void,
): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  let dpiMedia: MediaQueryList | null = null;

  const syncAndDraw = () => {
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    render(ctx, width, height, dpr);
  };

  const watchDpi = () => {
    if (dpiMedia) {
      dpiMedia.removeEventListener('change', onDpiChange);
    }
    const dpr = window.devicePixelRatio || 1;
    dpiMedia = window.matchMedia(`(resolution: ${dpr}dppx)`);
    dpiMedia.addEventListener('change', onDpiChange, { once: true });
  };

  const onDpiChange = () => {
    syncAndDraw();
    watchDpi();
  };

  const ro = new ResizeObserver(() => {
    syncAndDraw();
  });
  ro.observe(canvas);

  syncAndDraw();
  watchDpi();

  return () => {
    ro.disconnect();
    if (dpiMedia) {
      dpiMedia.removeEventListener('change', onDpiChange);
    }
  };
}

/**
 * Zero-idle-CPU requestAnimationFrame loop:
 * - Pauses automatically when scrolled out of viewport (IntersectionObserver)
 * - Pauses automatically when tab is hidden (visibilitychange)
 * - Clamps dt <= 0.05s to prevent physics/phase explosion after tab resume
 * - Respects prefers-reduced-motion
 */
export function createVisibilityAwareRaf(
  targetEl: Element | null,
  onFrame: (dtSec: number, nowMs: number) => void,
  active = true,
): () => void {
  if (typeof window === 'undefined' || !active || prefersReducedMotion()) {
    return () => {};
  }

  let rafId = 0;
  let lastTime = 0;
  let inView = true;
  let docVisible = !document.hidden;

  const stop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const tick = (now: number) => {
    if (!inView || !docVisible) {
      rafId = 0;
      return;
    }
    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0;
    lastTime = now;
    onFrame(dt, now);
    rafId = requestAnimationFrame(tick);
  };

  const startIfReady = () => {
    if (inView && docVisible && !rafId) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  };

  const onVisChange = () => {
    docVisible = !document.hidden;
    if (docVisible) startIfReady();
    else stop();
  };
  document.addEventListener('visibilitychange', onVisChange);

  let io: IntersectionObserver | null = null;
  if (targetEl && 'IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
        if (inView) startIfReady();
        else stop();
      },
      { threshold: 0.05 },
    );
    io.observe(targetEl);
  }

  startIfReady();

  return () => {
    stop();
    document.removeEventListener('visibilitychange', onVisChange);
    io?.disconnect();
  };
}

export async function copyTextSafely(text: string): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.clipboard) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
