import type { CaseItem } from './cases';

/** 首页 Hero / 作品区迷你卡数据 */
export type WorkDeckCard = {
  title: string;
  subtitle?: string;
  type?: string;
  cover?: string;
  href?: string;
  useCases?: string[];
  placeholder: boolean;
  index: string;
};

/** Hero 代表作：最多 count 张真实案例，不足不补占位（有项目再加） */
export function buildFeaturedDeck(items: CaseItem[], count = 3): WorkDeckCard[] {
  return items.slice(0, count).map(toCard);
}

/** 作品区：全部真实案例（无案例时为空，不补占位） */
export function buildAllDeck(items: CaseItem[]): WorkDeckCard[] {
  return items.map(toCard);
}

function toCard(item: CaseItem, i: number): WorkDeckCard {
  return {
    title: item.title,
    subtitle: item.subtitle ?? item.type,
    type: item.type,
    cover: item.cover,
    href: item.hasDetailPage ? `/portfolio/${item.slug}` : item.url,
    useCases: item.useCases?.slice(0, 3),
    placeholder: false,
    index: String(i + 1).padStart(2, '0'),
  };
}
