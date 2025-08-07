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
const app = createApp(App)

const sendEventType: any = {
  pv: '路由',
  error: '错误',
  performance: '资源',
  click: '点击',
  dwell: '页面卸载',
  intersection: '曝光采集'
}

app.use(WebTracing, {
  dsn: 'http://localhost:3352/trackweb',
  appName: 'fuse',
  debug: true,
  pv: true,
  performance: false,
  error: true,
  event: true,
  cacheMaxLength: 10,
  cacheWatingTime: 1000,

  // 查询埋点信息、清除埋点信息、获取埋点基础信息 不需要进行捕获
  ignoreRequest: [/getAllTracingList/, /cleanTracingList/, /getBaseInfo/, /getSourceMap/],

  // 发送埋点数据后，拉起弹窗提示用户已发送
  afterSendData(data) {
    const { sendType, success, params } = data
    const message = `
      <div class='event-pop'>
        <div class='warning-text'>打开控制台可查看更多详细信息</div>
        <div>发送是否成功: ${success}</div>
        <div>发送方式: ${sendType}</div>
        <div>发送内容(只概括 eventType、eventId)
          ${params.eventInfo.reduce(
            (pre: string, item: any, index: number) => {
              pre += `
              <div class='pop-line'>
                <span>${index + 1}</span>
                <div>${item.eventType}(${sendEventType[item.eventType]})</div>
                <div>${item.eventId}</div>
              </div>`
              return pre
            },
            `<div class='pop-line'>
              <div>eventType</div>
              <div>eventId</div>
            </div>`
          )}
        </div>
      </div>
    `
    notification.open({
      message,
      placement: 'topRight'
    })
    // @ts-ignore
    if (window.getAllTracingList) {
      // @ts-ignore
      window.getAllTracingList()
    }
  }
})

app.use(createPinia())
app.use(router)
app.use(Fused)
app.mount('#app')
