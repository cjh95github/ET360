import MyButton from './lib/components/Button/index.vue'
import BouncedArrows from './lib/components/BouncedArrows/index.vue'

const components = {
  MyButton,
  BouncedArrows
}

const install = (app) => {
  Object.keys(components).forEach(key => {
    app.component(key, components[key])
  })
}

// 导出单个组件
export { MyButton,BouncedArrows }

// 导出插件安装方式
export default {
  install,
  ...components
}