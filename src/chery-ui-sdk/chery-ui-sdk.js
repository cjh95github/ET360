import { createApp } from 'vue';
import ModalComponent from './CheryUiModalComponent.vue';
import dispatchEventStorage from './watchLocalStorage.js'
function initSDK(cb) {
  const mountDiv = document.createElement('div');
  mountDiv.classList.add('fuse-theme-editor-sdk-container');
  document.body.appendChild(mountDiv);

  // 使用createApp创建Vue应用实例并挂载组件
  const app = createApp(ModalComponent);
  app.use(dispatchEventStorage).mount(mountDiv);
  window.addEventListener('setItemEvent',function(e){
    console.log('staorgechange...',e)
    if(e.key === 'fuseDesignThemeConfig') {
      cb && cb({token:JSON.parse(e.newValue)});
    }
  })
}

// 暴露初始化函数，方便外部调用
export {
  initSDK
};
