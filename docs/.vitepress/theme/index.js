
import DefaultTheme from 'vitepress/theme'
import CustomLayout from './components/CustomLayout.vue'
import CustomNavbar from './components/Navbar.vue'
import DesignDoc from './components/DesignDoc.vue'
import './styles/index.css'
import './styles/miSans-Regular.css'
import './styles/miSans-Bold.css'
import Fused from '@design-middle-center/fuse-design-vue'

import FuseDM from '@design-middle-center/fuse-design-mobile'
import { Lazyload } from '@design-middle-center/fuse-design-mobile';
import '@design-middle-center/fuse-design-mobile/lib/index.css'
import '@design-middle-center/fuse-design-mobile/touchEmulator.js'

import '@design-middle-center/fuse-design-vue/style'
import CustomNav from './components/CustomNav.vue'

function detectOS() {
  const userAgent = navigator.userAgent
  if (!userAgent.includes('Mac')) {
    document.documentElement.classList.add('not-mac')
  }
}

export default {
  extends: DefaultTheme,
  enhanceApp({ app, router, siteData, isServer }) {
    app.component('CustomNav', CustomNav)
    // Override the default Navbar component
    if (typeof window !== 'undefined') {
      window.addEventListener('load', () => {
        detectOS()
        const logo = document.querySelector('.VPNavBarTitle a')

        if (logo) {
          logo.removeAttribute('href')
        }
        // 首页图标按钮
        // setTimeout(() => {
        //   const menuList = document.querySelector('.VPNavBarMenu.menu')
        //   if (!menuList) return
        //   const homeMenu = menuList.querySelectorAll('.VPLink.link')[2]
        //   const htmlStr = `
        //     <span class="home-icon">
        //       <img class="home-icon-black" src="/vitePress/web-home.png" style="height: 18px" />
        //       <img  class="home-icon-white" src="/vitePress/web_home_white.png" style="height: 18px" />
        //     </span>`
        //   homeMenu.innerHTML = htmlStr
        // }, 200)
      })
      // 获取侧边栏高度，以增加侧边栏的折叠/展开动画
      // setTimeout(() => {
      //   const items = Array.from(document.querySelectorAll('.VPSidebarItem > .items'))
      //   items.forEach((item) => {
      //     const subItems = item.querySelectorAll('.items')
      //     if (subItems.length > 0) {
      //       subItems.forEach((sitem) => {
      //         sitem.style.height = sitem.clientHeight + 'px'
      //       })
      //     } else {
      //       item.style.height = item.clientHeight + 'px'
      //     }
      //   })
      // }, 400)
    }
    app.component('CustomLayout', CustomLayout)
    app.component('Navbar', CustomNavbar)
    app.component('DesignDoc', DesignDoc)
    app.use(Fused)
    app.use(FuseDM)

    app.use(Lazyload, {
      lazyComponent: true,
    });
  }
}
