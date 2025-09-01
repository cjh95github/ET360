import { defineConfig } from 'vite'
import { resolve } from 'path'
import vue from '@vitejs/plugin-vue'
import replace from '@rollup/plugin-replace'
import { extname } from 'path'
export default defineConfig({
  build: {
    outDir: 'sdkDist',
    define: {
      'process.env.NODE_ENV': JSON.stringify('production')
    },

    publicDir: false,
    lib: {
      entry: resolve(__dirname, './chery-questionnaire-sdk.js'),
      name: 'FuseQuestionnaireSDK',
      fileName: (format) => `fuseQuestionnaireSdk-${format}.js`,
      formats: ['umd']
    },
    rollupOptions: {
      // external: ['vue'],
      output: {
        assetFileNames: ({ name }) => {
          console.log(name, 'val')
          if (extname(name) === '.css') {
            return 'fuseQuestionnaireSdk.css'
          } else {
            return name
          }
        }
      }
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
