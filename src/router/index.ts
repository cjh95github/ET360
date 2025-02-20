import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ThemeConfigPage from '../views/themeConfigPage/index.vue'
import uploadPage from '../views/uploadPage/index.vue'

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
