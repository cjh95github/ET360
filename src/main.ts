import './assets/main.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
// import '@/assets/style.css'
// import Fused from '@design-middle-center/fused-design-vue'
import Fused, { ConfigProvider } from '../fused-design-vue/index.js'
import App from './App.vue'
import router from './router'
const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(Fused)
app.mount('#app')
app.use(ConfigProvider);
app.config.globalProperties.$config = {
  colorPrimary: '#ff00ff',
};
