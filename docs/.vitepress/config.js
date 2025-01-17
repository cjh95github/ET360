import path from 'path'
import { defineConfig } from 'vitepress'
const sidebars = await import('./sidebars.json')

const hostUrl = 'http://106.15.106.115/'
export default defineConfig({
  title: 'Fuse Design',
  titleTemplate: '通用组件库',
  description: 'A VitePress site',
  lang: 'en-US',
  srcDir: './packages',
  base: '/vitePress/',
  assetsInclude: ['**/*.png', '**/*.jpg'],

  // theme: './theme/index.js',
  themeConfig: {
    siteTitle: false,
    prev: false,
    next: false,
    outline: {
      label: '页面导航'
    },
    logo: '/logo.png',
    // logo: {
    //   light: './public/logo/light.png',
    //   dark: './public//logo/dark.png',
    //   alt: ''
    // },
    nav: [
      { text: '设计', link: `${hostUrl}vitePressDesignDoc/`, target: '_self' },
      { text: '研发', link: '/' }
    ],
    sidebar: [...sidebars.list],
    // socialLinks: [{ icon: 'github', link: 'https://github.com/vuejs/vitepress' }],
    search: {
      provider: 'local'
    }
  },
  // pages: [
  //   // 其他页面...
  //   {
  //     path: '/custom-page',
  //     component: 'custom-page.vue'
  //   }
  // ],
  vite: {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '../../src')
      }
    }
  }
})
