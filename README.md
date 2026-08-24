# 妄言工作室官网

独立仓库，与个人站 `nashida-space`（`wynnzheng.icu`）分离。

- **品牌**：妄言工作室（WynnZheng Studio）
- **域名**：`https://web.wynnzheng.icu`
- **技术**：Astro 7（静态导出，服务器无需 PM2）

## 本地开发

需要 Node.js ≥ 22.12。可用本仓库脚本（会调用个站目录下的便携 Node）：

- 双击 **`start-dev.bat`**
- 或：`powershell -ExecutionPolicy Bypass -File .\start-dev.ps1`

也可手动：

```bash
npm install
npm run dev
```

若 PowerShell 报禁止运行 `npm.ps1`，请用 `npm.cmd run dev`，或直接双击 `start-dev.bat`。

预览生产构建：双击 **`preview-dist.bat`**（需先 `npm run build` 或由脚本自动构建）。

## 构建与部署

本地一键构建（Windows）：双击 **`打包.bat`**，或：

```bash
powershell -ExecutionPolicy Bypass -File .\pack-upload.ps1
```

产物在项目里的 **`dist/`**。把 `dist/` **里面的文件**上传到宝塔站点根目录即可（例如 `/www/wwwroot/web.wynnzheng.icu/`）。  
可选：`.\pack-upload.ps1 -Zip` 多打一个 zip，方便拖进宝塔解压。

服务器上**不用**再跑 Node / PM2；纯静态。

## 修改内容与案例

| 改什么 | 去哪改 |
|--------|--------|
| 邮箱、服务、合作说明、关于 | `src/data/site.ts` |
| **作品案例** | `public/cases/*/case.json`（非 site.ts） |

更完整的对照表见 **[docs/编辑指南.md](docs/编辑指南.md)**。

## 文档

| 文档 | 说明 |
|------|------|
| [docs/README.md](docs/README.md) | 文档索引（建议先看） |
| [docs/编辑指南.md](docs/编辑指南.md) | 改文案 / 案例 / 样式去哪改 |
| [docs/微信分享预览图说明.md](docs/微信分享预览图说明.md) | OG 图规格与更换方法 |
| [docs/待完善清单.md](docs/待完善清单.md) | 上线前 TODO |
| [docs/滚动动效方案.md](docs/滚动动效方案.md) | Lenis + GSAP 动效 |
| [docs/作品集模块优化方案.md](docs/作品集模块优化方案.md) | **作品集 V6 执行计划（主）** |
| [docs/作品集模块开发计划.md](docs/作品集模块开发计划.md) | V5 战略归档（技术部分已过时） |
| [public/cases/README.md](public/cases/README.md) | 案例文件夹与 case.json |

## 与个站关系

个站 `https://wynnzheng.icu` 作为「作品」案例外链展示；业务与数据库互不影响。
