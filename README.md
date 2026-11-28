# Vue 3 + TypeScript + Vite

This template should help get you started developing with Vue 3 and TypeScript in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about the recommended Project Setup and IDE Support in the [Vue Docs TypeScript Guide](https://vuejs.org/guide/typescript/overview.html#project-setup).

## GitHub Pages 部署

推送到 `master`（或在 Actions 里手动运行）后，`.github/workflows/deploy-pages.yml` 会自动构建并发布到
<https://manyrices.github.io/naive-admin/>。

- 构建命令：`npm run build:pages`，读取 [.env.ghpages](.env.ghpages)：
  - `VITE_BASE=/naive-admin/`：项目站点子路径，决定静态资源与路由的公共前缀
  - `VITE_ENABLE_MOCK=true`：静态托管没有后端，构建产物内置 mock 数据
- CI 会把 `dist/index.html` 复制为 `dist/404.html`，让 history 路由的深层链接可用；
  同时生成 `.nojekyll`，避免 Jekyll 处理产物。
- 仓库需在 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**（仅首次配置）。

普通 `npm run build` 不受影响：`base` 为 `/`，且不包含 mock。

本地预览 Pages 构建：

```bash
npm run build:pages
npx vite preview --port 4173   # 打开 http://localhost:4173/naive-admin/
```
