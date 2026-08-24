import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export interface CaseItem {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  order: number;
  url?: string;
  cover?: string;
  /** 如：自研作品、工作室官网 */
  type?: string;
}

interface CaseJson {
  title: string;
  summary: string;
  tags?: string[];
  order?: number;
  url?: string;
  cover?: string;
  type?: string;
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
    const coverFile = raw.cover ?? 'cover.png';
    const coverOnDisk = join(root, slug, coverFile);
    const cover = existsSync(coverOnDisk) ? `/cases/${slug}/${coverFile}` : undefined;

    cases.push({
      slug,
      title: raw.title,
      summary: raw.summary,
      tags: raw.tags ?? [],
      order: raw.order ?? 99,
      url: raw.url,
      cover,
      type: raw.type,
    });
  }

  return cases.sort((a, b) => a.order - b.order);
}
