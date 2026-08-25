## Development

本地开发与构建见 [开发指南.md](./开发指南.md)。快速命令：

```bash
npm install
npm run dev
```

Windows 可双击 `scripts/start-dev.bat`，或使用个站目录下的便携 Node（见 `scripts/start-dev.ps1`）。

可选：Astro 后台模式（若环境支持）：

```bash
astro dev --background
```

管理：`astro dev stop`、`astro dev status`、`astro dev logs`。

## Documentation

文档索引：[README.md](./README.md)

作品集执行计划：[作品集模块优化方案.md](./作品集模块优化方案.md)（V6，以 Astro + `public/cases/` 为准）

作品卡组件为 `WorkMini.astro`（非 WorkCard）。

Full Astro documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
