import { waitForScrollSettled } from '../utils/waitForScrollSettled';
import { getScrollY } from './scroll-controller';

const CONTACT_HASH = '#contact';
const CONTACT_LINK = `a[href="${CONTACT_HASH}"]`;

const SCROLL_TOLERANCE_PX = 32;
const VISIBLE_HEIGHT_RATIO = 0.75;

type ContactWindow = Window & {
  __wynnContactNavHandler?: (event: Event) => void;
};

let contactRoot: HTMLElement | null = null;
let pulseCleanupBound = false;
let runId = 0;

/** 初始化页脚联系区：复制 + 联系合作呼吸高亮 */
export function initFooterContact(root: HTMLElement): void {
  contactRoot = root;
  initCopyToClipboard(root);
  bindPulseCleanup(root);
  bindContactNavigation();
}

function initCopyToClipboard(root: HTMLElement): void {
  const toast = root.querySelector('.footer-contact__toast');

  root.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      const label = btn.getAttribute('data-copy-label') ?? '内容';
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        if (toast instanceof HTMLElement) {
          toast.textContent = `已复制${label}`;
          toast.hidden = false;
          window.setTimeout(() => {
            toast.hidden = true;
          }, 1800);
        }
      } catch {
        window.prompt(`请手动复制${label}`, value);
      }
    });
  });
}

function bindContactNavigation(): void {
  const win = window as ContactWindow;

  if (win.__wynnContactNavHandler) {
    document.removeEventListener('click', win.__wynnContactNavHandler, true);
  }

  win.__wynnContactNavHandler = (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (!target.closest(CONTACT_LINK)) return;
    scheduleContactPulse();
  };

  document.addEventListener('click', win.__wynnContactNavHandler, {
    capture: true,
  });
}

function getContactRoot(): HTMLElement | null {
  return contactRoot ?? document.getElementById('contact');
}

function maxScrollY(): number {
  return Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
}

/** 页脚联系卡片：滚到页面底部且卡片充分可见 */
function isContactReady(root: HTMLElement): boolean {
  const rect = root.getBoundingClientRect();
  const visible =
    Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
  const visibleEnough = visible >= root.offsetHeight * VISIBLE_HEIGHT_RATIO;
  const atPageEnd = getScrollY() >= maxScrollY() - SCROLL_TOLERANCE_PX;

  return visibleEnough && atPageEnd;
}

function playPulse(root: HTMLElement): void {
  root.classList.remove('is-pulsing');
  void root.offsetWidth;
  root.classList.add('is-pulsing');
}

function bindPulseCleanup(root: HTMLElement): void {
  if (pulseCleanupBound) return;
  pulseCleanupBound = true;

  root.addEventListener('animationend', (event) => {
    if (event.target !== root) return;
    root.classList.remove('is-pulsing');
  });
}

async function scheduleContactPulse(): Promise<void> {
  const root = getContactRoot();
  if (!root) return;

  const id = ++runId;

  await waitForScrollSettled({
    isReady: () => isContactReady(root),
    getScrollY,
  });

  if (id !== runId) return;

  playPulse(root);
}
