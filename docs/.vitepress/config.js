import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Chery-Design',
  docFooter: {
    prev: false,
    next: false
  },
  titleTemplate: '通用组件库',
  themeConfig: {
    sidebar: [
      {
        // text: 'Guide',
        items: [
          { text: 'test', link: '/index' },
          { text: 'test2', link: '/test2' }
          // ...
        ]
      }
    ]
  },

  description: 'A VitePress site',
  // head: [['link', { rel: 'icon', href: '/favicon.ico' }]]
  lang: 'en-US',
  srcDir: './packages',
  base: '/vitePress/'
})
