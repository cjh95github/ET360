import MyButton from './lib/components/Button/index.vue'

const components = {
  MyButton
}

const install = (app) => {
  Object.keys(components).forEach(key => {
    app.component(key, components[key])
  })
}

// 导出单个组件
export { MyButton }

// 导出插件安装方式
export default {
  install,
  ...components
}