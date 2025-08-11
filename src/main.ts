import './assets/main.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
// import '@/assets/style.css'
// import Fused from '@design-middle-center/fuse-design-vue'
import Fused from '../fuse-design-vue/index.js'
import App from './App.vue'
import router from './router'
import WebTracing from '@design-middle-center/web-tracing-vue'
import { notification } from '../fuse-design-vue/index.js'
import FusedBusiness from '../fuse-design-business/index.js'
const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(Fused)
app.use(FusedBusiness)
app.mount('#app')
