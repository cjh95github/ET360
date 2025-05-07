import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ThemeConfigPage from '../views/themeConfigPage/index.vue'
import uploadPage from '../views/uploadPage/index.vue'
import skinTest from '../views/test.vue'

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
    },
    {
      path: '/skinTest',
      name: 'skinTest2',
      component: skinTest
    },
    {
      path: '/animationTest',
      name: 'skinTest',
      component: () => import('../views/exeedAnimation.vue')
    }
  ]
})

export default router
