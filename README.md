# 妄言工作室官网

妄言工作室（WynnZheng Studio）业务官网源码：服务介绍、作品案例、合作流程与联系方式，单页静态站点。

线上：`https://web.wynnzheng.icu`

## 特性

- Astro 7 静态导出，纯静态部署，无需服务器常驻 Node
- 单页信息架构：首屏、关于、作品、服务、流程、合作、FAQ
- 作品集详情页，案例由配置文件驱动，便于持续更新
- GSAP + Lenis 滚动与卡片动效，支持系统「减弱动效」偏好
- 响应式布局：桌面扇形作品卡，移动端横向滑动作品轨

## 环境要求

- Node.js ≥ 22.12

## 快速开始

```bash
git clone <你的仓库地址>
cd wynnzheng-web
npm install
npm run dev
```

终端会提示本地地址，一般为 `http://localhost:4321`。

## 构建与预览

```bash
npm run build
```

构建产物在 `dist/` 目录。将 **`dist/` 内的文件**上传到 Web 服务器或静态托管根目录即可上线。

预览生产构建：

```bash
npm run preview
```

## Windows 便捷脚本

脚本在 `scripts/` 目录（可选使用便携 Node，路径见 `scripts/start-dev.ps1`）：

| 脚本 | 作用 |
|------|------|
| `scripts/start-dev.bat` | 安装依赖并启动开发服务器 |
| `scripts/preview-dist.bat` | 构建后本地预览 `dist/` |
| `scripts/打包.bat` | 一键构建，可选打 zip 便于上传 |

PowerShell 若提示无法运行 `npm.ps1`，可改用 `npm.cmd run dev`，或直接双击 `scripts/start-dev.bat`。

## 技术栈

- Astro 7
- TypeScript
- GSAP
- Lenis

## 项目说明

本仓库为工作室官网，与个人全栈站 `nashida-space`（线上 `wynnzheng.icu`）独立维护；个站在本站作品区作为案例展示，业务与数据互不影响。

日常改文案、案例、动效与部署细节见仓库内 `docs/` 目录文档。
