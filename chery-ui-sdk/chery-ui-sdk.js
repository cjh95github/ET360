import { createApp } from 'vue'
import ModalComponent from './CheryUiModalComponent.vue'
import dispatchEventStorage from './watchLocalStorage.js'
let modalApp = null
function initSDK(cb, options = { top: '15%' }) {
  const mountDiv = document.createElement('div')
  mountDiv.classList.add('fuse-theme-editor-sdk-container')

  if (options.domElement) {
    const parent = document.querySelector(options.domElement)
    parent?.prepend(mountDiv)
  } else {
    document.body.appendChild(mountDiv)
  }
  // 使用createApp创建Vue应用实例并挂载组件
  const app = createApp(ModalComponent, { options })
  modalApp = app.use(dispatchEventStorage).mount(mountDiv)
  const configObj = JSON.parse(localStorage.getItem('fuseDesignThemeConfig')) || null
  cb && cb({ token: configObj }, true)
  window.addEventListener('setItemEvent', function (e) {
    console.log('staorgechange...', e)
    if (e.key === 'fuseDesignThemeConfig') {
      cb && cb({ token: JSON.parse(e.newValue) }, false)
    }
  })
}
function changeLocale(locale) { 
  console.log(locale, '获取传入的值===========')
  modalApp.setLocaleFun(locale)
}
// 将 initSDK 挂载到 window.themeSDK 对象上
window.FuseThemeSDK = {
  initSDK,
  changeLocale,
}
// 暴露初始化函数，方便外部调用
export { initSDK, changeLocale }
