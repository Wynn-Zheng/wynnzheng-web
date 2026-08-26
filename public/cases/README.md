# 案例文件夹说明

每个案例一个子文件夹，**新增案例 = 新建文件夹**，无需改代码。构建时由 `src/utils/cases.ts` 的 `getCases()` 自动读取，按 `order` 排序后展示在首页 **「作品」** 区块。

**字段说明与案例结构见本文下方各节。** 作品集路线图与待办见本地 `_private/作品集模块优化方案.md`（不上传 git）。

## 结构

```
public/cases/
  你的项目文件夹名/          ← 文件夹名 = slug（如 personal-site）
    case.json                ← 必填，文案与配置
    cover.png                ← 强烈建议，列表封面截图
    highlight-1.png          ← 可选，V6 Phase 1 详情页用
```

文件夹名只用英文、数字、连字符（如 `my-shop-web`）。未来详情页路径为 `/portfolio/{slug}`。

---

## case.json 字段（当前代码已实现）

| 字段 | 必填 | 说明 |
|------|------|------|
| `title` | 是 | 项目标题 |
| `summary` | 是 | 2～4 行：做什么、解决什么问题、亮点 |
| `tags` | 建议 | 技术或能力标签，数组 |
| `url` | 可选 | 在线访问地址，有则显示「访问站点」按钮 |
| `order` | 建议 | 排序数字，越小越靠前 |
| `type` | 可选 | 如「自研作品」「客户项目」「场景演示」 |
| `cover` | 可选 | 封面文件名，默认 `cover.png` |
| `subtitle` | 可选 | 一句话商业价值，显示在标题下 |
| `useCases` | 建议 | 适用场景标签，列表页优先展示 |
| `hasDetailPage` | 可选 | `true` 时显示「查看详情」并生成 `/portfolio/{slug}` |

## V6 详情页扩展字段（Phase 1，已实现读取）

| 字段 | 用途 |
|------|------|
| `githubUrl` | 详情页 GitHub 链接 |
| `duration` / `role` / `deliverable` | 项目概览四格 |
| `background` | 背景与目标 |
| `useCaseTable` | 适用场景表格 `[{ need, proves }]` |
| `highlights` | 核心亮点 `[{ title, feature, tech, benefit, image? }]` |
| `challenges` | 关键难题 `[{ problem, solution }]` |
| `trust` | `{ consoleWatermark?, lighthouse? }` |
| `priceHint` / `lastUpdated` | 转化区参考价、页头更新日期 |

仅 `hasDetailPage: true` 的案例会生成详情页。亮点图 `image` 为可选文件名，不存在则只显示文字。

---

## 示例（当前可用）

```json
{
  "title": "妄言的小站 · 虚空终端",
  "type": "自研作品",
  "summary": "个人全栈站：博客、云盘、实验室与管理后台。前后端分离，含登录、文件与内容审核等完整能力，可在线访问体验。",
  "url": "https://wynnzheng.icu",
  "tags": ["Vue 3", "NestJS", "PostgreSQL", "云盘", "内容审核"],
  "order": 1,
  "cover": "cover.png"
}
```

没有 `cover.png` 时，页面上会显示「截图待补充」——**上线前应补齐**。详情亮点若在 JSON 里写了 `image`，请把对应文件放进同一案例文件夹，否则只显示文字。

---

## 封面图建议

- 比例：16:10 或 16:9 横图（页面 CSS 为 16:10）
- 宽度：1200px 左右即可，建议 WebP 或压缩 PNG
- 内容：浏览器整页截图或关键界面拼图
- `alt` 文案：描述性，如「虚空终端博客列表页截图」

改完后本地 `npm run dev` 或重新构建即可看到新案例。

**手机端**：首页 Hero **不展示**代表作卡（与作品区重复）；作品区为横向滑动。桌面端 Hero 仍显示代表作。

---

## 与 V5 计划差异

| V5 | 当前代码 | V6 处置 |
|----|----------|---------|
| `src/data/portfolio.ts` | `public/cases/*/case.json` | 不迁移，扩展 json |
| 5 个项目同时维护 | 2 个案例 | 渐进增加 |
| 附录 React+MySQL | case.json 为 Vue+NestJS+PG | **以 case.json 为准** |
| 详情页未做 | `/portfolio/[slug]` 已上线 | Phase 1 ✅ |
