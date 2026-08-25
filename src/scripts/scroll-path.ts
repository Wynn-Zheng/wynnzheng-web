import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getHeaderOffset, getScrollY } from './scroll-controller';

const PATH_HEIGHT = 2000;
const PATH_CENTER_X = 200;

/** 详情页等无 PPT 标记时的回退锚点 */
const FALLBACK_SECTION_SELECTORS = [
  '.hero',
  '#about',
  '#services',
  '#works',
  '#process',
  '#cooperation',
  '#faq',
  '#contact',
];

interface PathLayers {
  svg: SVGSVGElement;
  track: SVGPathElement;
  fill: SVGPathElement;
  fillGlow: SVGPathElement;
  nodes: SVGGElement;
}

let pathLength = 0;
let layers: PathLayers | null = null;
/** 各节点在整页滚动中的进度 0～1（按区块中心） */
let milestoneRatios: number[] = [];
/** 各节点对应的文档 Y（区块中心） */
let milestoneCenters: number[] = [];
let milestoneNodes: SVGGElement[] = [];

/** 居中背景动线：单条连续路径 + 滚动绘制 */
export function setupScrollPath(): void {
  const track = document.querySelector<SVGPathElement>('[data-scroll-path-track]');
  const fill = document.querySelector<SVGPathElement>('[data-scroll-path-fill]');

  if (!track || !fill) return;
  if (window.matchMedia('(max-width: 900px)').matches) return;

  layers = {
    svg: document.querySelector('[data-scroll-path-svg]')!,
    track,
    fill,
    fillGlow: document.querySelector('[data-scroll-path-fill-glow]')!,
    nodes: document.querySelector('[data-scroll-path-nodes]')!,
  };

  renderPaths();
  renderMilestones();

  ScrollTrigger.create({
    trigger: document.documentElement,
    start: 'top top',
    end: 'bottom bottom',
    scrub: 0.45,
    onUpdate: (self) => applyProgress(self.progress),
  });

  applyProgress(getScrollProgress());

  let resizeTimer: number | undefined;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      renderPaths();
      renderMilestones();
      applyProgress(getScrollProgress());
      ScrollTrigger.refresh();
    }, 160);
  });
}

function getMilestoneElements(): HTMLElement[] {
  const ppt = Array.from(document.querySelectorAll<HTMLElement>('[data-ppt-snap]'));
  if (ppt.length > 0) {
    const contact = document.querySelector<HTMLElement>('#contact');
    // PPT 各屏 + 页脚联系，顺序即动线节点
    return contact && !ppt.includes(contact) ? [...ppt, contact] : ppt;
  }

  return FALLBACK_SECTION_SELECTORS.map((selector) =>
    document.querySelector<HTMLElement>(selector),
  ).filter((el): el is HTMLElement => Boolean(el));
}

function documentCenterY(element: HTMLElement): number {
  const rect = element.getBoundingClientRect();
  return rect.top + window.scrollY + rect.height / 2;
}

function renderPaths(): void {
  if (!layers) return;

  const pathD = buildOrganicPath();

  layers.track.setAttribute('d', pathD);
  layers.fill.setAttribute('d', pathD);
  layers.fillGlow.setAttribute('d', pathD);

  pathLength = layers.fill.getTotalLength();

  const dash = `${pathLength}`;
  layers.fill.style.strokeDasharray = dash;
  layers.fillGlow.style.strokeDasharray = dash;
  layers.fill.style.strokeDashoffset = dash;
  layers.fillGlow.style.strokeDashoffset = dash;

  fitViewport();
}

/**
 * 按路径 bbox 设置 viewBox，再用 contain 缩放到「顶栏以下可视区」内完整可见。
 * 禁止先锁高度再被宽度反推到超出视口（会裁掉上下两端）。
 */
function fitViewport(): void {
  if (!layers) return;

  const { svg, track } = layers;
  const bbox = track.getBBox();
  const padX = 48;
  const padY = 36;

  const viewWidth = Math.max(bbox.width + padX * 2, 1);
  const viewHeight = Math.max(bbox.height + padY * 2, 1);

  svg.setAttribute(
    'viewBox',
    `${bbox.x - padX} ${bbox.y - padY} ${viewWidth} ${viewHeight}`,
  );

  const header = getHeaderOffset();
  // 顶栏以下的可视窗口，再留一点边距，保证整条路线（含节点光晕）不被裁切
  const availHeight = Math.max(window.innerHeight - header, 1) * 0.9;
  const availWidth = Math.min(window.innerWidth * 0.32, 200);

  const scale = Math.min(availWidth / viewWidth, availHeight / viewHeight);
  const width = viewWidth * scale;
  const height = viewHeight * scale;

  svg.style.width = `${width}px`;
  svg.style.height = `${height}px`;

  // 垂直居中于顶栏下方的内容区，而不是整窗（避免被 sticky 顶栏视觉侵占）
  const contentMid = header + (window.innerHeight - header) / 2;
  svg.style.top = `${contentMid}px`;
  svg.style.left = '50%';
  svg.style.transform = 'translate(-50%, -50%)';
}

function buildOrganicPath(): string {
  const steps = 80;
  const top = 48;
  const bottom = PATH_HEIGHT - 48;
  const points: Array<{ x: number; y: number }> = [];

  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const y = top + t * (bottom - top);
    const wave =
      Math.sin(t * Math.PI * 2.15) * 32 +
      Math.sin(t * Math.PI * 4.8 + 0.8) * 15 +
      Math.sin(t * Math.PI * 0.85 + 1.2) * 20;
    points.push({
      x: PATH_CENTER_X + wave,
      y,
    });
  }

  return pointsToSmoothPath(points);
}

function pointsToSmoothPath(points: Array<{ x: number; y: number }>): string {
  if (!points.length) return '';

  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;

  for (let i = 1; i < points.length; i += 1) {
    const prev = points[i - 1];
    const curr = points[i];
    const cpY = (prev.y + curr.y) / 2;
    d += ` C ${prev.x.toFixed(2)} ${cpY.toFixed(2)}, ${curr.x.toFixed(2)} ${cpY.toFixed(2)}, ${curr.x.toFixed(2)} ${curr.y.toFixed(2)}`;
  }

  return d;
}

function renderMilestones(): void {
  if (!layers) return;

  const elements = getMilestoneElements();
  const maxScroll = Math.max(
    document.documentElement.scrollHeight - window.innerHeight,
    1,
  );

  // 与进度条同一坐标系：视口中线滚到该区块中心时，进度 = 该节点 ratio
  milestoneCenters = elements.map((element) => documentCenterY(element));
  milestoneRatios = milestoneCenters.map((centerY) =>
    Math.min(1, Math.max(0, (centerY - window.innerHeight / 2) / maxScroll)),
  );

  layers.nodes.replaceChildren();
  milestoneNodes = [];

  milestoneRatios.forEach((_ratio, index) => {
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.setAttribute('class', 'scroll-path__node');
    group.setAttribute('data-index', String(index));

    const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    ring.setAttribute('class', 'scroll-path__node-ring');
    ring.setAttribute('r', index === 0 || index === milestoneRatios.length - 1 ? '7' : '6');

    const core = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    core.setAttribute('class', 'scroll-path__node-core');
    core.setAttribute('r', index === 0 || index === milestoneRatios.length - 1 ? '3.8' : '3.2');

    group.append(ring, core);
    layers!.nodes.append(group);
    milestoneNodes.push(group);
  });

  positionMilestones(getScrollProgress());
}

function positionMilestones(progress: number): void {
  if (!layers || !pathLength) return;

  const activeIndex = nearestMilestoneIndex();

  milestoneNodes.forEach((node, index) => {
    const length = pathLength * milestoneRatios[index];
    const point = layers!.fill.getPointAtLength(length);

    node.setAttribute('transform', `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)})`);
    node.classList.toggle('is-active', index === activeIndex);
    node.classList.toggle('is-passed', progress >= milestoneRatios[index] - 0.008 || index < activeIndex);
  });
}

/** 以视口中线最近的区块为当前节点（比单纯 progress 阈值更贴 PPT 切屏） */
function nearestMilestoneIndex(): number {
  if (!milestoneCenters.length) return 0;

  const viewCenter = getScrollY() + window.innerHeight / 2;
  let best = 0;
  let bestDist = Number.POSITIVE_INFINITY;

  milestoneCenters.forEach((centerY, index) => {
    const dist = Math.abs(centerY - viewCenter);
    if (dist < bestDist) {
      bestDist = dist;
      best = index;
    }
  });

  return best;
}

function applyProgress(progress: number): void {
  if (!layers || !pathLength) return;

  const clamped = Math.min(1, Math.max(0, progress));
  const offset = pathLength * (1 - clamped);

  layers.fill.style.strokeDashoffset = `${offset}`;
  layers.fillGlow.style.strokeDashoffset = `${offset}`;

  positionMilestones(clamped);
}

function getScrollProgress(): number {
  const maxScroll = Math.max(
    document.documentElement.scrollHeight - window.innerHeight,
    1,
  );
  return Math.min(1, Math.max(0, getScrollY() / maxScroll));
}
