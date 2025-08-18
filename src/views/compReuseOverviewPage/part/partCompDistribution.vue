<!--项目使用组件分布-->
<template>
  <div class="part-header">
    <h1>项目使用组件分布</h1>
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
  refLeftChatInstance.coordinate({ type: 'theta', innerRadius: 0.6 })

  refLeftChatInstance
    .interval()
    .transform({ type: 'stackY' })
    .data({
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/bmw-prod/79fd9317-d2af-4bc4-90fa-9d07357398fd.csv'
    })
    .encode('y', 'value')
    .encode('color', 'name')
    .style('stroke', 'white')
    .style('inset', 1)
    .style('radius', 10)
    .scale('color', {
      palette: 'spectral',
      offset: (t) => t * 0.8 + 0.1
    })
    .label({ text: 'name', fontSize: 10, fontWeight: 'bold' })
    .label({
      text: (d, i, data) => (i < data.length - 3 ? d.value : ''),
      fontSize: 9,
      dy: 12
    })
    .animate('enter', { type: 'waveIn' })
    .legend(false)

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
  // setRightChartData()
})
onBeforeUnmount(() => {
  destroyChart()
})
</script>
<style scoped lang="scss">
.part-content {
  height: 100%;
  width: 100%;
  display: flex;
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
