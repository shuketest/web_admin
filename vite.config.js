import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue' // 如果你是 Vue3 用 
import vueDevTools from 'vite-plugin-vue-devtools'
import WindiCSS from 'vite-plugin-windicss'

// https://vite.dev/config/
export default defineConfig({
  // 关闭 Vue 生产环境 hydration 警告
  define: {
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false,
  },

  plugins: [
    vue(),
    vueDevTools(),
    WindiCSS(),
  ],

  // 路径别名
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },

  // 开发服务器（合并重复配置）
  server: {
    host: '0.0.0.0',
    port: 5173,
    open: false,

    // 开发环境禁用强缓存，解决 304 频繁请求
    headers: {
      'Cache-Control': 'no-store',
    },

    // 接口代理（支持 WebSocket / SSE 流式接口）
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true,
        ws: true, // ✅ 关键：支持 WebSocket / 流式 AI
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },

  // 依赖预构建：提升启动速度，减少重复请求
  optimizeDeps: {
    include: [
      'axios',
      'element-plus',
      'vue-router',
      'pinia',
    ],
  },
})