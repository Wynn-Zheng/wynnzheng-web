import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export interface CaseHighlight {
  title: string;
  feature: string;
  tech: string;
  benefit: string;
  image?: string;
}

export interface CaseChallenge {
  problem: string;
  solution: string;
}

export interface CaseUseCaseRow {
  need: string;
  proves: string;
}

export interface CaseTrust {
  consoleWatermark?: boolean;
  lighthouse?: {
    performance?: number;
    accessibility?: number;
    bestPractices?: number;
  };
}

export interface CaseItem {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  order: number;
  url?: string;
  cover?: string;
  type?: string;
  subtitle?: string;
  useCases?: string[];
  hasDetailPage?: boolean;
}

export interface CaseDetail extends CaseItem {
  githubUrl?: string;
  duration?: string;
  role?: string;
  deliverable?: string;
  background?: string;
  useCaseTable?: CaseUseCaseRow[];
  highlights?: CaseHighlight[];
  challenges?: CaseChallenge[];
  trust?: CaseTrust;
  priceHint?: string;
  lastUpdated?: string;
}

interface CaseJson {
  title: string;
  summary: string;
  tags?: string[];
  order?: number;
  url?: string;
  cover?: string;
  type?: string;
  subtitle?: string;
  useCases?: string[];
  hasDetailPage?: boolean;
  githubUrl?: string;
  duration?: string;
  role?: string;
  deliverable?: string;
  background?: string;
  useCaseTable?: CaseUseCaseRow[];
  highlights?: CaseHighlight[];
  challenges?: CaseChallenge[];
  trust?: CaseTrust;
  priceHint?: string;
  lastUpdated?: string;
}

function caseRoot(slug: string): string {
  return join(process.cwd(), 'public', 'cases', slug);
}

function resolveCaseAsset(slug: string, filename: string): string | undefined {
  const filePath = join(caseRoot(slug), filename);
  return existsSync(filePath) ? `/cases/${slug}/${filename}` : undefined;
}

function parseCaseJson(slug: string, raw: CaseJson): CaseItem {
  const coverFile = raw.cover ?? 'cover.png';
  const cover = resolveCaseAsset(slug, coverFile);

  return {
    slug,
    title: raw.title,
    summary: raw.summary,
    tags: raw.tags ?? [],
    order: raw.order ?? 99,
    url: raw.url,
    cover,
    type: raw.type,
    subtitle: raw.subtitle,
    useCases: raw.useCases?.length ? raw.useCases : undefined,
    hasDetailPage: raw.hasDetailPage === true,
  };
}

function parseCaseDetail(slug: string, raw: CaseJson): CaseDetail {
  const base = parseCaseJson(slug, raw);
  const highlights = raw.highlights?.map((item) => ({
    ...item,
    image: item.image ? resolveCaseAsset(slug, item.image) : undefined,
  }));

  return {
    ...base,
    githubUrl: raw.githubUrl,
    duration: raw.duration,
    role: raw.role,
    deliverable: raw.deliverable,
    background: raw.background,
    useCaseTable: raw.useCaseTable?.length ? raw.useCaseTable : undefined,
    highlights: highlights?.length ? highlights : undefined,
    challenges: raw.challenges?.length ? raw.challenges : undefined,
    trust: raw.trust,
    priceHint: raw.priceHint,
    lastUpdated: raw.lastUpdated,
  };
}

/** 读取 public/cases/ 下各子文件夹的 case.json，构建时自动收录 */
export function getCases(): CaseItem[] {
  const root = join(process.cwd(), 'public', 'cases');
  if (!existsSync(root)) return [];

  const slugs = readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  const cases: CaseItem[] = [];

  for (const slug of slugs) {
    const jsonPath = join(root, slug, 'case.json');
    if (!existsSync(jsonPath)) continue;
    const raw = JSON.parse(readFileSync(jsonPath, 'utf-8')) as CaseJson;
    cases.push(parseCaseJson(slug, raw));
  }

  return cases.sort((a, b) => a.order - b.order);
}

/** 读取单个案例；详情页字段仅在 hasDetailPage 为 true 时返回完整内容 */
export function getCaseBySlug(slug: string): CaseDetail | undefined {
  const jsonPath = join(caseRoot(slug), 'case.json');
  if (!existsSync(jsonPath)) return undefined;

  const raw = JSON.parse(readFileSync(jsonPath, 'utf-8')) as CaseJson;
  const detail = parseCaseDetail(slug, raw);
  if (!detail.hasDetailPage) return undefined;
  return detail;
}

/** 仅有 hasDetailPage 的案例，供详情页 getStaticPaths 使用 */
export function getCaseDetailSlugs(): string[] {
  return getCases()
    .filter((item) => item.hasDetailPage)
    .map((item) => item.slug);
}

/** 详情页之间的上一篇 / 下一篇导航 */
export function getCaseDetailNeighbors(slug: string): {
  prev?: CaseItem;
  next?: CaseItem;
} {
  const detailCases = getCases().filter((item) => item.hasDetailPage);
  const index = detailCases.findIndex((item) => item.slug === slug);
  if (index === -1) return {};

  return {
    prev: index > 0 ? detailCases[index - 1] : undefined,
    next: index < detailCases.length - 1 ? detailCases[index + 1] : undefined,
  };
}
