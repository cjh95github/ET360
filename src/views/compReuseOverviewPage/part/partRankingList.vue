<!--项目使用组件分布-->
<template>
  <div class="ranking-container">
    <div class="left">
      <div class="part-header">
        <h1>组件库复用排行榜</h1>
      </div>
      <div ref="refLeftChat" style="height: 400px"></div>
    </div>
    <div class="right">
      <div class="part-header">
        <h1>组件库参与项目统计</h1>
      </div>
      <div ref="refRightChat" style="height: 400px"></div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref, reactive, onBeforeUnmount, watch } from 'vue'
import { Chart } from '@antv/g2'
import { Pie } from '@antv/g2plot'
import api from '@/api/compReuse.ts'
const props = defineProps<{
  originData: object
}>()
const refLeftChat = ref(null)
const refRightChat = ref(null)
let refLeftChatInstance = reactive(null)
let refRightChatInstance = reactive(null)
const chartInit = () => {
  refLeftChatInstance = new Chart({
    container: refLeftChat.value,
    autoFit: true
  })
}
const destroyChart = () => {
  //refLeftChatInstance.destroy()
  //refRightChatInstance.destroy()
}
const setLeftChartData = () => {
  refLeftChatInstance.coordinate({ transform: [{ type: 'transpose' }] })
  // api.getAllProjectsLibUsages()
  const data = filterAndSumByKey(props.originData, 'libName', 'totalLibUsages')
  console.log('getAllProjectsLibUsages:', data)
  refLeftChatInstance.scale({
    y: {
      type: 'linear',
      domainMin: 0
    }
  })
  refLeftChatInstance
    .interval()
    .data(data)
    .transform({ type: 'sortX', by: 'y', reverse: true })
    .encode({ x: 'libName', y: 'totalLibUsages' })
    .axis('x', {
      title: '组件包名称',
      labelFormatter: (text) => (text.length > 10 ? text.slice(0, 10) + '...' : text)
    })
    .axis('y', {
      title: '项目总使用次数(次)',
      label: {
        formatter: (text) => {
          const str = String(text)
          return str.length > 5 ? str.slice(0, 5) + '...' : str
        }
      }
    })
    .label({
      text: 'totalLibUsages',
      textAlign: (d) => (+d.totalLibUsages > 100 ? 'right' : 'start'),
      fill: (d) => (+d.totalLibUsages > 100 ? '#fff' : '#000'),
      dx: (d) => (+d.totalLibUsages > 100 ? -5 : 5)
    })
    .tooltip({
      items: [
        (d, i, data, column) => ({
          name: '复用总次数',
          value: column.y.value[i]
        })
      ]
    })
  refLeftChatInstance.render()
}
const setRightChartData = () => {
  // const data = [
  //   { projectName: '分类一', totalLibUsages: 27 },
  //   { projectName: '分类二', totalLibUsages: 25 },
  //   { projectName: '分类三', totalLibUsages: 18 },
  //   { projectName: '分类四', totalLibUsages: 15 },
  //   { projectName: '分类五', totalLibUsages: 10 },
  //   { projectName: '其他', totalLibUsages: 5 },
  // ];

  const data = calculatePercentages(props.originData)
  console.log('getAllProjectsLibUsages:', data)
  const piePlot = new Pie(refRightChat.value, {
    appendPadding: 10,
    data,
    color: ['#E4F5FF', '#E1FFED', '#EDECFF'],
    angleField: 'useTimer',
    colorField: 'projectName',
    radius: 0.75,
    label: {
      type: 'spider',
      labelHeight: 28,
      content: '{name}\n{percentage}'
    },
    state: {
      active: {
        style: {
          stroke: '#f0f0f0',
          lineWidth: 2
        }
      }
    },
    legend: {
      position: 'bottom'
    },
    interactions: [{ type: 'pie-legend-active' }, { type: 'element-active' }],
    tooltip: {
      // 明确指定需要哪些字段到 tooltip 中
      fields: ['projectName', 'useTimer'],
      // 对字段进行格式化
      formatter: (datum) => {
        // datum 是原始数据记录
        return { name: `${datum.projectName}`, value: `${datum.useTimer}次` }
      }
    }
  })

  piePlot.render()
}
const filterAndSumByKey = (array, groupKey, sumKey) => {
  const result = {}

  // 遍历数组，按groupKey分组并求和
  array.forEach((item) => {
    const groupValue = item[groupKey]

    if (!result[groupValue]) {
      // 如果是新分组，创建新对象（复制原对象的所有属性）
      result[groupValue] = { ...item }
    } else {
      // 如果分组已存在，累加sumKey的值
      result[groupValue][sumKey] =
        (Number(result[groupValue][sumKey]) || 0) + (Number(item[sumKey]) || 0)
    }
  })

  // 将结果对象转换为数组
  return Object.values(result)
}
const calculatePercentages = (data) => {
  // 计算总和
  // 使用次数
  const dataTimerMap = data.reduce((map, item) => {
    const { projectName, libName } = item
    // 如果Map中还没有这个userId，就初始化一个空的Set
    if (!map.has(libName)) {
      map.set(libName, new Set())
    }
    // 将当前商品添加到对应用户的Set中（Set会自动去重）
    map.get(libName).add(projectName)
    return map
  }, new Map()) // 初始值是一个空的Map
  // 2. 将Map转换为易于阅读的对象形式
  // console.log(dataTimerMap)
  const result = []
  for (let [userId, productSet] of dataTimerMap) {
    result.push({
      projectName: userId,
      useTimer: productSet.size
    })
  }
  const total = result.reduce((sum, item) => sum + item.useTimer, 0)

  // 计算每个元素的百分比
  return result.map((item) => ({
    ...item,
    percentage: Number(total === 0 ? 0 : ((item.useTimer / total) * 100).toFixed(2))
  }))
}
onMounted(() => {
  chartInit()
})
watch(
  () => props.originData,
  (newVal) => {
    setLeftChartData()
    setRightChartData()
  }
)
onBeforeUnmount(() => {
  destroyChart()
})
</script>
<style scoped lang="scss">
.ranking-container {
  width: 100%;
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
  .left {
    background: #fff;
    padding: 16px;
    border-radius: 8px;
    width: calc(50% - 8px);
  }
  .right {
    background: #fff;
    padding: 16px;
    border-radius: 8px;
    width: calc(50% - 8px);
  }
}
.part-header {
  border-bottom: 1px solid #d8d8d8;
  h1 {
    padding-bottom: 16px;
  }
}
</style>
