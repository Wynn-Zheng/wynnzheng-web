import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  destroyLenis,
  getHeaderOffset,
  setLenis,
} from './scroll-controller';
import { markMotionReady, shouldEnableMotion } from './motion-preference';
import { destroyPageSnap, navigateToHashTarget, setupPageSnap } from './page-snap';
import { setupScrollPath } from './scroll-path';
import { destroyDeckMotion, setupDeckMotion } from './deck-motion';
import { destroyWorksRailMobile, setupWorksRailMobile } from './works-rail-mobile';

/**
 * 动效调参（改这里即可，无需动别处）
 *
 * REVEAL_IN.duration — 入场动画时长（秒），越大越慢
 * REVEAL_ZONE.start  — 多晚开始「出现」：数值越小 = 越晚触发
 *   例：'top 70%' 表示元素顶部滚到视口 70% 高度（更靠下、更看得见）才开始
 *   更早：'top 85%'  更晚：'top 55%' 或 'top center'
 * REVEAL_ZONE.end    — 多晚开始「消失」：数值越大 = 越晚淡出
 *   例：'bottom 35%' 表示元素底部离开视口上方 35% 线才隐藏
 * DETAIL_REVEAL_ZONE — 仅 `.case-detail` 详情页：更早入场 + 只播一次（不影响首页 PPT）
 *
 * PPT_REVEAL_HOLD    — 切屏后多久开始播模块内入场（等吸附落地）
 * PPT_REVEAL_STAGGER — 模块内元素依次出现的间隔（秒）
 *
 * HEADER_AUTO_HIDE — 开关：true 桌面下滚收顶栏；false 常驻（当前）
 * data-reveal-zone="persist" — 可选：元素只入场不淡出（模板未用时可忽略）
 *
 * 首页桌面 PPT 翻页 — page-snap.ts（lenis/snap lock）；详情页 / 手机不启用
 * 作品卡切屏动画 — deck-motion.ts（Hero / Works 两套独立）
 */
const REVEAL_FROM = { opacity: 0, y: 32 };
const REVEAL_IN = {
  opacity: 1,
  y: 0,
  duration: 1.05,
  ease: 'power2.out',
} as const;
const REVEAL_OUT = {
  opacity: 0,
  y: 24,
  duration: 0.55,
  ease: 'power2.in',
} as const;

const REVEAL_ZONE = {
  start: 'top 68%',
  end: 'bottom 32%',
} as const;

/** 详情页：更早入场（刚进视口就播），且只播一次不淡出，避免「滑到中间才出现 / 下面空一截」 */
const DETAIL_REVEAL_ZONE = {
  start: 'top 92%',
  end: 'bottom top',
} as const;

/** 切屏落地后再开始逐个入场，避免「整屏一下子全出来」 */
const PPT_REVEAL_HOLD = 0.28;
/** 同一 PPT 模块内元素依次出现的间隔 */
const PPT_REVEAL_STAGGER = 0.16;

/** 下滚收起顶栏；改为 false 则顶栏常驻（当前） */
const HEADER_AUTO_HIDE = false;

type RevealState = 'hidden' | 'showing' | 'shown' | 'hiding';

const revealStates = new WeakMap<HTMLElement, RevealState>();

let initialized = false;

export function initScrollMotion(): void {
  if (initialized || typeof window === 'undefined') return;
  if (!shouldEnableMotion()) return;

  initialized = true;
  markMotionReady();

  gsap.registerPlugin(ScrollTrigger);

  gsap.set(
    '[data-reveal="head"], [data-reveal="item"], [data-reveal="panel"], [data-reveal="hero-item"]',
    REVEAL_FROM,
  );

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.35,
  });

  setLenis(lenis);

  lenis.on('scroll', ScrollTrigger.update);

  const ticker = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(ticker);
  gsap.ticker.lagSmoothing(0);

  setupScrollPath();
  setupBidirectionalReveals();
  setupNavSpy();
  if (HEADER_AUTO_HIDE) {
    setupHeaderAutoHide(lenis);
  }
  setupPageSnap(lenis);
  setupDeckMotion();
  setupWorksRailMobile();
  setupAnchorLinks();

  window.addEventListener('beforeunload', () => {
    gsap.ticker.remove(ticker);
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    destroyWorksRailMobile();
    destroyDeckMotion();
    destroyPageSnap();
    destroyLenis();
  });
}

function isPersistElement(element: HTMLElement): boolean {
  return Boolean(element.closest('[data-reveal-zone="persist"]'));
}

function getRevealState(element: HTMLElement): RevealState {
  return revealStates.get(element) ?? 'hidden';
}

function setRevealState(element: HTMLElement, state: RevealState): void {
  revealStates.set(element, state);
}

function playRevealIn(element: HTMLElement, options?: { once?: boolean }): void {
  const state = getRevealState(element);
  if (state === 'shown' || state === 'showing') return;
  if (options?.once && state !== 'hidden') return;

  gsap.killTweensOf(element);
  setRevealState(element, 'showing');

  gsap.fromTo(element, REVEAL_FROM, {
    ...REVEAL_IN,
    overwrite: 'auto',
    onComplete: () => setRevealState(element, 'shown'),
    onInterrupt: () => setRevealState(element, 'hidden'),
  });
}

function playRevealOut(element: HTMLElement, y = 24): void {
  const state = getRevealState(element);
  if (state === 'hidden' || state === 'hiding') return;

  gsap.killTweensOf(element);
  setRevealState(element, 'hiding');

  gsap.to(element, {
    ...REVEAL_OUT,
    y,
    overwrite: 'auto',
    onComplete: () => setRevealState(element, 'hidden'),
    onInterrupt: () => setRevealState(element, 'shown'),
  });
}

function setupBidirectionalReveals(): void {
  const pptOwned = new Set<HTMLElement>();
  const pptRevealSelector =
    '[data-reveal="head"], [data-reveal="item"], [data-reveal="panel"], [data-reveal="hero-item"]';

  gsap.utils.toArray<HTMLElement>('[data-ppt-snap]').forEach((section) => {
    const items = gsap.utils.toArray<HTMLElement>(section.querySelectorAll(pptRevealSelector));
    if (!items.length) return;

    items.forEach((item) => pptOwned.add(item));
    bindPptSectionReveal(section, items);
  });

  const loose = gsap.utils
    .toArray<HTMLElement>('[data-reveal="head"], [data-reveal="item"], [data-reveal="panel"]')
    .filter((element) => !pptOwned.has(element));

  const bindings = loose.map((element) => bindRevealTrigger(element));

  ScrollTrigger.refresh();

  bindings.forEach(({ trigger, element, persist }) => {
    if (trigger.isActive) {
      playRevealIn(element, { once: persist });
      return;
    }

    // 页顶矮元素：首屏时整段区间已在 scroll=0 之前，isActive 永远为 false → 会卡在 opacity:0
    // 只对这些「已越过区间但仍在视口」的元素强制入场，并改成只播一次，不影响中部进出节奏
    if (trigger.progress >= 1 && isElementInView(element)) {
      trigger.kill();
      playRevealIn(element, { once: true });
      return;
    }

    // 详情页：首屏附近已进视口的块立即入场（不依赖 PPT 区间）
    if (persist && isElementNearView(element)) {
      playRevealIn(element, { once: true });
    }
  });
}

function isElementInView(element: HTMLElement): boolean {
  const rect = element.getBoundingClientRect();
  const viewH = window.innerHeight || document.documentElement.clientHeight;
  return rect.bottom > 0 && rect.top < viewH;
}

/** 详情页首屏：略低于视口下沿也算「该出现了」，避免手机要再滑一点才触发 */
function isElementNearView(element: HTMLElement): boolean {
  const rect = element.getBoundingClientRect();
  const viewH = window.innerHeight || document.documentElement.clientHeight;
  return rect.bottom > 0 && rect.top < viewH * 1.05;
}

function bindPptSectionReveal(section: HTMLElement, items: HTMLElement[]): void {
  gsap.set(items, REVEAL_FROM);
  items.forEach((item) => setRevealState(item, 'hidden'));

  const trigger = ScrollTrigger.create({
    trigger: section,
    start: 'top 72%',
    end: 'bottom 28%',
    onToggle: ({ isActive }) => {
      if (isActive) {
        playPptSectionIn(items);
        return;
      }
      playPptSectionOut(items);
    },
  });

  if (trigger.isActive) {
    playPptSectionIn(items);
  }
}

function playPptSectionIn(items: HTMLElement[]): void {
  items.forEach((element, index) => {
    gsap.killTweensOf(element);
    setRevealState(element, 'showing');
    gsap.fromTo(element, REVEAL_FROM, {
      ...REVEAL_IN,
      delay: PPT_REVEAL_HOLD + index * PPT_REVEAL_STAGGER,
      overwrite: 'auto',
      onComplete: () => setRevealState(element, 'shown'),
      onInterrupt: () => setRevealState(element, 'hidden'),
    });
  });
}

function playPptSectionOut(items: HTMLElement[]): void {
  // 倒序淡出，离开时也有节奏
  const ordered = [...items].reverse();
  ordered.forEach((element, index) => {
    const state = getRevealState(element);
    if (state === 'hidden' || state === 'hiding') return;

    gsap.killTweensOf(element);
    setRevealState(element, 'hiding');
    gsap.to(element, {
      ...REVEAL_OUT,
      delay: index * 0.05,
      overwrite: 'auto',
      onComplete: () => setRevealState(element, 'hidden'),
      onInterrupt: () => setRevealState(element, 'shown'),
    });
  });
}

function bindRevealTrigger(element: HTMLElement): {
  trigger: ScrollTrigger;
  element: HTMLElement;
  persist: boolean;
} {
  const inCaseDetail = Boolean(element.closest('.case-detail'));
  // 详情页默认 persist：读长文时不来回淡出；首页仍双向进出
  const persist = isPersistElement(element) || inCaseDetail;
  const zone = inCaseDetail ? DETAIL_REVEAL_ZONE : REVEAL_ZONE;

  const trigger = ScrollTrigger.create({
    trigger: element,
    ...zone,
    onToggle: ({ isActive }) => {
      if (isActive) {
        playRevealIn(element, { once: persist });
        return;
      }

      if (!persist) {
        playRevealOut(element);
      }
    },
  });

  return { trigger, element, persist };
}

function setupNavSpy(): void {
  const links = gsap.utils.toArray<HTMLAnchorElement>('a[data-nav-link]');
  if (!links.length) return;

  const targets: Array<{ hash: string; element: HTMLElement }> = [];

  links.forEach((link) => {
    const hash = link.getAttribute('href');
    if (!hash?.startsWith('#')) return;

    const element = document.querySelector<HTMLElement>(hash);
    if (!element) return;

    targets.push({ hash, element });
  });

  targets.forEach(({ hash, element }) => {
    const link = links.find((item) => item.getAttribute('href') === hash);
    if (!link) return;

    ScrollTrigger.create({
      trigger: element,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => setActiveNav(link),
      onEnterBack: () => setActiveNav(link),
    });
  });
}

function setActiveNav(active: HTMLAnchorElement): void {
  document.querySelectorAll('[data-nav-link]').forEach((link) => {
    link.classList.toggle('is-active', link === active);
  });
}

function setupHeaderAutoHide(lenis: Lenis): void {
  const header = document.querySelector<HTMLElement>('.site-header');
  if (!header || window.matchMedia('(max-width: 640px)').matches) return;

  let hidden = false;

  lenis.on('scroll', ({ direction }: { direction: number }) => {
    const shouldHide = direction === 1 && lenis.scroll > getHeaderOffset() * 2;

    if (shouldHide === hidden) return;
    hidden = shouldHide;

    gsap.to(header, {
      y: shouldHide ? '-110%' : 0,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  });
}

function setupAnchorLinks(): void {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;

      event.preventDefault();
      navigateToHashTarget(target);
    });
  });
}
