import { createApp } from 'vue'
import dispatchEventStorage from './watchLocalStorage.js'

// 这里统一注册可用组件
import QuestionnaireComponent from './CheryQuestionnaireComponent.vue'
import ConfigQuestionnaireComponent from './CheryConfigQuestionnaire.vue'

// 组件映射表
const componentMap = {
  Questionnaire: QuestionnaireComponent,
  ConfigQuestionnaire: ConfigQuestionnaireComponent
}

// 保存挂载实例
const apps = {}

/**
 * 初始化 SDK 组件
 * @param {String} componentKey 组件名称（在 componentMap 中注册的 key）
 * @param {Function} cb 回调
 * @param {Object} options 组件配置
 */
function initSDK(componentKey, cb, options = { top: '15%' }) {
  if (!componentKey || !componentMap[componentKey]) {
    throw new Error(`组件 "${componentKey}" 未注册，请在 componentMap 中添加`)
  }

  // 创建挂载容器
  const mountDiv = document.createElement('div')
  mountDiv.classList.add(`fuse-Questionnaire-sdk-container-${componentKey}`)

  if (options.domElement) {
    console.log(options.domElement, 'options.domElement========');
    const parent = document.querySelector(options.domElement)
    parent?.prepend(mountDiv)
  } else {
    document.body.appendChild(mountDiv)
  }

  // 创建 Vue 应用
  const Component = componentMap[componentKey]
  const app = createApp(Component, { options })
  const instance = app.use(dispatchEventStorage).mount(mountDiv)

  // 存储引用
  apps[name] = { app, instance, mountDiv }

  // 初始化回调
  const configObj = JSON.parse(localStorage.getItem('fuseDesignThemeConfig')) || null
  cb && cb({ token: configObj }, true)

  // 监听 storage 变化
  window.addEventListener('setItemEvent', function (e) {
    if (e.key === 'fuseDesignThemeConfig') {
      cb && cb({ token: JSON.parse(e.newValue) }, false)
    }
  })

  return instance
}

/**
 * 切换语言（指定组件实例）
 */
function changeLocale(name, locale) {
  const appData = apps[name]
  if (appData?.instance?.setLocaleFun) {
    appData.instance.setLocaleFun(locale)
  }
}

/**
 * 卸载组件实例
 */
function destroySDK(name) {
  const appData = apps[name]
  if (appData) {
    appData.app.unmount()
    appData.mountDiv.remove()
    delete apps[name]
  }
}

// 暴露到全局
window.FuseQuestionnaireSDK = {
  initSDK,
  changeLocale,
  destroySDK
}
// 暴露初始化函数，方便外部调用
export { initSDK, changeLocale, destroySDK }
