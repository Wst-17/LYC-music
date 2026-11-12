import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
   server: {
      port: 8008, // 前端端口
    proxy: {
      // 直接把前缀写死为 '/api'，不要用变量
      '/api': {
        // 把后端地址写死
        target: 'http://localhost:8085', 
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '') 
        }
      }
    }
})
