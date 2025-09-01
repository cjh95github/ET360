import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
export default ({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  console.log('current-mode:', mode)
  return defineConfig({
    plugins: [vue(),vueJsx()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    server: {
      proxy: {
        // 代理所有以 /api 开头的请求
        '/api': {
          target: 'https://superstar.mychery.com:6443', // 目标 API 地址
          changeOrigin: true, // 允许跨域
          secure: true, // 允许代理到自签名 HTTPS
          rewrite: (path) => path.replace(/^\/api/, '') // 重写路径，去掉 /api 前缀
        },
        // '/api/lib-stats': {
        //   target: 'https://superstar.mychery.com:6443/',
        //   changeOrigin: true,
        //   bypass(req, res, options) {
        //     const proxyURL = options.target
        //     console.log('proxyURL', proxyURL)
        //     req.headers['x-req-proxyURL'] = proxyURL // 设置未生效
        //     res.setHeader('x-req-proxyURL', proxyURL) // 设置响应头可以看到
        //   },
        //   // rewrite: (path) => path.replace(/^\/api/, '')
        // },
        // '/api/lib-stats': {
        //   target: 'https://superstar.mychery.com:6443',
        //   changeOrigin: true, // 是否修改请求头中的 Origin 字段
        //   // rewrite: (path) => path.replace(/^\/lib-stats/, ''),
        // },
      }
    },
    assetsInclude: ['**/*.png', '**/*.jpg', '**/*.jpeg', '**/*.gif', '**/*.svg', '**/*.webp'],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules') || id.includes('pnpm')) {
              const array = id.toString().split('node_modules/')
              return array[array.length - 1].split('/')[0].toString()
            }
          }
        }
      }
    }
  })
}
