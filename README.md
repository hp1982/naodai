# Naodai App 脚手架

基于 [Electron Forge](https://www.electronforge.io/) 的 `vite-typescript` 模板搭建的桌面应用脚手架，已集成：

- **React 19**（`@vitejs/plugin-react`，支持 Fast Refresh / HMR）
- **Tailwind CSS v4**（通过 `@tailwindcss/postcss` 接入，原因见下文）
- **shadcn/ui**（Radix 组件库 + nova 风格，组件放在 `src/components/ui/`）

## 快速开始

```bash
npm install        # 安装依赖
npm start          # 启动开发模式（Electron + Vite dev server）
npm run package    # 打包为可分发应用目录（out/）
npm run make       # 生成安装包/归档（Squirrel、zip 等）
```

质量检查：

```bash
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
```

## 项目结构

```text
.
├── forge.config.ts          # Electron Forge 配置（Vite 插件、makers、fuses）
├── vite.main.config.ts      # 主进程构建配置
├── vite.preload.config.ts   # preload 构建配置
├── vite.renderer.config.ts  # 渲染进程构建配置（React + Tailwind + @/ 别名）
├── vite.config.ts           # 仅用于 shadcn CLI 的框架检测，可独立运行 vite dev
├── components.json          # shadcn/ui 配置
├── index.html               # 渲染进程入口 HTML
└── src
    ├── main.ts              # Electron 主进程
    ├── preload.ts           # preload 脚本
    ├── renderer.tsx         # React 挂载入口
    ├── App.tsx              # 示例页面（演示 shadcn/ui 组件）
    ├── index.css            # Tailwind v4 入口 + shadcn 主题变量
    ├── components/ui/       # shadcn/ui 组件（button、card、badge、input 等）
    └── lib/utils.ts         # cn() 工具函数
```

## 使用 shadcn/ui 添加组件

```bash
npx shadcn@latest add button card dialog table
```

组件生成在 `src/components/ui/`，通过 `@/components/ui/xxx` 引入，主题色在 `src/index.css` 中通过 CSS 变量（`--background`、`--primary` 等）统一配置。

## 集成说明

### Tailwind v4 为什么用 PostCSS 插件

Electron Forge 的 `plugin-vite` 使用 CJS `require` 加载 Vite 配置文件，而 `@tailwindcss/vite` 是 ESM-only 包，直接使用会报
`"resolved to an ESM file. ESM file cannot be loaded by require"`。因此这里使用官方提供的
[`@tailwindcss/postcss`](https://tailwindcss.com/docs/installation/using-postcss) 插件，效果一致且兼容 Forge。

### `@/` 路径别名

别名在 `tsconfig.json`（`paths`）和两个 Vite 配置（`resolve.alias`）中同时配置，确保 TypeScript、ESLint（
`eslint-import-resolver-typescript`）与 Vite 构建三处一致。

### `vite.config.ts` 的作用

shadcn CLI 只识别根目录的 `vite.config.*`，而 Forge 模板用的是 `vite.renderer.config.ts`，所以保留了一个内容与渲染进程
配置一致的根配置文件供 CLI 检测，同时也支持独立运行 `vite dev/build`。Electron Forge 实际构建不会使用它。
