<template>
  <van-nav-bar title="pickerGroup" />
  <div class="h2">选择日期时间</div>
  <van-picker-group
    title="预约日期"
    :tabs="['选择日期', '选择时间']"
    @confirm="onConfirm"
    @cancel="onCancel"
  >
    <van-date-picker v-model="currentDate" :min-date="minDate" :max-date="maxDate" />
    <van-time-picker v-model="currentTime" />
  </van-picker-group>

  <div class="h2">下一步按钮</div>
  <van-picker-group
    title="预约日期"
    :tabs="['选择日期', '选择时间']"
    next-step-text="下一步"
    @confirm="onConfirm1"
    @cancel="onCancel"
  >
    <van-date-picker v-model="currentDate1" :min-date="minDate" :max-date="maxDate" />
    <van-time-picker v-model="currentTime1" />
  </van-picker-group>

  <div class="h2">日期选择范围</div>
  <van-picker-group
    title="预约日期"
    :tabs="['开始日期', '结束日期']"
    @confirm="onConfirm2"
    @cancel="onCancel"
  >
    <van-date-picker v-model="startDate" :min-date="minDate" :max-date="maxDate" />
    <van-date-picker v-model="endDate" :min-date="endMinDate" :max-date="maxDate" />
  </van-picker-group>

  <div class="h2">选择时间范围</div>
  <van-picker-group
    title="预约时间"
    :tabs="['开始时间', '结束时间']"
    @confirm="onConfirm3"
    @cancel="onCancel"
  >
    <van-time-picker v-model="startTime" />
    <van-time-picker v-model="endTime" />
  </van-picker-group>

  <div class="h2">受控模式</div>
  <div class="wrapper">
    <van-button type="primary" @click="setActiveTab">
      点击切换 tab，当前为 {{ activeTab }}
    </van-button>
  </div>
  <van-picker-group
    v-model:active-tab="activeTab"
    title="预约日期"
    :tabs="['选择日期', '选择时间']"
    @confirm="onConfirm4"
    @cancel="onCancel"
  >
    <van-date-picker v-model="currentDate2" :min-date="minDate" :max-date="maxDate" />
    <van-time-picker v-model="currentTime2" />
  </van-picker-group>
</template>
<script setup>
import { ref, computed } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const minDate = new Date(2020, 0, 1)
const maxDate = new Date(2025, 5, 1)

const currentDate = ref(['2022', '06', '01'])
const currentTime = ref(['12', '00'])

const onConfirm = () => {
  showToast(`${currentDate.value.join('/')} ${currentTime.value.join(':')}`)
}

const onCancel = () => {
  showToast('cancel')
}

const currentDate1 = ref(['2022', '06', '01'])
const currentTime1 = ref(['12', '00'])
const onConfirm1 = () => {
  showToast(`${currentDate1.value.join('/')} ${currentTime1.value.join(':')}`)
}

const startDate = ref(['2022', '06', '01'])
const endDate = ref(['2023', '06', '01'])
const endMinDate = computed(
  () =>
    new Date(Number(startDate.value[0]), Number(startDate.value[1]) - 1, Number(startDate.value[2]))
)

const onConfirm2 = () => {
  showToast(`${startDate.value.join('/')} ${endDate.value.join('/')}`)
}

const startTime = ref(['12', '00'])
const endTime = ref(['12', '00'])

const onConfirm3 = () => {
  showToast(`${startTime.value.join(':')} ${endTime.value.join(':')}`)
}

const activeTab = ref(0)
const currentDate2 = ref(['2022', '06', '01'])
const currentTime2 = ref(['12', '00'])
const setActiveTab = () => {
  activeTab.value = activeTab.value ? 0 : 1
}
const onConfirm4 = () => {
  showToast(`${currentDate2.value.join('/')} ${currentTime2.value.join(':')}`)
}
</script>
<style lang="scss" scoped>
  .wrapper{
    padding: 0 16px;
  }
</style>