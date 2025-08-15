import businessCompPageTest from '../views/businessCompPage/test.vue'
import businessCompPage from '../views/businessCompPage/index.vue'
import compReuseOverviewPage from '../views/compReuseOverviewPage/index.vue'
import compReuseOverviewPageTest from '../views/compReuseOverviewPage/test.vue'
const isDev = process.env.NODE_ENV === 'development'
let customRouteList = []
if (isDev) {
  customRouteList = [
    {
      path: '/businessCompTest',
      name: 'businessCompTest',
      component: businessCompPageTest
    },
    {
      path: '/businessComp',
      name: 'businessComp',
      component: businessCompPage
    },
    {
      path: '/compReuseOverview',
      name: 'compReuseOverview',
      component: compReuseOverviewPage
    },
    {
      path: '/compReuseOverviewTest',
      name: 'compReuseOverviewTest',
      component: compReuseOverviewPageTest
    }
  ]
} else {
  customRouteList = [
    {
      path: '/businessComp',
      name: 'businessComp',
      component: businessCompPage
    },
    {
      path: '/compReuseOverview',
      name: 'compReuseOverview',
      component: compReuseOverviewPage
    }
  ]
}
export { customRouteList }
