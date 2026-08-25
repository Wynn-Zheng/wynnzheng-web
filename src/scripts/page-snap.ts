import type Lenis from 'lenis';
import Snap from 'lenis/snap';
import { getHeaderOffset, scrollToTarget } from './scroll-controller';

/** 桌面 PPT 翻页断点（与 ScrollPath 窄屏阈值一致） */
export const PPT_DESKTOP_MQ = '(min-width: 901px)';

type SnapPoint = {
  value: number;
  element: HTMLElement;
  kind: 'start' | 'end';
};

let snap: Snap | null = null;
let points: SnapPoint[] = [];
let removeFns: Array<() => void> = [];
let resizeTimer: ReturnType<typeof setTimeout> | null = null;
let mq: MediaQueryList | null = null;
let lenisRef: Lenis | null = null;
let onMqChange: (() => void) | null = null;
let onResize: (() => void) | null = null;
let onKeyDown: ((event: KeyboardEvent) => void) | null = null;

function offsetTop(element: HTMLElement): number {
  return element.getBoundingClientRect().top + window.scrollY;
}

function rebuildPoints(): void {
  if (!snap || !lenisRef) return;

  removeFns.forEach((remove) => remove());
  removeFns = [];
  points = [];

  const header = getHeaderOffset();
  const viewport = window.innerHeight;
  const available = Math.max(viewport - header, 1);
  const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-ppt-snap]'));

  sections.forEach((element) => {
    const top = offsetTop(element);
    const height = element.offsetHeight;
    const start = Math.max(0, Math.ceil(top - header));

    points.push({ value: start, element, kind: 'start' });
    removeFns.push(snap!.add(start));

    // 内容高于可视窗口时：先区内滚到底部，再进入下一模块
    const end = Math.ceil(top + height - viewport);
    if (height > available * 1.08 && end > start + 48) {
      points.push({ value: end, element, kind: 'end' });
      removeFns.push(snap!.add(end));
    }
  });

  points.sort((a, b) => a.value - b.value);
}

function findSnapIndexForElement(element: HTMLElement): number {
  const startIndex = points.findIndex((point) => point.element === element && point.kind === 'start');
  if (startIndex >= 0) return startIndex;

  const anyIndex = points.findIndex((point) => point.element === element);
  return anyIndex;
}

function findSnapIndexNearScroll(scrollY: number): number {
  if (!points.length) return -1;

  let best = 0;
  let bestDist = Number.POSITIVE_INFINITY;
  points.forEach((point, index) => {
    const dist = Math.abs(point.value - scrollY);
    if (dist < bestDist) {
      bestDist = dist;
      best = index;
    }
  });
  return best;
}

/** 导航 / CTA：PPT 区内 goTo，区外（FAQ / 页脚）普通滚 */
export function navigateToHashTarget(target: HTMLElement): void {
  if (!snap || !mq?.matches) {
    scrollToTarget(target);
    return;
  }

  const pptHost = target.closest<HTMLElement>('[data-ppt-snap]') ?? (
    target.hasAttribute('data-ppt-snap') ? target : null
  );

  if (pptHost) {
    const index = findSnapIndexForElement(pptHost);
    if (index >= 0) {
      snap.goTo(index);
      return;
    }
  }

  // 页脚联系：退出 PPT 锁，正常滚到底
  snap.stop();
  scrollToTarget(target);
  window.setTimeout(() => snap?.start(), 700);
}

export function setupPageSnap(lenis: Lenis): () => void {
  destroyPageSnap();

  lenisRef = lenis;
  mq = window.matchMedia(PPT_DESKTOP_MQ);

  const enable = () => {
    if (!mq?.matches || !document.querySelector('[data-ppt-snap]')) {
      destroySnapOnly();
      return;
    }

    destroySnapOnly();

    snap = new Snap(lenis, {
      type: 'lock',
      distanceThreshold: '100%',
      debounce: 0,
      duration: 0.95,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
    });

    rebuildPoints();

    onKeyDown = (event: KeyboardEvent) => {
      if (!snap || !mq?.matches) return;
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if ((event.target as HTMLElement | null)?.isContentEditable) return;

      if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        event.preventDefault();
        snap.next();
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault();
        snap.previous();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    // 带 hash 进入首页时落到对应屏
    const hash = window.location.hash;
    if (hash.length > 1) {
      const el = document.querySelector<HTMLElement>(hash);
      if (el) {
        requestAnimationFrame(() => navigateToHashTarget(el));
      }
    }
  };

  onMqChange = () => enable();
  mq.addEventListener('change', onMqChange);

  onResize = () => {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!snap || !mq?.matches) return;
      rebuildPoints();
      snap.resize();
    }, 150);
  };
  window.addEventListener('resize', onResize);

  enable();

  return destroyPageSnap;
}

function destroySnapOnly(): void {
  if (onKeyDown) {
    window.removeEventListener('keydown', onKeyDown);
    onKeyDown = null;
  }
  removeFns.forEach((remove) => remove());
  removeFns = [];
  points = [];
  snap?.destroy();
  snap = null;
}

export function destroyPageSnap(): void {
  if (resizeTimer) {
    clearTimeout(resizeTimer);
    resizeTimer = null;
  }
  if (mq && onMqChange) {
    mq.removeEventListener('change', onMqChange);
  }
  if (onResize) {
    window.removeEventListener('resize', onResize);
  }
  destroySnapOnly();
  mq = null;
  onMqChange = null;
  onResize = null;
  lenisRef = null;
}

export function getPageSnapIndexNear(scrollY: number): number {
  return findSnapIndexNearScroll(scrollY);
}
