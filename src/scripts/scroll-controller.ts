import Lenis from 'lenis';

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null): void {
  lenis = instance;
}

export function getScrollY(): number {
  return lenis?.scroll ?? window.scrollY;
}

export function getHeaderOffset(): number {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue('--header-height')
    .trim();
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 64;
}

export function scrollToTarget(target: HTMLElement, options?: { immediate?: boolean }): void {
  const offset = -getHeaderOffset();

  if (lenis) {
    lenis.scrollTo(target, {
      offset,
      immediate: options?.immediate,
    });
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({
    top,
    behavior: options?.immediate ? 'auto' : 'smooth',
  });
}

export function destroyLenis(): void {
  lenis?.destroy();
  lenis = null;
}
