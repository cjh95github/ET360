import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import {Antd, myPlugin} from '@/assets/test-vue-component-es.js'
// import {Button, ConfigProvider } from './index.js'
import App from './App.vue'
import router from './router'
debugger
const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(Antd)
app.use(myPlugin)
app.mount('#app')
