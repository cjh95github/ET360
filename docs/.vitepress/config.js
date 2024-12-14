import path from 'path'
import { defineConfig } from 'vitepress'
const sidebars = await import('./sidebars.json')

export default defineConfig({
  title: 'Chery-Design',
  titleTemplate: '通用组件库',
  description: 'A VitePress site',
  lang: 'en-US',
  srcDir: './packages',
  base: '/docs',
  docFooter: {
    prev: false,
    next: false
  },
  themeConfig: {
    logo: '/logo/light.svg',
    // logo: {
    //   light: './public/logo/light.png',
    //   dark: './public//logo/dark.png',
    //   alt: ''
    // },
    sidebar: [...sidebars.list],
    search: {
      provider: 'local'
    }
  },
  vite: {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '../../src') // 示例别名配置
      }
    }
  }
})
