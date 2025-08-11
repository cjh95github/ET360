/*
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-05-08 09:33:26
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-05-09 14:42:36
 * @Description: 
 */
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ThemeConfigPage from '../views/themeConfigPage/index.vue'
import uploadPage from '../views/uploadPage/index.vue'
import skinTest from '../views/test.vue'
import unityCar from '../views/3DCar/index.vue'
import { customRouteList } from './customRouteList'
const routes = [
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
    path: '/tokenPage',
    name: 'tokenPage',
    component: () => import('@/views/tokenPage/index.vue')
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
  },
  {
    path: '/3DCar',
    name: '3DCar',
    component: unityCar
  },
  {
    path: '/requirementPage',
    name: 'requirementPage',
    component: () => import('../views/requirementPage/index.vue')
  },
]
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...routes,
    ...customRouteList
  ]
})

export default router
