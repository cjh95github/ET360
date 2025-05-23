<template>
  <van-nav-bar title="datePicker" />

  <div class="h2">基础用法</div>
  <van-date-picker v-model="currentDate" title="选择日期" :min-date="minDate" :max-date="maxDate" />

  <div class="h2">选项类型</div>
  <van-date-picker
    v-model="currentDate1"
    title="选择年月"
    :min-date="minDate"
    :max-date="maxDate"
    :columns-type="columnsType"
  />

  <div class="h2">格式化选项</div>
  <van-date-picker
    v-model="currentDate2"
    title="选择年月"
    :min-date="minDate"
    :max-date="maxDate"
    :formatter="formatter"
    :columns-type="columnsType2"
  />

  <div class="h2">过滤选项</div>
  <van-date-picker
    v-model="currentDate3"
    title="选择年月"
    :filter="filter"
    :min-date="minDate"
    :max-date="maxDate"
    :columns-type="columnsType3"
  />
</template>
<script setup>
import { ref } from 'vue'
const currentDate = ref(['2021', '01', '01'])
const minDate = new Date(2020, 0, 1)
const maxDate = new Date(2025, 5, 1)

const currentDate1 = ref(['2021', '01'])
const columnsType = ['year', 'month']

const currentDate2 = ref(['2021', '01'])
const columnsType2 = ['year', 'month']

const formatter = (type, option) => {
  if (type === 'year') {
    option.text += '年'
  }
  if (type === 'month') {
    option.text += '月'
  }
  return option
}

const currentDate3 = ref(['2021', '01'])
const columnsType3 = ['year', 'month']
const filter = (type, options) => {
  if (type === 'month') {
    return options.filter((option) => Number(option.value) % 6 === 0)
  }
  return options
}
</script>
