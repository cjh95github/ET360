import businessCompPageTest from '../views/businessCompPage/test.vue'
import businessCompPage from '../views/businessCompPage/index.vue'
const isDev = process.env.NODE_ENV === 'development'
let customRouteList = [];
if (isDev) {
  customRouteList =  [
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
  ]
}else{
  customRouteList = [
    {
      path: '/businessComp',
      name: 'businessComp',
      component: businessCompPage
    },
  ]
}
export  { customRouteList }
