import { defineConfig } from 'vite'
import { resolve } from 'path'
import vue from '@vitejs/plugin-vue'
import replace from '@rollup/plugin-replace'
export default defineConfig({
  build: {
    outDir: 'sdkDist',
    define: {
      'process.env.NODE_ENV': JSON.stringify('production')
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
    }),
    replace({
      'process.env.NODE_ENV': JSON.stringify('production'),
      preventAssign: true
    })
  ],
  css: {
    extract: false
  }
})
