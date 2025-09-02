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
      <div ref="refRightChat" style="height: 400px"></div>
    </div>
  </div>
</template>
<script setup>
import { onMounted, ref, reactive, onBeforeUnmount } from 'vue'
import { Chart } from '@antv/g2'
import { Pie } from '@antv/g2plot'
import api from '@/api/compReuse.ts'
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
  refLeftChatInstance.destroy()
  refRightChatInstance.destroy()
}
const setLeftChartData = () => {
  refLeftChatInstance.coordinate({ transform: [{ type: 'transpose' }] })
  // api.getAllProjectsLibUsages()
  const originData = [
    {
      projectName: '@wanxiang/wanxiang-website',
      libName: '@wanxiang/chery-b-ui',
      libVersion: 'unknown',
      totalLibUsages: 651,
      latestCreateAt: '2025-08-18T10:24:25.000Z'
    },
    {
      projectName: '@wanxiang/wanxiang-website',
      libName: 'ant-design-vue',
      libVersion: '4.2.6',
      totalLibUsages: 32,
      latestCreateAt: '2025-08-18T09:49:59.000Z'
    },
    {
      projectName: 'fused-design',
      libName: '@design-middle-center/fuse-design-vue',
      libVersion: '0.0.17',
      totalLibUsages: 671,
      latestCreateAt: '2025-08-21T11:10:04.000Z'
    },
    {
      projectName: 'icar-official-website',
      libName: '@design-middle-center/fuse-design-vue',
      libVersion: '0.0.17',
      totalLibUsages: 928,
      latestCreateAt: '2025-08-22T02:37:28.000Z'
    }
  ]
  const data = filterAndSumByKey(originData, 'libName', 'totalLibUsages')
  console.log('getAllProjectsLibUsages:', data)
  refLeftChatInstance
    .interval()
    .data(data)
    .transform({ type: 'sortX', by: 'y', reverse: true })
    .encode({ x: 'libName', y: 'totalLibUsages' })
    .axis('x', {
      title: '组件包名称',
      labelFormatter: (text) => text.slice(0, 10) + '...' // 仅显示前5个字符
    })
    .axis('y', {
      title: '项目总使用次数(次)',
      label: {
        formatter: (text) => text.slice(0, 5) + '...' // 仅显示前5个字符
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
  const originData = [
    {
      projectName: '@wanxiang/wanxiang-website',
      libName: '@wanxiang/chery-b-ui',
      libVersion: 'unknown',
      totalLibUsages: 651,
      latestCreateAt: '2025-08-18T10:24:25.000Z'
    },
    {
      projectName: '@wanxiang/wanxiang-website',
      libName: 'ant-design-vue',
      libVersion: '4.2.6',
      totalLibUsages: 32,
      latestCreateAt: '2025-08-18T09:49:59.000Z'
    },
    {
      projectName: 'fused-design',
      libName: '@design-middle-center/fuse-design-vue',
      libVersion: '0.0.17',
      totalLibUsages: 787,
      latestCreateAt: '2025-08-29T07:23:05.000Z'
    },
    {
      projectName: 'icar-official-website',
      libName: '@design-middle-center/fuse-design-vue',
      libVersion: '0.0.17',
      totalLibUsages: 1044,
      latestCreateAt: '2025-08-28T12:10:26.000Z'
    }
  ]
  const data = calculatePercentages(originData)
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
        return { name: '项目', value: `${datum.projectName}使用了${datum.useTimer} 次` }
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
      result[groupValue][sumKey] = (result[groupValue][sumKey] || 0) + (item[sumKey] || 0)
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
    if (!map.has(projectName)) {
      map.set(projectName, new Set())
    }
    // 将当前商品添加到对应用户的Set中（Set会自动去重）
    map.get(projectName).add(libName)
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
  setLeftChartData()
  setRightChartData()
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
  h1 {
    padding: 8px;
  }
}
</style>
