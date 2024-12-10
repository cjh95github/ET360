import {defineConfig} from 'vite'
import {resolve} from 'path'
import vue from '@vitejs/plugin-vue'
export default defineConfig({
  build:{
    outDir:'sdkDist',
    define:{
      'process.env.NODE_ENV': '"production"'
    },
    lib:{
      entry:resolve(__dirname,'./chery-ui-sdk.js'),
      name:'CheryUiSDK',
      fileName:(format => `chery-ui-sdk-${format}.js`)
    },
    rollupOptions:{
      external:['vue'],
      output:{
        globals:{
          vue:'Vue'
        }
      }
    }
  },
  plugins:[vue({
    include:[/\.vue$/]
  })],
  css: {
    extract: false
  }
})