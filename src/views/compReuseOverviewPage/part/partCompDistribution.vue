<!--项目使用组件分布-->
<template>
  <div class="ranking-container">
    <div class="left">
      <div class="part-header">
        <h1>组件复用次数分布</h1>
        <div class="select-container">
          <div style="text-align: left">
            <span>项目：</span>
            <a-select
              v-model:value="selectProjectValue"
              @change="getLibData"
              style="width: 200px; margin-top: 16px"
            >
              <a-select-option
                v-for="(item, idx) in selectProjectOptions"
                :value="item.value"
                :key="`#${idx}`"
                >{{ item.label }}</a-select-option
              >
            </a-select>
          </div>
          <div style="text-align: left; margin-left: 10px">
            <span>组件库：</span>
            <a-select
              v-model:value="selectValue"
              @change="getLibComponentData"
              style="width: 200px; margin-top: 16px"
            >
              <a-select-option
                v-for="(item, idx) in selectOptions"
                :value="item.value"
                :key="`#${idx}`"
                >{{ item.label }}</a-select-option
              >
            </a-select>
          </div>
        </div>
      </div>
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
import api from '@/api/compReuse.ts'
const refLeftChat = ref(null)
const refRightChat = ref(null)
let refLeftChatInstance = reactive(null)
let refRightChatInstance = reactive(null)
const selectValue = ref('')
const selectProjectValue = ref('')
const selectOptions = ref([])
const selectProjectOptions = ref([])

const props = defineProps({
  libList: {
    type: Array,
    default: () => []
  },
  projectList: {
    type: Array,
    default: () => []
  }
})
const initData = () => {
  api.getAllProjectsLibUsages()
  selectProjectOptions.value = props.projectList.map((item) => ({
    value: item,
    label: item
  }))
}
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
const getLibData = (val) => {}
const getLibComponentData = async (val) => {
  console.log(val)
  const data = await api.getLatestStatsByLibName({ libName: val })
  const result = new Map()
  data.map((item) => {
    if (item.detail) {
      const detail = JSON.parse(item.detail)
      detail.map((item) => {
        if (result.has(item.name)) {
          result.set(item.name, result.get(item.name) + item.count)
        } else {
          result.set(item.name, item.count)
        }
      })
    }
  })
  setLeftChartData(Array.from(result, ([name, count]) => ({ name, count })))
}
const setLeftChartData = (datas) => {
  refLeftChatInstance?.clear()
  datas.sort((a, b) => b.count - a.count)
  const data = datas.splice(0, 10)

  refLeftChatInstance.coordinate({ type: 'theta', innerRadius: 0.6 })
  refLeftChatInstance
    .interval()
    .transform({ type: 'stackY' })
    .data(data)
    .encode('y', 'count')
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
      text: (d, i, data) => `${d.count}次`,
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
  initData()
  chartInit()
  getLibComponentData(props.libList[0])
  // setLeftChartData()
  // setRightChartData()
})
onBeforeUnmount(() => {
  destroyChart()
})
</script>
<style scoped lang="scss">
.ranking-container {
  width: 100%;
  padding: 16px;
  background: #fff;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
  .left {
    width: calc(50% - 8px);
  }
  .right {
    width: calc(50% - 8px);
  }
}
.part-header {
  text-align: center;
  h1 {
    padding: 8px;
  }
}
.select-container {
  display: flex;
}
</style>
