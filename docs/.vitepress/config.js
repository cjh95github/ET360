import path from 'path'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitepress'

const sidebars = await import('./sidebars.json')

export default defineConfig(({ mode }) => {
  console.log('mode:::', process.env.VP_MODE)
  return {
    title: 'Fuse Design',
    titleTemplate: '通用组件库',
    description: 'Fuse Design通用组件库',
    head: [['link', { rel: 'icon', href: '/favicon.ico' }]],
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
        label: '页面导航',
        level: [2, 3, 4] // 显示 h2、h3 和 h4
      },
      logo: {
        light: '/Fuse-Design-logo-black.png',
        dark: '/Fuse-Design-logo-white.png',
        alt: 'ssss',
        link: '/developDoc'
      },
      // logo: {
      //   light: './public/logo/light.png',
      //   dark: './public//logo/dark.png',
      //   alt: ''
      // },
      nav: [
        // { text: '设计', link: `/designDoc/`, activeMatch: '/designDoc/' },
        {
          component: 'DesignDoc'
        },
        // { text: 'PC端规范', link: '/designDoc/', activeMatch: '/designDoc/' },
        // { text: '移动端规范', link: '/mobileDoc/', activeMatch: '/mobileDoc/' },
        // { text: '大屏规范', link: '/screenDoc/', activeMatch: '/screenDoc/' },
        // { text: '研发组件', link: '/developDoc/', activeMatch: '/developDoc/' },
        { text: '工具资源', link: '/resourceDoc/resource', activeMatch: '/resourceDoc/' },
        // { text: ' ', link: hostUrl, target: '_self' },
        {
          component: 'CustomNav'
        }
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
        alias: [
          {
            find: path.resolve(__dirname, '../../src'),
            replacement: '@'
          },
          {
            find: path.resolve(__dirname, '../../fuse-design-vue/index.js'),
            replacement: '%'
          },
          // {
          //   find: /^.*\/VPDocAside\.vue$/,
          //   replacement: fileURLToPath(
          //     new URL('./theme/components/layout.vue', import.meta.url)
          //   )
          // }
        ]
      }
    }
  }
})
