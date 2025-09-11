<!--项目使用组件分布-->
<template>
  <div class="part-header">
    <p class="part-header-title">趋势分析（{{ formattedDate }}）</p>
    <div class="part-header-filter-time">
      <p class="basic-text">时间：</p>
      <!-- 选项卡组 -->
      <div class="tab-group">
        <a-radio-group
          v-model:value="activeTabIndex"
          @change="chooseOneChartDate"
          name="radioGroup"
        >
          <a-radio-button v-for="(tab, index) in timeTabs" :key="index" :value="index">{{
            tab.label
          }}</a-radio-button>
        </a-radio-group>
      </div>

      <!-- 日期输入框 -->
      <div class="date-input-container" style="margin-left: 24px">
        <div class="date-title">区间选择</div>
        <RangePicker
          v-model:value="valueDate"
          @change="datechange"
          :locale="locale"
          :format="dateFormat"
          :disabledDate="disabledDate"
        />
      </div>
    </div>

    <div class="part-header-filter-time">
      <p class="basic-text">项目选择：</p>
      <a-select
        :getPopupContainer="(trigger) => trigger.parentNode"
        mode="tag"
        ref="select"
        v-model:value="fromData"
        style="font-family: PingFang SC !important; width: 174px; font-size: 14px; color: #9797b5"
        class="select-from"
        :options="options1"
        @focus="focusFrom"
        @change="handleChangeFrom"
      ></a-select>

      <div
        style="width: 1px; height: 16px; background: #f0f0f0; margin-left: 24px; margin-right: 16px"
      ></div>

      <p class="basic-text">比较对象：</p>
      <a-select
        :deselect="handleDeselect"
        :getPopupContainer="(trigger) => trigger.parentNode"
        v-model:value="valueCompare"
        mode="tags"
        style="min-width: 174px"
        placeholder="比较项目选择"
        :options="options2"
        @change="handleChangeCompare"
      ></a-select>
    </div>
  </div>
  <div class="part-content-chat">
    <div class="part-content-one">
      <div class="one-title">
        <div class="one-check">
          <button
            v-for="(title, index) in oneTitles"
            :class="['one-item-title', { 'one-item-title-check': oneTitleIndex === index }]"
            :key="index"
            @click="clickOneTitleItem(index)"
            :aria-selected="oneTitleIndex === index"
          >
            <div class="one-label">{{ title.label }}</div>
            <div :class="{ 'one-line': index !== oneTitles.length - 1 }"></div>
          </button>
        </div>
        <button class="one-compare">
          <span class="compare-radio">对比</span>
          <img :src="arrow" style="margin-left: 8px" />
        </button>
      </div>

      <a-spin :spinning="spinning">
        <div ref="oneChat"></div>
      </a-spin>
    </div>
  </div>
</template>
<script setup>
import locale from 'ant-design-vue/es/date-picker/locale/zh_CN'
import { onMounted, ref, reactive, onBeforeUnmount } from 'vue'
import { Chart } from '@antv/g2'
import axios from 'axios'
import arrow from '@/assets/images/common/arrow.svg'
import { DatePicker } from '@design-middle-center/fuse-design-vue'
import dayjs from 'dayjs'
const formattedDate = ref(formatDate(new Date()))
const dateFormat = 'YYYY-MM-DD'
const { RangePicker } = DatePicker
const disabledDate = (current) => {
  return current && current >= dayjs().startOf('day')
}

const spinning = ref(false)
const value1 = ref('a')
const valueDate = ref([])
const valueCompare = ref([])
const activeTabIndex = ref(0)
const oneChat = ref(null)
const fromData = ref('')

const oneTitleIndex = ref(0)

const clickOneTitleItem = (index) => {
  if (oneTitleIndex.value !== index) {
    oneTitleIndex.value = index
    console.log('Clicked title index:', oneTitles.value[oneTitleIndex.value].value)
    //oneChatIns.clear();
    upChartType()
  }
}

// 更新图表类型
const upChartType = () => {
  console.log('Chart type changed to:', oneTitles.value[oneTitleIndex.value].value)
  oneChatIns.clear()
  oneChatIns
    .line()
    .encode('y', oneTitles.value[oneTitleIndex.value].value)
    .encode('x', 'date')
    .scale({
      y: {
        //domainMin: [0, 1200],
        range: [0.95, 0] // 指定值域
      }
    })
    .axis('x', {
      title: '',
      line: true
    })

    .axis('y', {
      title: '',
      grid: true,
      // gridAreaFill: '#F5F5F5',
      gridStroke: '#000',
      gridOpacity: 3,
      labelFormatter: (text) => {
        if (oneTitles.value[oneTitleIndex.value].value === 'bounce_ratio') {
          return text + '%'
        } else {
          return text
        }
      } // 仅显示前5个字符
    })
    .style({
      lineWidth: 1,
      connectFill: '#000',
      lineJoin: 'round',
      connect: true,
      lineDash: (d) => (d[0].pv_count === -1 ? [4, 4] : null)
    })
    .encode('color', 'appName')
    .animate('enter', { type: 'fadeIn' })
    .tooltip({
      //title: { text: (d) => d.date },
      title: (d) => {
        if (Number(d.date)) {
          return d.date + ':00' + '-' + Number(d.date) + ':59'
        } else {
          return d.date
        }
      },
      items: [
        {
          field: oneTitles.value[oneTitleIndex.value].value,
          valueFormatter: (sold) => {
            if (oneTitles.value[oneTitleIndex.value].value === 'bounce_ratio') {
              return sold + '%'
            } else {
              return sold
            }
          }
        }
      ]
    })
    .legend('color', {
      position: 'bottom',
      layout: {
        justifyContent: 'center' // 主轴（水平）居中
      },
      click: (ev) => {
        console.log('Legend item clicked:', ev)
        //upChartType();
      }
    })

  oneChatIns
    .point()
    .encode({
      y: oneTitles.value[oneTitleIndex.value].value,
      x: 'date',
      shape: 'circle',
      shadowBlur: 4
    })
    .style({
      fill: '#fff',
      strokeWidth: 2,
      lineWidth: 3,
      shadowColor: '#000',
      strokeOpacity: 1,
      shadowColor: () => {
        return '#176BF8'
      },
      shadowBlur: () => {
        return 15
      },
      shadowOffsetX: () => {
        return 0
      },
      shadowOffsetY: () => {
        return 0
      },
      cursor: 'pointer'
    })
    .encode('color', 'appName')
    .legend('color', {
      position: 'bottom',
      layout: {
        justifyContent: 'center' // 主轴（水平）居中
      }
    })
    .tooltip(false)

  oneChatIns.options({
    data: {
      value: dateDataSingle,
      transform: [
        {
          type: 'filter',
          callback: (d) => {
            return d.pv_count !== '--'
          }
        }
      ]
    }
  })

  if (dateDataSingle[0].pv_count === '--') {
    oneChatIns.scale('x', {
      nice: true,
      domain: [0, 24],
      tickMethod: (min, max, count) => [0, 5, 10, 15, 20]
      //range: [0, 1], // 指定值域
    })
  } else {
    console.log('scale', 'scale')
    oneChatIns.scale('x', {
      nice: true
      //tickMethod: (min, max, count) => [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24],
      //range: [0, 1], // 指定值域
    })
  }
  //oneChatIns.data(dateDataSingle);
  oneChatIns.render()
}
const options1 = ref([]) //选择不同的官网
const options2 = ref([]) //需要对比的官网

function formatDate(date) {
  // 获取年、月、日
  const year = date.getFullYear()
  // 月份从0开始，所以需要加1
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  // 拼接成"YYYY/MM/DD"格式
  return `${year}/${month}/${day}`
}

/**
 *
 * @param e 选择 昨天 最近七天 最近一个月
 */
const chooseOneChartDate = (e) => {
  console.log('Selected tab index:', activeTabIndex.value)
  dateRange.length = 0
  dateRange.push(timeTabs[activeTabIndex.value].value, getPastDate(1))
  chatLineDateChange()
}
const datechange = (dates, dateStrings) => {
  console.log(dates, dateStrings)
  console.log('Selected dates:', dateStrings)
  dateRange.length = 0
  dateRange.push(dateStrings[0].replace(/-/g, ''), dateStrings[1].replace(/-/g, ''))
  chatLineDateChange()
  // valueDate.value = dateStrings;
}
/**
 * 日期变化 更新数据
 */
const chatLineDateChange = () => {
  getData().then((res) => {
    console.log('res', res)
    chatAllData.length = 0
    chatAllData.push(...res.data)
    chatAllData.map((item) => {
      console.log('item', item)
      item.data.map((child) => {
        child.appName = item.appName
        child.appId = item.appId
      })
    })
    dateDataSingle.length = 0
    console.log('fromData', fromData.value)
    const index = chatAllData.findIndex(
      (item) => item.appId === options1.value[options1Index].value
    )
    console.log('index', index)
    console.log('chatAllData', chatAllData[index])

    //针对选择日期时 已经有比较的官网
    if (valueCompare.value) {
      CompareOneChartChange()
    } else {
      dateDataSingle.push(...chatAllData[index].data)
      console.log('dateDataSingle', dateDataSingle)
      //oneChatIns.changeData(dateDataSingle);
      upChartType()
    }
  })
}

let oneChatIns = reactive(null)
const focusFrom = () => {
  console.log('focus')
}
let options1Index = 0
const handleChangeFrom = (value) => {
  if (valueCompare.value) {
    valueCompare.value = []
  }

  const selectedItem = chatAllData.find((item) => item.appId === value)
  options1Index = chatAllData.findIndex((item) => item.appId === value)
  if (selectedItem) {
    dateDataSingle.length = 0
    dateDataSingle.push(...selectedItem.data)
    oneChatIns.data(dateDataSingle)
    upChartType()
  }
  options2.value.map((item) => {
    item.disabled = false
  })
  options2.value[options1Index].disabled = true
  console.log('valueCompare', valueCompare.value)
  if (valueCompare.value.includes(value)) {
    const newArr = valueCompare.value.filter((item) => item !== value)
    valueCompare.value = newArr
  }
}

// 时间选项卡数据
const timeTabs = [
  { label: '昨天', value: getPastDate(1) },
  { label: '最近七天', value: getPastDate(7) },
  { label: '最近一个月', value: getPastDate(30) }
]
const oneTitles = ref([
  { label: '访问量（PV）', value: 'pv_count' },
  { label: '访客数（UV）', value: 'visitor_count' },
  { label: 'IP数', value: 'new_visitor_count' },
  { label: '跳出率', value: 'bounce_ratio' }
])

const handleChangeCompare = () => {
  console.log('selected compare', valueCompare.value)
  CompareOneChartChange()
}
const handleDeselect = (value) => {
  console.log('selected compare', valueCompare.value)
  CompareOneChartChange()
}

// 比较变化 更新数据
function CompareOneChartChange() {
  console.log('selected compare', valueCompare.value)
  dateDataSingle.length = 0
  console.log('fromData', options1.value[options1Index].value)
  let selectedItem = chatAllData.find((item) => item.appId === options1.value[options1Index].value)
  dateDataSingle.push(...selectedItem.data)
  valueCompare.value.map((item) => {
    console.log('item', item)
    const index = chatAllData.findIndex((opt) => opt.appId === item)
    if (index !== -1) {
      dateDataSingle.push(...chatAllData[index].data)
    }
  })
  upChartType()
}

const dateRange = [timeTabs[0].value, getPastDate(1)] // 默认选择最近昨天

const chartInit = () => {
  oneChatIns = new Chart({
    container: oneChat.value,
    autoFit: false,
    width: oneChat.value.offsetWidth
  })
}
const destroyChart = () => {
  oneChatIns.destroy()
}

const chatAllData = []
const dateDataSingle = []

const setOneChartData = (data) => {
  //  oneChatIns.coordinate({ transform: [{ type: 'transpose' }] })
  getData().then((res) => {
    console.log('res', res)
    chatAllData.length = 0
    chatAllData.push(...res.data)
    chatAllData.map((item) => {
      console.log('item', item)
      options1.value.push({
        value: item.appId,
        label: item.appName
      })

      options2.value.push({
        value: item.appId,
        label: item.appName
      })

      item.data.map((child) => {
        child.appName = item.appName
        child.appId = item.appId
      })
    })

    fromData.value = options1.value[0].label
    options2.value[0].disabled = true

    dateDataSingle.push(...chatAllData[0].data)
    //console.log("dateDataSingle", dateDataSingle)
    oneChatIns.data({
      type: 'inline',
      values: []
    })
    upChartType()
  })
}
async function getData() {
  try {
    spinning.value = true
    const response = await axios.post('https://sit-fuse.mychery.com/api/sensor/getBaseData', {
      //"dateRange": ["20250901", "20250930"],
      dateRange: dateRange
    }) // 替换为你的API端点
    const data = response.data
    // 处理数据
    console.log(data)
    spinning.value = false
    return data
  } catch (error) {
    console.error('Error fetching data:', error)
  }
}
/**
 * 获取过去指定天数的日期
 * @param {number} daysAgo - 过去的天数，0表示今天，1表示昨天，以此类推
 * @returns {string} 格式化后的日期字符串，格式为YYYYMMDD
 */
function getPastDate(daysAgo = 1) {
  // 验证输入
  if (typeof daysAgo !== 'number' || daysAgo < 0 || !Number.isInteger(daysAgo)) {
    console.error('参数必须是非负整数')
    return ''
  }

  // 创建当前日期对象
  const today = new Date()

  // 计算目标日期（当前时间减去指定天数的毫秒数）
  const targetDate = new Date(today.getTime() - daysAgo * 24 * 60 * 60 * 1000)

  // 获取年、月、日
  const year = targetDate.getFullYear()
  // 月份从0开始，所以需要加1
  const month = targetDate.getMonth() + 1
  const day = targetDate.getDate()

  // 格式化月份和日期为两位数，不足的前面补0
  const formattedMonth = String(month).padStart(2, '0')
  const formattedDay = String(day).padStart(2, '0')

  // 拼接成最终格式
  return `${year}${formattedMonth}${formattedDay}`
}

onMounted(() => {
  chartInit()
  setOneChartData()
})
onBeforeUnmount(() => {
  destroyChart()
})
</script>
<style scoped lang="scss">
.part-content-chat {
  margin-top: 16px;
}

.part-content-one {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.one-compare {
  width: 80px;
  height: 32px;
  border-radius: 16px;
  padding-left: 20px;
  cursor: pointer;
  background-color: #fff;
  border: 1px solid #c8cbdc;

  outline: none;
  transition: background-color 0.2s;
  align-items: center;
  display: flex;
  font-family: PingFang SC;
  font-size: 14px;
  font-weight: normal;
  line-height: 22px;
  letter-spacing: 0em;

  /* 视觉浅色/字体黑2 */
  color: #383874;

  z-index: 1;
}

.one-compare:active {
  transform: scale(0.95) translateZ(0);
  //box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.1);
}

.one-item-title {
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-items: start;
  justify-content: space-between;
  background-color: #fff;
  border: none;
  outline: none;
  padding-inline: 0px;
  //transition: background-color 0.2s;
}

.one-item-title:active {
  //transform: scale(0.95) translateZ(0);
  //box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.1);
}

.one-item-title-check {
  background-color: #eff6ff;
  //border-bottom: 2px solid #2563EB;
}

.one-line {
  width: 1px;
  height: 64px;
  background: #f0f0f0;
}

.one-title {
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}

.one-check {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-items: center;
}

.one-label {
  width: 15vw;
  height: 64px;
  margin-left: 16px;
  font-family: MiSans;
  font-size: 14px;
  font-weight: 380;
  line-height: 22px;
  text-transform: uppercase;
  letter-spacing: 0em;

  font-variation-settings: 'opsz' auto;
  /* 视觉浅色/字体黑2 */
  color: #383874;
  display: flex;
  z-index: 0;
  display: flex;
  align-items: center;
}

.part-header {
  background: #fff;
  width: 100%;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: start;
  align-items: start;
  padding: 24px;

  .part-header-title {
    font-family: MiSans;
    font-size: 16px;
    font-weight: 380;
    line-height: 24px;
    text-align: center;
    text-transform: capitalize;
    letter-spacing: 0em;

    font-variation-settings: 'opsz' auto;
    /* 文字色/基础文字 */
    color: #1d2129;
  }

  .part-header-filter-time {
    display: flex;
    flex-direction: row;
    justify-content: start;
    align-items: center;
    margin-top: 24px;
  }
}

.date-input-container {
  display: flex;
  flex-direction: row;
  align-items: center;

  .date-title {
    height: 32px;
    font-family: MiSans;
    font-size: 14px;
    font-weight: 380;
    line-height: 22px;
    text-transform: uppercase;
    letter-spacing: 0em;
    align-content: center;
    font-variation-settings: 'opsz' auto;
    /* 视觉浅色/字体黑2 */
    color: #383874;
    z-index: 0;
    border: 1px solid #c8cbdc;
    padding: 0px 15px;
    border-right: none;
    border-radius: 4px 0 0 4px;
  }
}

/* 选项卡组（今天、昨天等） */
.tab-group {
  display: flex;
  //border: 1px solid #d1d5db;
  border-radius: 4px;
  overflow: hidden;
  /* 让子元素圆角生效 */
}

.tab {
  height: 32px;
  padding: 0px 16px;
  cursor: pointer;
  background-color: #fff;
  border: none;
  outline: none;
  transition: background-color 0.2s;
  align-items: center;
  display: flex;
  font-family: PingFang SC;
  font-size: 14px;
  font-weight: normal;
  line-height: 22px;
  letter-spacing: 0em;

  /* 视觉浅色/字体黑2 */
  color: #383874;

  z-index: 1;
}

.compare-radio {
  font-family: MiSans;
  font-size: 14px;
  font-weight: 330;
  line-height: 22px;
  text-transform: uppercase;
  letter-spacing: 0em;

  font-variation-settings: 'opsz' auto;
  font-feature-settings: 'kern' on;
  /* 视觉浅色/字体黑2 */
  color: #383874;

  z-index: 0;
}

.date-input {
  width: 174px;
  height: 32px;
  padding: 4px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  margin-left: 16px;
  font-family: MiSans;
  font-size: 14px;
  font-weight: 330;
  line-height: 22px;
  text-transform: uppercase;
  letter-spacing: 0em;

  font-variation-settings: 'opsz' auto;
  font-feature-settings: 'kern' on;
  /* 视觉浅色/字体黑2 */
  color: #383874;

  z-index: 0;
}

/* 选项卡选中状态 */
.tab.active {
  background-color: #eff6ff;
  color: #2563eb;
  border-bottom: 2px solid #2563eb;
}

.basic-text {
  font-family: MiSans;
  font-size: 14px;
  font-weight: 380;
  line-height: 22px;
  text-transform: uppercase;
  letter-spacing: 0em;

  font-variation-settings: 'opsz' auto;
  /* 视觉浅色/字体黑1 */
  color: #1a1a38;
}

.part-content {
  position: relative;
  height: 100%;
  width: 100%;
  //  display: flex;
  padding-top: 8px;

  .left {
    height: 600px;
    width: 100%;
  }

  .right {
    height: 600px;
    width: 100%;
  }
}

:deep(.ant-select-selection-placeholder) {
  font-family: MiSans;
  font-size: 14px;
  font-weight: 330;
  line-height: 22px;
  text-transform: uppercase;
  letter-spacing: 0em;

  font-variation-settings: 'opsz' auto;
  font-feature-settings: 'kern' on;
  /* 视觉浅色/字体黑4-字体禁用色 */
  color: #9797b5;
}

:deep(.ant-radio-button-wrapper) {
  border-color: #c8cbdc !important;
  font-family: PingFang SC !important;
  color: #383874;

  span {
    font-family: PingFang SC !important;
    // color: #383874;
    font-size: 14px;
    font-weight: normal;
    line-height: 22px;
    letter-spacing: 0em;
  }
}

:deep(.ant-select-selection-item) {
  color: #383874 !important;
  font-family: MiSans;
  font-size: 14px;
  font-weight: 330;
  line-height: 22px;
  text-transform: capitalize;
  letter-spacing: 0em;

  font-variation-settings: 'opsz' auto;
  color: #383874;
}

:deep(.ant-select-item-option-content) {
  font-family: PingFang SC !important;
}

:deep(.ant-picker) {
  border-radius: 0px 4px 4px 0px;
  border: 1px solid #c8cbdc;
}

:deep(.ant-picker .ant-picker-input > input) {
  font-family: PingFang SC !important;
}

:deep(.ant-radio-button-wrapper-checked:not(.ant-radio-button-wrapper-disabled)) {
  color: #176bf8 !important;
  border-color: #176bf8 !important;
}

:deep(.ant-radio-button-wrapper:last-child) {
  border-start-end-radius: 4px;
  border-end-end-radius: 4px;
  //border-left: none !important;
}

:deep(.ant-radio-button-wrapper:first-child) {
  //border-inline-start: 1px solid #d9d9d9;
  border-start-start-radius: 4px;
  border-end-start-radius: 4px;
}

:deep(.ant-select-item) {
  font-family: PingFang SC !important;
}

:deep(.ant-select-selector) {
  font-family: PingFang SC !important;
  font-size: 14px;
  font-weight: 200;
  line-height: 22px;
  text-transform: uppercase;
  letter-spacing: 0em;

  font-variation-settings: 'opsz' auto;
  font-feature-settings: 'kern' on;
  /* 视觉浅色/字体黑4-字体禁用色 */
  color: #9797b5 !important;
  border: 1px solid #c8cbdc;
  border-radius: 4px;

  z-index: 0;
}
</style>
