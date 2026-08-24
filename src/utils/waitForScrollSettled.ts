export interface WaitForScrollSettledOptions {
  /** 滚动停稳且满足业务条件时返回 true */
  isReady: () => boolean;
  maxWait?: number;
  stableFrames?: number;
  /** 无滚动时，至少等待多久再判定已到位 */
  minIdleMs?: number;
  /** 自定义滚动位置读取（Lenis 等平滑滚动） */
  getScrollY?: () => number;
}

/**
 * 等待页面滚动停稳，且 isReady() 为 true。
 * 用于锚点平滑滚动后再触发视觉反馈。
 */
export function waitForScrollSettled(options: WaitForScrollSettledOptions): Promise<void> {
  const {
    isReady,
    maxWait = 6000,
    stableFrames = 10,
    minIdleMs = 30,
    getScrollY = () => window.scrollY,
  } = options;

  return new Promise((resolve) => {
    const start = performance.now();
    let lastY = getScrollY();
    let stable = 0;
    let hadMovement = false;

    const tick = () => {
      const y = getScrollY();
      const elapsed = performance.now() - start;

      if (Math.abs(y - lastY) > 1) {
        hadMovement = true;
        stable = 0;
        lastY = y;
      } else {
        stable += 1;
      }

      if (!hadMovement && elapsed > minIdleMs && isReady()) {
        resolve();
        return;
      }

      if (stable >= stableFrames && isReady()) {
        resolve();
        return;
      }

      if (elapsed > maxWait) {
        resolve();
        return;
      }

      requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  });
}
