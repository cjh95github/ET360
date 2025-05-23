<template>
  <van-nav-bar title="stepper" />

  <div class="h2"></div>
  <van-cell title="基本用法">
    <van-stepper v-model="value" />
  </van-cell>

  <van-cell title="步长设置">
    <van-stepper v-model="value1" step="2" />
  </van-cell>

  <van-cell title="限制输入范围">
    <van-stepper v-model="value2" min="5" max="8" />
  </van-cell>

  <van-cell title="限制输入整数">
    <van-stepper v-model="value3" integer />
  </van-cell>

  <van-cell title="禁用状态">
    <van-stepper v-model="value4" disabled />
  </van-cell>

  <van-cell title="禁用输入框">
    <van-stepper v-model="value5" disable-input />
  </van-cell>

  <van-cell title="固定小数位数">
    <van-stepper v-model="value6" step="0.2" :decimal-length="1" />
  </van-cell>

  <van-cell title="自定义大小">
    <van-stepper v-model="value7" input-width="40px" button-size="32px" />
  </van-cell>

  <van-cell title="异步变更">
    <van-stepper v-model="value8" :before-change="beforeChange" />
  </van-cell>

  <van-cell title="圆角风格">
    <van-stepper v-model="value9" theme="round" button-size="22" disable-input />
  </van-cell>
</template>

<script setup>
import { ref } from 'vue'
import { showLoadingToast, closeToast } from '@design-middle-center/fuse-design-mobile'

const value = ref(1)

const value1 = ref(1)

const value2 = ref(1)

const value3 = ref(1)

const value4 = ref(1)

const value5 = ref(1)

const value6 = ref(1)

const value7 = ref(1)

const value8 = ref(1)

const beforeChange = (value) => {
  showLoadingToast({ forbidClick: true })

  return new Promise((resolve) => {
    setTimeout(() => {
      closeToast()
      // 在 resolve 函数中返回 true 或 false
      resolve(true)
    }, 500)
  })
}

const value9 = ref(1)
</script>
