import { defineConfig } from 'vite'
import { resolve } from 'path'
import vue from '@vitejs/plugin-vue'
export default defineConfig({
  build: {
    outDir: 'sdkDist',
    define: {
      'process.env.NODE_ENV': '"production"'
    },
    publicDir: false,
    lib: {
      entry: resolve(__dirname, './chery-ui-sdk.js'),
      name: 'FuseThemeSDK',
      fileName: (format) => `chery-ui-sdk-${format}.js`,
      formats: ['umd']
    },
    rollupOptions: {
      // external: ['vue'],
      // output: {
      //   globals: {
      //     vue: 'Vue'
      //   }
      // }
    }
  },
  plugins: [
    vue({
      include: [/\.vue$/]
    })
  ],
  css: {
    extract: false
  }
})
