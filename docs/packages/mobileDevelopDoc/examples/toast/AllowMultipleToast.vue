<template>
  <van-space>
    <van-button @click="toast1">第一个 Toast</van-button>
    <van-button @click="toast2">第二个 Toast</van-button>
  </van-space>
</template>
<script setup>
import { showToast, allowMultipleToast } from '@design-middle-center/fuse-design-mobile'

let t1 = null
let t2 = null
allowMultipleToast()
const toast1 = () => {
  // t2 && t2.close()
  t1 = showToast('第一个 Toast')
}
const toast2 = () => {
  // t1 && t1.close()
  t2 = showToast('第二个 Toast')
}
</script>
