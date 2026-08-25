import Lenis from 'lenis';

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null): void {
  lenis = instance;
}

export function getScrollY(): number {
  return lenis?.scroll ?? window.scrollY;
}

export function getHeaderOffset(): number {
  const header = document.querySelector<HTMLElement>('.site-header');
  if (header) {
    const height = header.getBoundingClientRect().height;
    if (Number.isFinite(height) && height > 0) return height;
  }

  // --header-height 可能是 rem，不能 parseFloat；用探测节点换算为 px
  const probe = document.createElement('div');
  probe.style.cssText = 'position:absolute;visibility:hidden;height:var(--header-height)';
  document.body.appendChild(probe);
  const resolved = probe.getBoundingClientRect().height;
  probe.remove();
  return Number.isFinite(resolved) && resolved > 0 ? resolved : 64;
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
