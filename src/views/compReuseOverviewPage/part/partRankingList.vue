<!--项目使用组件分布-->
<template>
  <div class="part-header">
    <h1>组件使用排行榜</h1>
  </div>
  <div class="part-content">
    <div class="left">
      <div ref="refLeftChat"></div>
    </div>
    <div class="right">
      <div ref="refRightChat"></div>
    </div>
  </div>
</template>
<script setup>
import { onMounted, ref, reactive, onBeforeUnmount } from 'vue'
import { Chart } from '@antv/g2'
const refLeftChat = ref(null)
const refRightChat = ref(null)
let refLeftChatInstance = reactive(null)
let refRightChatInstance = reactive(null)
const chartInit = () => {
  refLeftChatInstance = new Chart({
    container: refLeftChat.value,
    autoFit: true
  })
  refRightChatInstance = new Chart({
    container: refRightChat.value,
    autoFit: true
  })
}
const destroyChart = () => {
  refLeftChatInstance.destroy()
  refRightChatInstance.destroy()
}
const setLeftChartData = (data) => {
  refLeftChatInstance.coordinate({ transform: [{ type: 'transpose' }] })
  refLeftChatInstance
    .interval()
    .data({
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/bmw-prod/fb9db6b7-23a5-4c23-bbef-c54a55fee580.csv',
      format: 'csv'
    })
    .transform({ type: 'sortX', reverse: true })
    .encode('x', 'letter')
    .encode('y', 'frequency')
    .axis('y', { labelFormatter: '.0%' })
    .label({
      text: 'frequency',
      formatter: '.1%',
      textAlign: (d) => (+d.frequency > 0.008 ? 'right' : 'start'),
      fill: (d) => (+d.frequency > 0.008 ? '#fff' : '#000'),
      dx: (d) => (+d.frequency > 0.008 ? -5 : 5)
    })
  refLeftChatInstance.render()
}
const setRightChartData = (data) => {
  refRightChatInstance.coordinate({ transform: [{ type: 'transpose' }] })
  refRightChatInstance
    .interval()
    .data({
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/bmw-prod/fb9db6b7-23a5-4c23-bbef-c54a55fee580.csv',
      format: 'csv'
    })
    .transform({ type: 'sortX', reverse: true })
    .encode('x', 'letter')
    .encode('y', 'frequency')
    .axis('y', { labelFormatter: '.0%' })
    .label({
      text: 'frequency',
      formatter: '.1%',
      textAlign: (d) => (+d.frequency > 0.008 ? 'right' : 'start'),
      fill: (d) => (+d.frequency > 0.008 ? '#fff' : '#000'),
      dx: (d) => (+d.frequency > 0.008 ? -5 : 5)
    })
  refRightChatInstance.render()
}
onMounted(() => {
  chartInit()
  setLeftChartData()
  setRightChartData()
})
onBeforeUnmount(() => {
  destroyChart()
})
</script>
<style scoped lang="scss">
.part-header {
  h1 {
    padding: 8px;
  }
}
.part-content {
  height: 100%;
  width: 100%;
  display: flex;
  padding-top: 8px;

  .left {
    height: 600px;
    width: 50%;
  }
  .right {
    height: 600px;
    width: 50%;
  }
}
</style>
