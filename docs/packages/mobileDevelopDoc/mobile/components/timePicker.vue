<template>
  <van-nav-bar title="timePicker" />

  <div class="h2">基础用法</div>
  <van-time-picker v-model="currentTime" title="选择时间" />

  <div class="h2">选项类型</div>
  <van-time-picker v-model="currentTime1" title="选择时间" :columns-type="columnsType" />

  <div class="h2">时间范围</div>
  <van-time-picker
    v-model="currentTime2"
    title="选择时间"
    :min-hour="10"
    :max-hour="20"
    :min-minute="30"
    :max-minute="40"
  />

  <div class="h2">整体时间范围</div>
  <van-time-picker
    v-model="currentTime3"
    title="选择时间"
    :columns-type="['hour', 'minute', 'second']"
    min-time="09:40:10"
    max-time="20:20:50"
  />

  <div class="h2">格式化选项</div>
  <van-time-picker v-model="currentTime4" title="选择时间" :formatter="formatter" />

  <div class="h2">过滤选项</div>
  <van-time-picker v-model="currentTime5" title="选择时间" :filter="filter" />

  <div class="h2">高级用法</div>
  <van-time-picker title="选择时间" :filter="filter1" />
</template>

<script setup>
import { ref } from 'vue'

const currentTime = ref(['12', '00'])

const currentTime1 = ref(['12', '00', '00'])
const columnsType = ['hour', 'minute', 'second']

const currentTime2 = ref(['12', '35'])

const currentTime3 = ref(['12', '00', '00'])

const currentTime4 = ref(['12', '00'])
const formatter = (type, option) => {
  if (type === 'hour') {
    option.text += '时'
  }
  if (type === 'minute') {
    option.text += '分'
  }
  return option
}

const currentTime5 = ref(['12', '00'])
const filter = (type, options) => {
  if (type === 'minute') {
    return options.filter((option) => Number(option.value) % 10 === 0)
  }
  return options
}

const filter1 = (type, options, values) => {
  const hour = +values[0]

  if (type === 'hour') {
    return options.filter((option) => Number(option.value) >= 8 && Number(option.value) <= 18)
  }

  if (type === 'minute') {
    options = options.filter((option) => Number(option.value) % 10 === 0)

    if (hour === 8) {
      return options.filter((option) => Number(option.value) >= 40)
    }

    if (hour === 18) {
      return options.filter((option) => Number(option.value) <= 20)
    }
  }

  return options
}
</script>
