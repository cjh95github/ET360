import DefaultTheme from 'vitepress/theme'
import CustomLayout from './components/CustomLayout.vue'
import CustomNavbar from './components/Navbar.vue'
import './styles/index.css'
import './styles/miSans-Regular.css'
import './styles/miSans-Bold.css'
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'

export default {
  ...DefaultTheme,
  enhanceApp({ app, router, siteData, isServer }) {
    // Override the default Navbar component
    if (typeof window !== 'undefined') {
      window.addEventListener('load', () => {
        const logo = document.querySelector('.VPNavBarTitle a')
        if (logo) {
          logo.setAttribute('target', '_self')
          logo.setAttribute('href', location.origin)
        }
      })
      // 获取侧边栏高度，以增加侧边栏的折叠/展开动画
      setTimeout(() => {
        const items = Array.from(document.querySelectorAll('.VPSidebarItem .items'))
        items.forEach((item) => {
          item.style.height = item.clientHeight + 'px'
        })
      }, 400)
    }
    app.component('CustomLayout', CustomLayout)
    app.component('Navbar', CustomNavbar)
    app.use(Antd)
  }
}
