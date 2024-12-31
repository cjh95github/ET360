import Antd from 'ant-design-vue'
export * from 'ant-design-vue'
import NewConfig from './NewConfig.vue'
import * as components from './higherComponents';
const install = (app) =>{
  // 遍历 components 对象，注册每个组件
  Object.keys(components).forEach(key => {
    console.log(key,'ffff')
    app.component(key, components[key]);
    // todo i-tag
  });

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