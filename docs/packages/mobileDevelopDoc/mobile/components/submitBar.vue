<template>
  <van-nav-bar title="submitBar" />

  <div class="h2">基础用法</div>
  <van-submit-bar :price="3050" button-text="提交订单" @submit="onSubmit" />

  <div class="h2">禁用状态</div>
  <van-submit-bar
    disabled
    :price="3050"
    button-text="提交订单"
    tip="你的收货地址不支持配送"
    tip-icon="info-o"
    @submit="onSubmit"
  />

  <div class="h2">加载状态</div>
  <van-submit-bar loading :price="3050" button-text="提交订单" @submit="onSubmit" />

  <div class="h2">高级用法</div>
  <van-submit-bar :price="3050" button-text="提交订单" @submit="onSubmit">
    <van-checkbox v-model="checked">全选</van-checkbox>
    <template #tip> 你的收货地址不支持配送, <span @click="onClickLink">修改地址</span> </template>
  </van-submit-bar>
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const onSubmit = () => showToast('点击按钮')

const onClickLink = () => showToast('修改地址')
const checked = ref(true)
</script>

<style lang="scss" scoped>
.van-safe-area-bottom {
  position: static;
}
</style>
