import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/postcss';

// https://vitejs.dev/config
// 注意：Electron Forge 的 plugin-vite 通过 CJS require 加载本配置，
// 因此 Tailwind v4 使用 PostCSS 插件接入（@tailwindcss/vite 是 ESM-only）。
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(process.cwd(), 'src'),
    },
  },
  css: {
    postcss: {
      plugins: [tailwindcss()],
    },
  },
});
