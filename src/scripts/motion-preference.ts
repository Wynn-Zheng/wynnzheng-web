/** Site-owned motion preference — ignores OS `prefers-reduced-motion`. */
export const REDUCE_MOTION_STORAGE_KEY = 'wz-reduce-motion';

export function shouldEnableMotion(): boolean {
  if (typeof window === 'undefined') return true;

  try {
    return localStorage.getItem(REDUCE_MOTION_STORAGE_KEY) !== '1';
  } catch {
    return true;
  }
}

export function markMotionReady(): void {
  document.documentElement.dataset.motionReady = '1';
}
