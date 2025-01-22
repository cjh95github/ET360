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
  rewrites: {
    '/developDoc/index.md': '/index.md'
  },

  // theme: './theme/index.js',
  themeConfig: {
    siteTitle: false,
    prev: false,
    next: false,
    outline: {
      label: '页面导航'
    },
    logo: { light: '/logo.svg', dark: '/logo-dark.svg', alt: 'ssss', link: '/developDoc' },
    // logo: {
    //   light: './public/logo/light.png',
    //   dark: './public//logo/dark.png',
    //   alt: ''
    // },
    nav: [
      { text: '设计', link: `/designDoc/`, activeMatch: '/designDoc/' },
      { text: '研发', link: '/developDoc/', activeMatch: '/developDoc/' },
      { text: 'Fuse平台', link: hostUrl, target: '_self' }
    ],
    sidebar: sidebars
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
        '@': path.resolve(__dirname, '../../src'),
        '%': path.resolve(__dirname, '../../fuse-design-vue/index.js')
      }
    }
  }
})
