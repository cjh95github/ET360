import { default as Fused } from 'vant'
export * from 'vant'
export * from './lib/index.js'
export * from '@vant/area-data'
import * as components from './lib/index.js'
export { themeVars, themeVarsDark, themeVarsLight } from './lib/FuseDMThemeConfig/themes.js'

const install = (app) => {
  // 遍历 components 对象，注册每个组件
  Object.keys(components).forEach((key) => {
    app.component(key, components[key])
  })
  return app
}
const antdInstall = Fused.install
let newInstall = function (app) {
  //将antd基础组件和业务组件的注册合并
  antdInstall(app)
  install(app)
}
Fused.install = newInstall

export default Fused
