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
const setLeftChartData = () => {
  refLeftChatInstance.coordinate({ transform: [{ type: 'transpose' }] })
  const data = [
    {
      "projectName": "@wanxiang/wanxiang-website",
      "libName": "@wanxiang/chery-b-ui",
      "libVersion": "unknown",
      "totalLibUsages": 651,
      "latestCreateAt": "2025-08-18T10:24:25.000Z"
    },
    {
      "projectName": "@wanxiang/wanxiang-website",
      "libName": "ant-design-vue",
      "libVersion": "4.2.6",
      "totalLibUsages": 32,
      "latestCreateAt": "2025-08-18T09:49:59.000Z"
    },
    {
      "projectName": "fused-design",
      "libName": "@design-middle-center/fuse-design-vue",
      "libVersion": "0.0.17",
      "totalLibUsages": 613,
      "latestCreateAt": "2025-08-18T12:22:30.000Z"
    }
  ]
  console.log("getAllProjectsLibUsages:", data)
  refLeftChatInstance
    .interval()
    .data(data)
    .transform({ type: 'sortX', reverse: true })
    .encode({ x: "libName", y: "totalLibUsages" })
    .axis('x', {
      title: '组件包名称',
      labelFormatter: (text) => text.slice(0, 10) + '...', // 仅显示前5个字符
    })
    .axis('y', {
      title: '使用次数(次)',
      label: {
        formatter: (text) => text.slice(0, 5) + '...', // 仅显示前5个字符
      },
    })
    .label({
      text: 'totalLibUsages',
      textAlign: (d) => (+d.totalLibUsages > 100 ? 'right' : 'start'),
      fill: (d) => (+d.totalLibUsages > 100 ? '#fff' : '#000'),
      dx: (d) => (+d.totalLibUsages >100? -5 : 5)
    })
    .tooltip({
      items: [
        (d, i, data, column) => ({
          name: '使用总数',
          value: column.y.value[i],
        }),
      ],
    })
  refLeftChatInstance.render()
}
const setRightChartData = () => {
  refRightChatInstance.coordinate({ transform: [{ type: 'transpose' }] })
  const data = [
    {
      "projectName": "@wanxiang/wanxiang-website",
      "libName": "@wanxiang/chery-b-ui",
      "libVersion": "unknown",
      "totalLibUsages": 1,
      "latestCreateAt": "2025-08-18T10:24:25.000Z"
    },
    {
      "projectName": "@wanxiang/wanxiang-website",
      "libName": "ant-design-vue",
      "libVersion": "4.2.6",
      "totalLibUsages": 2,
      "latestCreateAt": "2025-08-18T09:49:59.000Z"
    },
    {
      "projectName": "fused-design",
      "libName": "@design-middle-center/fuse-design-vue",
      "libVersion": "0.0.17",
      "totalLibUsages": 1,
      "latestCreateAt": "2025-08-18T12:22:30.000Z"
    }
  ]
  refRightChatInstance
    .interval()
    .data(data)
    .transform({ type: 'sortX', reverse: true })
    .encode({ x: "libName", y: "totalLibUsages" })
    .axis('x', {
      title: '组件包名称',
      labelFormatter: (text) => text.slice(0, 10) + '...', // 仅显示前5个字符
    })
    .axis('y', {
      title: '项目数(次)',
      label: {
        formatter: (text) => text.slice(0, 5) + '...', // 仅显示前5个字符
      },
    })
    .scale('y', {
      type: 'linear', // 使用线性比例尺
      nice: true,
      domain: [0, 100], // 自定义设置比例尺的范围，需要显式设置
    })
    .label({
      text: 'totalLibUsages',
      textAlign: (d) => (+d.totalLibUsages > 100 ? 'right' : 'start'),
      fill: (d) => (+d.totalLibUsages > 100 ? '#fff' : '#000'),
      dx: (d) => (+d.totalLibUsages >100? -5 : 5)
    })
    .tooltip({
      items: [
        (d, i, data, column) => ({
          name: '项目使用总数',
          value: column.y.value[i].toFixed(1),
        }),
      ],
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
