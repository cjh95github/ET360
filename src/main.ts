import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
// import Antd from 'ant-design-vue'
import '@/assets/style.css'
// import { myPlugin, Antd } from '@/assets/test-vue-component-es.js'
//  import { myPlugin, Antd } from '@design-middle-center/fused-design-vue'
import Fused from '@/fused-design-vue/index.js'
// import {Button, ConfigProvider } from './index.js'
import App from './App.vue'
import router from './router'
const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(Fused)
app.mount('#app')
