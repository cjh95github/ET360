<template>
  <van-nav-bar title="calendar" />

  <div class="h2">选择切换模式</div>
  <van-cell title="选择切换模式" is-link :value="mode" @click="showPicker = true" />
  <van-popup v-model:show="showPicker" destroy-on-close round position="bottom">
    <van-picker :columns="columns" @confirm="onConfirm" @cancel="onCancel" />
  </van-popup>

  <div class="h2">基础用法</div>
  <van-cell title="选择单个日期" :value="date1" is-link @click="show1 = true" />
  <van-cell title="选择多个日期" :value="date2" is-link @click="show2 = true" />
  <van-cell title="选择日期区间" :value="date3" is-link @click="show3 = true" />

  <van-calendar v-model:show="show1" @confirm="onConfirm1" :switch-mode="mode" />
  <van-calendar v-model:show="show2" type="multiple" @confirm="onConfirm2" />
  <van-calendar v-model:show="show3" type="range" @confirm="onConfirm3" />

  <div class="h2">快捷选择</div>
  <van-cell title="选择单个日期" :value="date4" is-link @click="show4 = true" />
  <van-cell title="选择日期区间" :value="date5" is-link @click="show5 = true" />

  <van-calendar v-model:show="show4" :show-confirm="false" @confirm="onConfirm4" />
  <van-calendar v-model:show="show5" :show-confirm="false" type="range" @confirm="onConfirm5" />

  <div class="h2">自定义日历</div>
  <van-cell title="自定义颜色" :value="date6" is-link @click="show6 = true" />
  <van-cell title="自定义日期范围" :value="date7" is-link @click="show7 = true" />
  <van-cell title="自定义按钮文字" :value="date8" is-link @click="show8 = true" />
  <van-cell title="自定义日期文案" :value="date9" is-link @click="show9 = true" />
  <van-cell title="自定义弹出位置" :value="date10" is-link @click="show10 = true" />
  <van-cell title="自定义区间最大范围" :value="date11" is-link @click="show11 = true" />
  <van-cell title="自定义周起始日" :value="date12" is-link @click="show12 = true" />

  <van-calendar v-model:show="show6" color="#ee0a24" @confirm="onConfirm6" />
  <van-calendar
    v-model:show="show7"
    :min-date="minDate"
    :max-date="maxDate"
    @confirm="onConfirm7"
  />
  <van-calendar
    v-model:show="show8"
    type="range"
    confirm-text="完成"
    confirm-disabled-text="请选择结束时间"
    @confirm="onConfirm8"
  />
  <van-calendar v-model:show="show9" :formatter="formatter" @confirm="onConfirm9" />
  <van-calendar v-model:show="show10" :round="false" position="right" @confirm="onConfirm10" />
  <van-calendar v-model:show="show11" :max-range="3" @confirm="onConfirm11" type="range" />
  <van-calendar v-model:show="show12" :first-day-of-week="1" @confirm="onConfirm12" />

  <div class="h2">平铺展示</div>
  <van-calendar title="日历" :poppable="false" :show-confirm="false" :style="{ height: '500px' }" />
</template>

<script setup>
import { ref } from 'vue'

const showPicker = ref(false)
const mode = ref('none')

const columns = [
  { text: 'none', value: 'none' },
  { text: 'month', value: 'month' },
  { text: 'year-month', value: 'year-month' }
]

const onConfirm = ({ selectedValues }) => {
  mode.value = selectedValues.join(',')
  onCancel()
}

const onCancel = () => {
  showPicker.value = false
}

const show1 = ref(false)
const show2 = ref(false)
const show3 = ref(false)

const date1 = ref('')
const date2 = ref('')
const date3 = ref('')

const formatDate = (date) => {
  return `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`
}
const onConfirm1 = (value) => {
  show1.value = false
  date1.value = formatDate(value)
}

const onConfirm2 = (dates) => {
  show2.value = false
  date2.value = `选择了 ${dates.length} 个日期`
}

const formatDate3 = (date) => `${date.getMonth() + 1}/${date.getDate()}`
const onConfirm3 = (values) => {
  const [start, end] = values
  show3.value = false
  date3.value = `${formatDate3(start)} - ${formatDate3(end)}`
}

const show4 = ref(false)
const show5 = ref(false)

const date4 = ref('')
const date5 = ref('')

const onConfirm4 = (value) => {
  show4.value = false
  date4.value = formatDate(value)
}

const onConfirm5 = (values) => {
  const [start, end] = values
  show5.value = false
  date5.value = `${formatDate3(start)} - ${formatDate3(end)}`
}

const formatter = (day) => {
  const month = day.date.getMonth() + 1
  const date = day.date.getDate()

  if (month === 5) {
    if (date === 1) {
      day.topInfo = '劳动节'
    } else if (date === 4) {
      day.topInfo = '青年节'
    } else if (date === 11) {
      day.text = '今天'
    }
  }

  if (day.type === 'start') {
    day.bottomInfo = '入住'
  } else if (day.type === 'end') {
    day.bottomInfo = '离店'
  }

  return day
}
const show6 = ref(false)
const show7 = ref(false)
const show8 = ref(false)
const show9 = ref(false)
const show10 = ref(false)
const show11 = ref(false)
const show12 = ref(false)

const date6 = ref('')
const date7 = ref('')
const date8 = ref('')
const date9 = ref('')
const date10 = ref('')
const date11 = ref('')
const date12 = ref('')

const minDate = new Date(2020, 0, 1)
const maxDate = new Date(2020, 0, 31)

const onConfirm6 = (value) => {
  show6.value = false
  date6.value = formatDate(value)
}

const onConfirm7 = (value) => {
  show7.value = false
  date7.value = formatDate(value)
}

const onConfirm8 = (value) => {
  show8.value = false
  date8.value = `${formatDate(value[0])} - ${formatDate(value[1])}`
}

const onConfirm9 = (value) => {
  show9.value = false
  date9.value = formatDate(value)
}

const onConfirm10 = (value) => {
  show10.value = false
  date10.value = formatDate(value)
}

const onConfirm11 = (value) => {
  show11.value = false
  date11.value = `${formatDate(value[0])} - ${formatDate(value[1])}`
}

const onConfirm12 = (value) => {
  show12.value = false
  date12.value = formatDate(value)
}
</script>
<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}
</style>
