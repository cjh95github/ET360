<!--项目使用组件分布-->
<template>
  <div class="ranking-container">
    <div class="left">
      <div class="part-header">
        <h1>组件复用次数分布</h1>
      </div>
      <div class="select-container">
        <div style="text-align: left">
          <span>项目：</span>
          <a-select
            placeholder="请选择项目"
            v-model:value="selectProjectValue"
            @change="getLibData"
            style="width: 300px"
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
            placeholder="请选择组件库"
            v-model:value="selectValue"
            @change="getLibComponentData"
            style="width: 300px"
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
      <div ref="refLeftChat" style="height: 400px; margin-top: 16px">
        <Empty description="暂无数据" v-if="!showLeftChart" style="margin-bottom: 100px" />
      </div>
    </div>
    <div class="right">
      <Empty
        description="暂无数据"
        v-if="!tableData.length"
        style="margin-top: 100px; margin-bottom: 100px"
      />
      <div v-else ref="refRightChat">
        <div class="part-header">
          <h1>组件库使用统计</h1>
        </div>
        <a-table
          style="margin-top: 16px"
          :scroll="{ y: 400 }"
          :columns="columns"
          :data-source="tableData"
          :pagination="{ pageSize: 10 }"
        >
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'sort'">
              <img class="sortImg" v-if="record.sort === 1" :src="goldenImg" alt="Gold" />
              <img class="sortImg" v-else-if="record.sort === 2" :src="silveryImg" alt="Silver" />
              <span v-else>{{ record.sort }}</span>
            </template>
          </template>
        </a-table>
      </div>
    </div>
  </div>
</template>
<script setup>
import { onMounted, ref, reactive, onBeforeUnmount, computed, watch } from 'vue'
import { Chart } from '@antv/g2'
import api from '@/api/compReuse.ts'
import { Empty } from 'ant-design-vue'
import { calculateTotalCostReduction, getComplexityByComponentName } from '@/utils/costCalculation'
import goldenImg from '@/assets/images/jinpai.png'
import silveryImg from '@/assets/images/yinpai.png'
const refLeftChat = ref(null)
const refRightChat = ref(null)
let refLeftChatInstance = reactive(null)
let refRightChatInstance = reactive(null)
const selectValue = ref()
const selectProjectValue = ref()
const showLeftChart = ref(false)
const showRightChart = ref(false)
const selectOptions = ref([])

const props = defineProps({
  libList: {
    type: Array,
    default: () => []
  },
  projectList: {
    type: Array,
    default: () => []
  },
  originData: {
    type: Array,
    default: () => []
  }
})
const lib = ref(null)
const project = ref(null)

const tableData = ref([])

const columns = [
  {
    title: '排名',
    dataIndex: 'sort',
    key: 'sort',
    align: 'center'
  },
  {
    title: '组件库名称',
    dataIndex: 'libName',
    key: 'libName',
    align: 'center'
  },
  {
    title: '总复用次数',
    dataIndex: 'totalLibUsages',
    key: 'totalLibUsages',
    sorter: (a, b) => a.totalLibUsages - b.totalLibUsages,
    align: 'center'
  },
  {
    title: '总降本工时',
    dataIndex: 'totalCostSaving',
    key: 'totalCostSaving',
    sorter: (a, b) => a.totalCostSaving - b.totalCostSaving,
    align: 'center'
  },
  {
    title: '引入项目数',
    dataIndex: 'projectCount',
    key: 'projectCount',
    sorter: (a, b) => a.projectCount - b.projectCount,
    align: 'center'
  }
]

const selectProjectOptions = computed(() =>
  props.projectList.map((item) => ({
    value: item,
    label: item
  }))
)
const initData = () => {
  api.getAllProjectsLibUsages()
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
const getLibData = (val) => {
  selectOptions.value = props.originData
    .filter((item) => {
      return item.projectName === val
    })
    .filter(
      (obj, index, self) => index === self.findIndex((item) => item['libName'] === obj['libName'])
    )
    .map((item) => ({
      value: item.libName,
      label: item.libName
    }))
  selectValue.value = undefined
}
const getLibComponentData = async (val) => {
  console.log(val)
  const data = (await api.getLatestStatsByLibName({ libName: val })) || []
  const result = new Map()
  showLeftChart.value = true
  const targetDetail = data.find((item) => item.projectName === selectProjectValue.value)
  if (targetDetail.detail) {
    const detail = JSON.parse(targetDetail.detail)
    detail.map((item) => {
      if (result.has(item.name)) {
        result.set(item.name, result.get(item.name) + item.count)
      } else {
        result.set(item.name, item.count)
      }
    })
  }
  setLeftChartData(Array.from(result, ([name, count]) => ({ name, count })))
}
const setLeftChartData = (datas) => {
  refLeftChatInstance?.clear()
  datas.sort((a, b) => b.count - a.count)
  const data = datas.splice(0, 20)

  // refLeftChatInstance.coordinate({ type: 'theta', innerRadius: 0.6 })
  refLeftChatInstance
    .interval()
    // .transform({ type: 'stackY' })
    .data(data)
    .encode('x', 'name')
    .encode('y', 'count')
    .encode('color', 'name')
    .scale('color', {
      palette: 'spectral',
      offset: (t) => t * 0.8 + 0.1
    })
    .axis('x', {
      title: '组件名称',
      labelFormatter: (text) => (text.length > 10 ? text.slice(0, 10) + '...' : text),
      labelTransform: 'rotate(45)'
    })
    .axis('y', {
      title: '使用次数(次)'
    })
    .label({
      text: 'count',
      position: 'top',
      style: {
        dy: 0,
        fill: '#ffffff',
        fontSize: 12,
        fontWeight: 'bold'
      }
    })
    .animate('enter', { type: 'waveIn' })
    .legend(false)

  refLeftChatInstance.render()
}
const processTableData = (data) => {
  const libDataMap = new Map()

  data.forEach((item) => {
    if (!libDataMap.has(item.libName)) {
      libDataMap.set(item.libName, {
        libName: item.libName,
        totalLibUsages: 0,
        totalCostSaving: 0,
        projectSet: new Set()
      })
    }

    const currentLib = libDataMap.get(item.libName)
    currentLib.totalLibUsages += Number(item.totalLibUsages)
    // currentLib.totalCostSaving += Number(item.totalCostSaving || 0)

    const complexity = getComplexityByComponentName(item.libName)
    const costReduction = calculateTotalCostReduction(item.totalLibUsages, complexity, 'middle')
    currentLib.totalCostSaving += costReduction.development

    currentLib.projectSet.add(item.projectName)
  })

  const processedData = Array.from(libDataMap.values()).map((item) => ({
    libName: item.libName,
    totalLibUsages: item.totalLibUsages,
    totalCostSaving: Math.round(item.totalCostSaving),
    projectCount: item.projectSet.size
  }))

  processedData.sort((a, b) => b.totalLibUsages - a.totalLibUsages)

  return processedData.map((item, index) => ({
    ...item,
    sort: index + 1
  }))
}
watch(
  () => props.originData,
  (newData) => {
    if (newData && newData.length > 0) {
      tableData.value = processTableData(newData)
    }
  },
  { immediate: true, deep: true }
)

onMounted(() => {
  initData()
  chartInit()
  // getLibComponentData(props.libList[0])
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
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
  .left {
    background: #fff;
    padding: 16px;
    border-radius: 8px;
    width: calc(50% - 8px);
    .part-header {
      align-items: center;
    }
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
.select-container {
  margin-top: 16px;
  display: flex;
}
.sortImg {
  width: 20px;
}
</style>
