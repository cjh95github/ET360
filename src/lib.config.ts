import {defineConfig} from 'vite'
import {resolve} from 'path'
import vue from '@vitejs/plugin-vue'
export default defineConfig({
  build:{
    outDir:'dist',
    lib:{
      entry:resolve(__dirname,'./index.js'),
      name:'test-vue-component',
      fileName:(format => `test-vue-component-${format}.js`)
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
  })]
})