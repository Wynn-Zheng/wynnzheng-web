import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getScrollY } from './scroll-controller';

const PATH_HEIGHT = 2000;
const PATH_CENTER_X = 200;

const SECTION_SELECTORS = [
  '.hero',
  '#about',
  '#services',
  '#works',
  '#process',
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
let milestoneRatios: number[] = [];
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

/** 按路径实际范围设置 viewBox，并计算宽高使整条动线在视口内完整显示 */
function fitViewport(): void {
  if (!layers) return;

  const { svg, track } = layers;
  const bbox = track.getBBox();
  const padX = 40;
  const padY = 28;

  const viewWidth = bbox.width + padX * 2;
  const viewHeight = bbox.height + padY * 2;

  svg.setAttribute(
    'viewBox',
    `${bbox.x - padX} ${bbox.y - padY} ${viewWidth} ${viewHeight}`,
  );

  const maxHeight = window.innerHeight * 0.94;
  const maxWidth = Math.min(window.innerWidth * 0.34, 224);

  let height = maxHeight;
  let width = height * (viewWidth / viewHeight);

  if (width > maxWidth) {
    width = maxWidth;
    height = width * (viewHeight / viewWidth);
  }

  svg.style.width = `${width}px`;
  svg.style.height = `${height}px`;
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

  const scrollHeight = document.documentElement.scrollHeight;
  const ratios = SECTION_SELECTORS.map((selector) => {
    const element = document.querySelector<HTMLElement>(selector);
    if (!element) return 0;

    const centerY = element.offsetTop + element.offsetHeight / 2;
    return Math.min(1, Math.max(0, centerY / scrollHeight));
  });

  milestoneRatios = ratios;
  layers.nodes.replaceChildren();
  milestoneNodes = [];

  ratios.forEach((_ratio, index) => {
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.setAttribute('class', 'scroll-path__node');
    group.setAttribute('data-index', String(index));

    const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    ring.setAttribute('class', 'scroll-path__node-ring');
    ring.setAttribute('r', index === 0 || index === ratios.length - 1 ? '7' : '6');

    const core = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    core.setAttribute('class', 'scroll-path__node-core');
    core.setAttribute('r', index === 0 || index === ratios.length - 1 ? '3.8' : '3.2');

    group.append(ring, core);
    layers!.nodes.append(group);
    milestoneNodes.push(group);
  });

  positionMilestones(getScrollProgress());
}

function positionMilestones(progress: number): void {
  if (!layers || !pathLength) return;

  milestoneNodes.forEach((node, index) => {
    const length = pathLength * milestoneRatios[index];
    const point = layers!.fill.getPointAtLength(length);

    node.setAttribute('transform', `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)})`);
    node.classList.toggle('is-active', isMilestoneActive(progress, milestoneRatios[index]));
    node.classList.toggle('is-passed', progress >= milestoneRatios[index] - 0.01);
  });
}

function isMilestoneActive(progress: number, ratio: number): boolean {
  return Math.abs(progress - ratio) < 0.05;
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
