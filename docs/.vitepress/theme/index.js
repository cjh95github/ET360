import DefaultTheme from 'vitepress/theme'
import CustomLayout from './components/CustomLayout.vue'
import CustomNavbar from './components/Navbar.vue'
import './styles/index.css'
export default {
  ...DefaultTheme,
  enhanceApp({ app, router, siteData, isServer }) {
    // Override the default Navbar component
    app.component('CustomLayout', CustomLayout)
    app.component('Navbar', CustomNavbar)
  }
}
