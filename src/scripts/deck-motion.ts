import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PPT_DESKTOP_MQ } from './page-snap';

/**
 * Hero / Works 两套独立卡片动效（互不飞跃）。
 * - Hero：代表作品，扇形 + 浮动 + 悬停倾斜
 * - Works：全部作品，掉出铺开 + 轻浮 + 悬停倾斜；间距随数量收紧
 */

const PPT_ZONE = { start: 'top 72%', end: 'bottom 28%' } as const;
const HOLD = 0.22;
const WORKS_FAN_STEP = 3;
const HERO_FAN_STEP = 5.5;
const TILT_MAX = 9;

type DeckKind = 'hero' | 'works';

type Deck = {
  kind: DeckKind;
  root: HTMLElement;
  cards: HTMLElement[];
  section: HTMLElement;
  visible: boolean;
  /** 入场时间线结束后才接受悬停，避免动画把指针「顶开」却收不到 leave */
  ready: boolean;
  hotIndex: number | null;
  tl: gsap.core.Timeline | null;
  idle: gsap.core.Tween[];
  hoverCleanups: Array<() => void>;
};

let mq: MediaQueryList | null = null;
let onMqChange: (() => void) | null = null;
let onVisibility: (() => void) | null = null;
let onPointerSync: ((event: PointerEvent) => void) | null = null;
let decks: Deck[] = [];
let triggers: ScrollTrigger[] = [];
let lastPointer = { x: -1, y: -1 };

export function setupDeckMotion(): void {
  destroyDeckMotion();

  const heroSection = document.querySelector<HTMLElement>('.hero[data-ppt-snap]');
  const worksSection = document.querySelector<HTMLElement>('#works');
  const heroRoot = document.querySelector<HTMLElement>('[data-hero-cards]');
  const worksRoot = document.querySelector<HTMLElement>('[data-works-cards]');

  if (!heroSection || !worksSection || !worksRoot) return;

  const heroCards = heroRoot
    ? gsap.utils.toArray<HTMLElement>(heroRoot.querySelectorAll('[data-hero-card]'))
    : [];
  const worksCards = gsap.utils.toArray<HTMLElement>(worksRoot.querySelectorAll('[data-works-card]'));

  decks = [];
  if (heroRoot && heroCards.length) {
    decks.push(createDeck('hero', heroRoot, heroCards, heroSection));
  }
  if (worksCards.length) {
    decks.push(createDeck('works', worksRoot, worksCards, worksSection));
  }
  if (!decks.length) return;

  mq = window.matchMedia(PPT_DESKTOP_MQ);
  onMqChange = () => {
    if (!mq?.matches) {
      enableMobileFallback();
      return;
    }
    bindDesktop();
  };
  mq.addEventListener('change', onMqChange);

  onVisibility = () => {
    decks.forEach((deck) => {
      if (!deck.visible || !deck.idle.length) return;
      if (document.hidden) {
        deck.idle.forEach((t) => t.pause());
      } else {
        deck.idle.forEach((t) => t.resume());
      }
    });
  };
  document.addEventListener('visibilitychange', onVisibility);

  // 卡片位移后可能丢 leave；用全局指针位置校正「常驻选中」
  onPointerSync = (event: PointerEvent) => {
    lastPointer.x = event.clientX;
    lastPointer.y = event.clientY;
    if (event.pointerType === 'touch') return;

    decks.forEach((deck) => {
      if (!deck.visible || !deck.ready || deck.hotIndex === null) return;
      const under = cardIndexUnderPoint(deck, lastPointer.x, lastPointer.y);
      if (under === deck.hotIndex) return;
      if (under >= 0) {
        activateCard(deck, under);
        return;
      }
      deactivateDeck(deck);
    });
  };
  document.addEventListener('pointermove', onPointerSync, { passive: true });

  onMqChange();
}

export function destroyDeckMotion(): void {
  killTriggers();
  decks.forEach((deck) => {
    killDeck(deck);
    unbindHover(deck);
    gsap.set(deck.cards, { clearProps: 'all' });
  });
  decks = [];
  if (mq && onMqChange) {
    mq.removeEventListener('change', onMqChange);
  }
  if (onVisibility) {
    document.removeEventListener('visibilitychange', onVisibility);
  }
  if (onPointerSync) {
    document.removeEventListener('pointermove', onPointerSync);
  }
  mq = null;
  onMqChange = null;
  onVisibility = null;
  onPointerSync = null;
  lastPointer = { x: -1, y: -1 };
}

function createDeck(
  kind: DeckKind,
  root: HTMLElement,
  cards: HTMLElement[],
  section: HTMLElement,
): Deck {
  return {
    kind,
    root,
    cards,
    section,
    visible: false,
    ready: false,
    hotIndex: null,
    tl: null,
    idle: [],
    hoverCleanups: [],
  };
}

function enableMobileFallback(): void {
  killTriggers();
  decks.forEach((deck) => {
    killDeck(deck);
    unbindHover(deck);
    deck.visible = false;
    gsap.set(deck.cards, { clearProps: 'all' });
  });
}

function killTriggers(): void {
  triggers.forEach((t) => t.kill());
  triggers = [];
}

function killDeck(deck: Deck): void {
  deck.tl?.kill();
  deck.tl = null;
  stopIdle(deck);
  deck.ready = false;
  deck.hotIndex = null;
  deck.cards.forEach((card) => card.classList.remove('is-hot'));
}

function unbindHover(deck: Deck): void {
  deck.hoverCleanups.forEach((fn) => fn());
  deck.hoverCleanups = [];
}

/** Hero 水平间距：1 张居中，2 张略近，3 张扇开 */
function heroGap(count: number): number {
  if (count <= 1) return 0;
  if (count === 2) return 168;
  return 158;
}

/** 作品区水平间距：案例少时拉开，多时收紧 */
function worksGap(count: number): number {
  if (count <= 1) return 0;
  if (count === 2) return 340;
  if (count === 3) return 280;
  return Math.max(200, Math.round(780 / (count - 1)));
}

function spreadsFor(count: number, gap: number): number[] {
  if (count <= 1) return [0];
  const total = (count - 1) * gap;
  return Array.from({ length: count }, (_, i) => -total / 2 + i * gap);
}

function fansFor(count: number, step: number): number[] {
  if (count <= 1) return [0];
  const mid = (count - 1) / 2;
  return Array.from({ length: count }, (_, i) => (i - mid) * step);
}

function deckSpreads(deck: Deck): number[] {
  const n = deck.cards.length;
  const gap = deck.kind === 'hero' ? heroGap(n) : worksGap(n);
  return spreadsFor(n, gap);
}

function deckFans(deck: Deck): number[] {
  const step = deck.kind === 'hero' ? HERO_FAN_STEP : WORKS_FAN_STEP;
  return fansFor(deck.cards.length, step);
}

function baseScale(deck: Deck): number {
  return deck.kind === 'works' ? 1.06 : 1;
}

function hotScale(deck: Deck): number {
  return deck.kind === 'hero' ? 1.1 : 1.1;
}

function bindDesktop(): void {
  killTriggers();
  decks.forEach((deck) => {
    killDeck(deck);
    unbindHover(deck);
    deck.visible = false;
    deck.ready = false;
    gsap.set(deck.cards, {
      x: 0,
      y: deck.kind === 'hero' ? 40 : -80,
      opacity: 0,
      scale: 0.94,
      rotation: 0,
      rotationX: 0,
      rotationY: 0,
      transformPerspective: 900,
      transformOrigin: '50% 55%',
    });
    bindHover(deck);
  });

  decks.forEach((deck) => {
    const trigger = ScrollTrigger.create({
      trigger: deck.section,
      ...PPT_ZONE,
      onToggle: ({ isActive }) => {
        if (isActive) {
          playIn(deck);
          return;
        }
        hideInstant(deck);
      },
    });
    triggers.push(trigger);

    if (trigger.isActive) {
      playIn(deck);
    } else {
      hideInstant(deck);
    }
  });
}

function hideInstant(deck: Deck): void {
  // 离屏时清掉链接触点，避免焦点残留导致「常驻选中」
  deck.cards.forEach((card) => {
    if (card.contains(document.activeElement) && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  });
  killDeck(deck);
  deck.visible = false;
  deck.ready = false;
  gsap.set(deck.cards, {
    x: 0,
    y: deck.kind === 'works' ? 60 : 80,
    opacity: 0,
    scale: 0.92,
    rotation: 0,
    rotationX: 0,
    rotationY: 0,
  });
}

function playIn(deck: Deck): void {
  if (deck.visible) return;
  deck.tl?.kill();
  stopIdle(deck);
  deck.visible = true;
  deck.ready = false;
  deck.hotIndex = null;
  deck.cards.forEach((card) => card.classList.remove('is-hot'));

  if (deck.kind === 'hero') {
    playHeroIn(deck);
  } else {
    playWorksIn(deck);
  }
}

/** 入场结束后同步指针：只用命中测试，不用 :hover / focus（易误判常驻选中） */
function finishEnter(deck: Deck): void {
  if (!deck.visible) return;
  deck.ready = true;
  deck.tl = null;

  const hovered =
    lastPointer.x >= 0 ? cardIndexUnderPoint(deck, lastPointer.x, lastPointer.y) : -1;

  if (hovered >= 0) {
    deck.hotIndex = null;
    activateCard(deck, hovered);
    return;
  }

  deck.hotIndex = null;
  deck.cards.forEach((card) => card.classList.remove('is-hot'));
  startIdle(deck);
}

function cardIndexUnderPoint(deck: Deck, x: number, y: number): number {
  const hit = document.elementFromPoint(x, y);
  if (!(hit instanceof Element)) return -1;
  return deck.cards.findIndex((card) => card === hit || card.contains(hit));
}

function playHeroIn(deck: Deck): void {
  const xs = deckSpreads(deck);
  const fans = deckFans(deck);
  const n = deck.cards.length;

  deck.tl = gsap.timeline({
    defaults: { overwrite: 'auto' },
    onComplete: () => finishEnter(deck),
  });

  deck.tl.fromTo(
    deck.cards,
    { x: 0, y: 40, opacity: 0, scale: 0.92, rotation: 0, rotationX: 0, rotationY: 0 },
    {
      x: 0,
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 0.42,
      ease: 'power2.out',
      stagger: n > 1 ? 0.07 : 0,
      delay: HOLD,
    },
  );

  if (n > 1) {
    deck.cards.forEach((card, i) => {
      deck.tl!.to(
        card,
        {
          x: xs[i] ?? 0,
          rotation: fans[i] ?? 0,
          zIndex: i + 1,
          duration: 0.52,
          ease: 'power3.inOut',
        },
        HOLD + 0.3,
      );
    });
  } else {
    gsap.set(deck.cards[0]!, { zIndex: 1 });
  }
}

function playWorksIn(deck: Deck): void {
  const xs = deckSpreads(deck);
  const fans = deckFans(deck);

  deck.tl = gsap.timeline({
    defaults: { overwrite: 'auto' },
    onComplete: () => finishEnter(deck),
  });

  deck.tl.fromTo(
    deck.cards,
    { x: 0, y: -100, opacity: 0, scale: 0.94, rotation: 0, rotationX: 0, rotationY: 0 },
    {
      x: 0,
      y: 0,
      opacity: 1,
      scale: 1.08,
      duration: 0.55,
      ease: 'power2.out',
      stagger: 0.06,
      delay: HOLD,
    },
  );

  deck.cards.forEach((card, i) => {
    deck.tl!.to(
      card,
      {
        x: xs[i] ?? 0,
        scale: baseScale(deck),
        rotation: fans[i] ?? 0,
        zIndex: i + 1,
        duration: 0.55,
        ease: 'power2.inOut',
      },
      HOLD + 0.38,
    );
  });
}

function stopIdle(deck: Deck): void {
  deck.idle.forEach((t) => t.kill());
  deck.idle = [];
}

function startIdle(deck: Deck): void {
  if (!deck.visible || !deck.ready || deck.hotIndex !== null || document.hidden) return;
  stopIdle(deck);

  const amp = deck.kind === 'hero' ? (deck.cards.length === 1 ? 4.5 : 5.5) : 3.2;
  const dur = deck.kind === 'hero' ? 2.35 : 2.8;

  deck.cards.forEach((card, i) => {
    deck.idle.push(
      gsap.to(card, {
        y: `+=${amp + i * 1.2}`,
        duration: dur + i * 0.18,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: i * 0.14,
      }),
    );
  });
}

function restoreRest(deck: Deck): void {
  const xs = deckSpreads(deck);
  const fans = deckFans(deck);
  const scale = baseScale(deck);

  deck.cards.forEach((item, j) => {
    item.classList.remove('is-hot');
    gsap.to(item, {
      x: xs[j] ?? 0,
      y: 0,
      opacity: 1,
      scale,
      rotation: fans[j] ?? 0,
      rotationX: 0,
      rotationY: 0,
      zIndex: j + 1,
      duration: 0.42,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  });
}

function activateCard(deck: Deck, index: number): void {
  if (!deck.visible || !deck.ready) return;
  if (deck.hotIndex === index) return;

  deck.hotIndex = index;
  stopIdle(deck);

  const xs = deckSpreads(deck);
  const fans = deckFans(deck);
  const n = deck.cards.length;
  const lift = deck.kind === 'hero' ? -28 : -22;
  const grow = hotScale(deck);
  const rest = baseScale(deck);

  deck.cards.forEach((item, j) => {
    const isHot = j === index;
    item.classList.toggle('is-hot', isHot);

    if (isHot) {
      gsap.to(item, {
        y: lift,
        scale: grow,
        rotation: 0,
        rotationX: 0,
        rotationY: 0,
        opacity: 1,
        zIndex: 20,
        duration: 0.36,
        ease: 'back.out(1.6)',
        overwrite: 'auto',
      });
      return;
    }

    if (n <= 1) return;

    const side = j < index ? -1 : 1;
    const dist = Math.abs(j - index);
    gsap.to(item, {
      opacity: 0.38,
      y: 14 + dist * 4,
      scale: rest * 0.93,
      x: (xs[j] ?? 0) + side * (18 + dist * 10),
      rotation: (fans[j] ?? 0) + side * (2.5 + dist),
      rotationX: 0,
      rotationY: 0,
      zIndex: j + 1,
      duration: 0.36,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  });
}

function deactivateDeck(deck: Deck): void {
  if (!deck.visible || !deck.ready) return;
  deck.hotIndex = null;
  restoreRest(deck);
  startIdle(deck);
}

function applyTilt(card: HTMLElement, event: PointerEvent): void {
  const rect = card.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;

  gsap.to(card, {
    rotationY: nx * TILT_MAX,
    rotationX: -ny * (TILT_MAX * 0.75),
    duration: 0.28,
    ease: 'power2.out',
    overwrite: false,
  });
}

function isDeckRelated(deck: Deck, target: EventTarget | null): boolean {
  return target instanceof Element && deck.cards.some((c) => c === target || c.contains(target));
}

function bindHover(deck: Deck): void {
  const liftY = deck.kind === 'hero' ? -28 : -22;

  deck.cards.forEach((card, index) => {
    const onEnter = (event: PointerEvent) => {
      if (!deck.ready) return;
      lastPointer.x = event.clientX;
      lastPointer.y = event.clientY;
      activateCard(deck, index);
    };

    const onLeave = (event: PointerEvent) => {
      if (!deck.ready || deck.hotIndex !== index) return;
      // 在牌堆内换卡时不整组复位，交给下一张的 enter
      if (isDeckRelated(deck, event.relatedTarget)) return;
      deactivateDeck(deck);
    };

    const onMove = (event: PointerEvent) => {
      if (!deck.visible || !deck.ready) return;
      lastPointer.x = event.clientX;
      lastPointer.y = event.clientY;
      if (deck.hotIndex !== index) {
        activateCard(deck, index);
      }
      if (event.pointerType === 'touch') return;
      applyTilt(card, event);
    };

    const onDown = () => {
      if (!deck.visible || !deck.ready || deck.hotIndex !== index) return;
      gsap.to(card, {
        scale: hotScale(deck) * 0.96,
        y: liftY + 5,
        duration: 0.12,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const onUp = () => {
      if (!deck.visible || !deck.ready || deck.hotIndex !== index) return;
      gsap.to(card, {
        scale: hotScale(deck),
        y: liftY,
        duration: 0.22,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    // 悬停只用 pointer；焦点交给 :focus-visible 样式，避免点击后焦点常驻 is-hot
    card.addEventListener('pointerenter', onEnter);
    card.addEventListener('pointerleave', onLeave);
    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerdown', onDown);
    card.addEventListener('pointerup', onUp);
    card.addEventListener('pointercancel', onUp);

    deck.hoverCleanups.push(() => {
      card.removeEventListener('pointerenter', onEnter);
      card.removeEventListener('pointerleave', onLeave);
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerdown', onDown);
      card.removeEventListener('pointerup', onUp);
      card.removeEventListener('pointercancel', onUp);
    });
  });
}
