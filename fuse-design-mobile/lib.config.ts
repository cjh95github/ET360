import { defineConfig } from 'vite'
import { resolve } from 'path'
import vue from '@vitejs/plugin-vue'
export default defineConfig({
  build: {
    outDir: 'dist',
    lib: {
      entry: resolve(__dirname, './index.js'),
      name: 'test-vue-component',
      fileName: (format) => `fuse-design-mobile-${format}.js`
    },
    rollupOptions: {
      external: ['vue', 'vant'],
      output: {
        globals: {
          vue: 'Vue',
          vant: 'FuseDM'
        }
      }
    }
  },
  plugins: [
    vue({
      include: [/\.vue$/]
    })
  ]
})
