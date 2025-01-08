import path from 'path'
import { defineConfig } from 'vitepress'
const sidebars = await import('./sidebars.json')

export default defineConfig({
  title: 'Fused-Design',
  titleTemplate: '通用组件库',
  description: 'A VitePress site',
  lang: 'en-US',
  srcDir: './packages',
  base: '/vitePress/',
  assetsInclude: ['**/*.png', '**/*.jpg'],
  // theme: './theme/index.js',
  docFooter: {
    prev: false,
    next: false
  },
  themeConfig: {
    outline: {
      label: '页面导航'
    },
    logo: '/.vitepress/public/logo/light.png',
    // logo: {
    //   light: './public/logo/light.png',
    //   dark: './public//logo/dark.png',
    //   alt: ''
    // },
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Baidu', link: 'https://www.baidu.com' }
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
