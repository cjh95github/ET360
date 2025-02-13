import { createRouter, createWebHistory } from 'vue-router'
import isMobile from '../utils/isMobile.js'
import HomeViewPC from '../views/HomeView.vue'
import HomeViewMobile from '../views/HomeViewMobile.vue'
import ThemeConfigPage from '../views/themeConfigPage/index.vue'
import uploadPage from '../views/uploadPage/index.vue'

const HomeView = isMobile() ? HomeViewMobile : HomeViewPC
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/themeConfigPage',
      name: 'themeConfigPage',
      component: ThemeConfigPage
    },
    {
      path: '/uploadPage',
      name: 'uploadPage',
      component: uploadPage
    }
  ]
})

export default router
