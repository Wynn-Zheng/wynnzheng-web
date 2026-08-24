import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  destroyLenis,
  getHeaderOffset,
  scrollToTarget,
  setLenis,
} from './scroll-controller';
import { setupScrollPath } from './scroll-path';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/**
 * 动效调参（改这里即可，无需动别处）
 *
 * REVEAL_IN.duration — 入场动画时长（秒），越大越慢
 * REVEAL_ZONE.start  — 多晚开始「出现」：数值越小 = 越晚触发
 *   例：'top 70%' 表示元素顶部滚到视口 70% 高度（更靠下、更看得见）才开始
 *   更早：'top 85%'  更晚：'top 55%' 或 'top center'
 * REVEAL_ZONE.end    — 多晚开始「消失」：数值越大 = 越晚淡出
 *   例：'bottom 35%' 表示元素底部离开视口上方 35% 线才隐藏
 *
 * data-reveal-zone="persist"（#process）— 只播一次入场、不淡出，避免靠近页脚时反复触发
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

type RevealState = 'hidden' | 'showing' | 'shown' | 'hiding';

const revealStates = new WeakMap<HTMLElement, RevealState>();

let initialized = false;

export function initScrollMotion(): void {
  if (initialized || typeof window === 'undefined') return;
  if (window.matchMedia(REDUCED_MOTION).matches) return;

  initialized = true;

  gsap.registerPlugin(ScrollTrigger);

  gsap.set('[data-reveal="head"], [data-reveal="item"], [data-reveal="panel"]', REVEAL_FROM);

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
  setupHeroIntro();
  setupBidirectionalReveals();
  setupWorkParallax();
  setupNavSpy();
  setupHeaderAutoHide(lenis);
  setupAnchorLinks();

  window.addEventListener('beforeunload', () => {
    gsap.ticker.remove(ticker);
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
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

function setupHeroIntro(): void {
  const items = gsap.utils.toArray<HTMLElement>('[data-reveal="hero-item"]');
  if (!items.length) return;

  gsap.set(items, REVEAL_FROM);

  gsap.to(items, {
    ...REVEAL_IN,
    stagger: 0.12,
    delay: 0.28,
  });
}

function setupBidirectionalReveals(): void {
  const elements = gsap.utils.toArray<HTMLElement>(
    '[data-reveal="head"], [data-reveal="item"], [data-reveal="panel"]',
  );

  const bindings = elements.map((element) => bindRevealTrigger(element));

  ScrollTrigger.refresh();

  bindings.forEach(({ trigger, element, persist }) => {
    if (trigger.isActive) {
      playRevealIn(element, { once: persist });
    }
  });
}

function bindRevealTrigger(element: HTMLElement): {
  trigger: ScrollTrigger;
  element: HTMLElement;
  persist: boolean;
} {
  const persist = isPersistElement(element);

  const trigger = ScrollTrigger.create({
    trigger: element,
    ...REVEAL_ZONE,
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

function setupWorkParallax(): void {
  gsap.utils.toArray<HTMLElement>('[data-reveal="media"]').forEach((media) => {
    const image = media.querySelector('img');
    if (!image) return;

    gsap.fromTo(
      image,
      { yPercent: 6 },
      {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: media.closest('.work') ?? media,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      },
    );
  });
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
      scrollToTarget(target);
    });
  });
}
