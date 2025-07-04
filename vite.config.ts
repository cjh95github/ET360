import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import replace from '@rollup/plugin-replace'
export default ({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  console.log('current-mode:', mode)
  return defineConfig({
    plugins: [
      vue(),
      vueJsx(),
      replace({
        preventAssign: true,
        values: {
          __PLUS__: '+'
        }
      })
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    server: {
      proxy: {
        // 代理所有以 /api 开头的请求
        '/api': {
          target: 'http://106.15.106.115:7001/', // 测试环境的 API 地址
          changeOrigin: true, // 允许跨域
          secure: false,
          configure: (proxy, options) => {
            proxy.on('proxyReq', function (proxyReq, req, res, options) {
              proxyReq.setHeader('qwe', 'fffff')
            })
          },
          bypass(req, res, options) {
            const proxyURL = options.target + options.rewrite(req.url)
            console.log('proxyURL', proxyURL)
            req.headers['x-req-proxyURL'] = proxyURL // 设置未生效
            res.setHeader('x-req-proxyURL', proxyURL) // 设置响应头可以看到
          },
          rewrite: (path) => {
            console.log(path, 'path')
            return path
          } // 可选：重写路径，去掉 /api 前缀
        }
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
