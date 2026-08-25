import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * 手机端作品轨道（仅 ≤900px）：
 * - 原生横向 scroll-snap + 居中激活
 * - 区块入场 / 离场（作品卡本身无 data-reveal，桌面由 deck-motion 负责）
 * 不 preventDefault；不影响 PC deck-motion / 其它 reveal。
 */

const MQ = '(max-width: 900px)';
const ROOT_SEL = '[data-works-cards]';
const CARD_SEL = '[data-works-card]';
const SECTION_SEL = '#works';
const HINT_SEL = '.works-rail-hint';

/** 对齐全站 reveal，触屏再放慢一点方便看清 */
const IN = { duration: 1.15, ease: 'power2.out' } as const;
const OUT = { duration: 0.7, ease: 'power2.in' } as const;
const HOLD = 0.22;
const STAGGER_IN = 0.18;
const STAGGER_OUT = 0.1;
/** 更早开始播，避免刚进视口人眼还没跟上就播完 */
const ZONE = { start: 'top 90%', end: 'bottom 18%' } as const;

let mq: MediaQueryList | null = null;
let onMq: (() => void) | null = null;
let railObserver: IntersectionObserver | null = null;
let sectionTrigger: ScrollTrigger | null = null;
let root: HTMLElement | null = null;
let section: HTMLElement | null = null;
let hint: HTMLElement | null = null;
let cards: HTMLElement[] = [];
let railVisible = false;

export function setupWorksRailMobile(): void {
  destroyWorksRailMobile();

  root = document.querySelector<HTMLElement>(ROOT_SEL);
  section = document.querySelector<HTMLElement>(SECTION_SEL);
  if (!root || !section) return;

  mq = window.matchMedia(MQ);
  onMq = () => {
    if (mq?.matches) {
      enable();
      return;
    }
    disable();
  };
  mq.addEventListener('change', onMq);
  onMq();
}

export function destroyWorksRailMobile(): void {
  disable();
  if (mq && onMq) {
    mq.removeEventListener('change', onMq);
  }
  mq = null;
  onMq = null;
  root = null;
  section = null;
  hint = null;
}

function enable(): void {
  if (!root || !section) return;
  teardownMotion();

  root.setAttribute('data-lenis-prevent-touch', '');
  root.classList.add('works-cards--rail');

  cards = Array.from(root.querySelectorAll<HTMLElement>(CARD_SEL));
  hint = section.querySelector<HTMLElement>(HINT_SEL);
  if (!cards.length) return;

  // 入场前先藏起（作品卡没有 data-reveal）
  gsap.set(cards, { opacity: 0, y: 36, scale: 0.96 });
  if (hint) gsap.set(hint, { opacity: 0, y: 16 });
  railVisible = false;

  sectionTrigger = ScrollTrigger.create({
    trigger: section,
    ...ZONE,
    onToggle: ({ isActive }) => {
      if (isActive) {
        playRailIn();
        return;
      }
      playRailOut();
    },
  });

  bindRailActiveObserver();

  if (sectionTrigger.isActive) {
    playRailIn();
  }
}

function disable(): void {
  teardownMotion();
  if (root) {
    root.removeAttribute('data-lenis-prevent-touch');
    root.classList.remove('works-cards--rail');
  }
  cards.forEach((card) => card.classList.remove('is-rail-active'));
  cards = [];
  hint = null;
  railVisible = false;
}

function teardownMotion(): void {
  sectionTrigger?.kill();
  sectionTrigger = null;
  railObserver?.disconnect();
  railObserver = null;
  gsap.killTweensOf(cards);
  if (hint) gsap.killTweensOf(hint);
  if (cards.length) {
    gsap.set(cards, { clearProps: 'opacity,transform,scale,y' });
  }
  if (hint) {
    gsap.set(hint, { clearProps: 'opacity,transform,y' });
  }
}

function playRailIn(): void {
  if (railVisible || !cards.length) return;
  railVisible = true;

  gsap.killTweensOf(cards);
  if (hint) gsap.killTweensOf(hint);

  gsap.fromTo(
    cards,
    { opacity: 0, y: 36, scale: 0.96 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: IN.duration,
      ease: IN.ease,
      stagger: STAGGER_IN,
      delay: HOLD,
      overwrite: 'auto',
      onComplete: () => {
        // 交给 CSS 激活态控制透明度/缩放，避免和 inline 样式打架
        gsap.set(cards, { clearProps: 'opacity,transform,scale,y' });
        syncActiveFromCenter();
      },
    },
  );

  if (hint) {
    gsap.fromTo(
      hint,
      { opacity: 0, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: IN.duration * 0.85,
        ease: IN.ease,
        delay: HOLD + STAGGER_IN * Math.max(0, cards.length - 1) + 0.08,
        overwrite: 'auto',
        onComplete: () => {
          gsap.set(hint!, { clearProps: 'opacity,transform,y' });
        },
      },
    );
  }
}

function playRailOut(): void {
  if (!railVisible || !cards.length) return;
  railVisible = false;

  cards.forEach((card) => card.classList.remove('is-rail-active'));
  gsap.killTweensOf(cards);
  if (hint) gsap.killTweensOf(hint);

  const ordered = [...cards].reverse();
  gsap.to(ordered, {
    opacity: 0,
    y: 28,
    scale: 0.96,
    duration: OUT.duration,
    ease: OUT.ease,
    stagger: STAGGER_OUT,
    overwrite: 'auto',
  });

  if (hint) {
    gsap.to(hint, {
      opacity: 0,
      y: 10,
      duration: OUT.duration * 0.85,
      ease: OUT.ease,
      overwrite: 'auto',
    });
  }
}

function bindRailActiveObserver(): void {
  if (!root || !cards.length) return;

  railObserver = new IntersectionObserver(
    (entries) => {
      if (!railVisible) return;
      let best: { el: HTMLElement; ratio: number } | null = null;
      for (const entry of entries) {
        if (!(entry.target instanceof HTMLElement)) continue;
        if (!entry.isIntersecting) continue;
        if (!best || entry.intersectionRatio > best.ratio) {
          best = { el: entry.target, ratio: entry.intersectionRatio };
        }
      }
      if (!best || best.ratio < 0.45) return;
      setActive(best.el);
    },
    {
      root,
      rootMargin: '0px -18% 0px -18%',
      threshold: [0.4, 0.55, 0.7, 0.85, 1],
    },
  );

  cards.forEach((card) => railObserver!.observe(card));
}

function syncActiveFromCenter(): void {
  if (!root || !cards.length) return;
  const mid = root.getBoundingClientRect();
  const centerX = mid.left + mid.width / 2;
  let nearest: HTMLElement | null = null;
  let dist = Infinity;
  cards.forEach((card) => {
    const r = card.getBoundingClientRect();
    const d = Math.abs(r.left + r.width / 2 - centerX);
    if (d < dist) {
      dist = d;
      nearest = card;
    }
  });
  if (nearest) setActive(nearest);
}

function setActive(active: HTMLElement): void {
  cards.forEach((card) => {
    card.classList.toggle('is-rail-active', card === active);
  });
}
