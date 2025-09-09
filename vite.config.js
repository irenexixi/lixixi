import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { plugin as mdPlugin } from 'vite-plugin-markdown';
import { fileURLToPath, URL } from 'node:url';

// https://vite.dev/config/
export default defineConfig({
  // 设置部署的基础路径
  base: '/',
  plugins: [
    vue(),
    mdPlugin({
      mode: ['html'],
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // 确保markdown文件可以被正确加载
  assetsInclude: ['**/*.md'],
});
