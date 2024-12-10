import Antd from 'ant-design-vue'
export * from 'ant-design-vue'
import NewConfig from './NewConfig.vue'
const install = (app) =>{
  app.component('NewConfig',NewConfig)
  return app
}
const myPlugin = {
  install
}
export {
  Antd,
  myPlugin
}