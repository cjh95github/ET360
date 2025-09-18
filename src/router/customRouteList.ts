import businessCompPageTest from '../views/businessCompPage/test.vue'
import businessCompPage from '../views/businessCompPage/index.vue'
import compReuseOverviewPage from '../views/compReuseOverviewPage/index.vue'
import compReuseOverviewPageTest from '../views/compReuseOverviewPage/test.vue'
import createQuestion from '../views/createQuestion/index.vue'
import buriedPointPage from '../views/buriedPointPage/index.vue'
import buriedPointPageTest from '../views/buriedPointPage/test.vue'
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
      path: '/createQuestion',
      name: 'createQuestion',
      component: createQuestion
    },
    {
      path: '/compReuseOverviewTest',
      name: 'compReuseOverviewTest',
      component: compReuseOverviewPageTest
    },
    {
      path: '/buriedPoint',
      name: 'buriedPoint',
      component: buriedPointPage
    },
    {
      path: '/buriedPointTest',
      name: 'buriedPointTest',
      component: buriedPointPageTest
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
    },
    {
      path: '/buriedPoint',
      name: 'buriedPoint',
      component: buriedPointPage
    },
    {
      path: '/createQuestion',
      name: 'createQuestion',
      component: createQuestion
    }
  ]
}
export { customRouteList }
