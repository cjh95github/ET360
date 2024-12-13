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
    logo: './assets/logo/light.svg',
    // logo: {
    //   light: './assets/logo/light.png',
    //   dark: './assets//logo/dark.png',
    //   alt: ''
    // },
    sidebar: [...sidebars.list],
    search: {
      provider: 'local'
    }
  }
})
