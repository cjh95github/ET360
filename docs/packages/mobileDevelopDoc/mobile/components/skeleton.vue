<template>
  <van-nav-bar title="skeleton" />

  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-skeleton title :row="3" />
  </div>

  <div class="h2">显示头像</div>
  <div class="wrapper">
    <van-skeleton title avatar :row="3" />
  </div>

  <div class="h2">展示子组件</div>
  <div class="wrapper">
    <van-switch v-model="checked" />
    <van-skeleton title avatar :row="3" :loading="loading">
      <div>实际内容</div>
    </van-skeleton>
  </div>

  <div class="h2">自定义展示内容</div>
  <div class="wrapper">
    <van-skeleton>
      <template #template>
        <div :style="{ display: 'flex', width: '100%' }">
          <van-skeleton-image />
          <div :style="{ flex: 1, marginLeft: '16px' }">
            <van-skeleton-paragraph row-width="60%" />
            <van-skeleton-paragraph />
            <van-skeleton-paragraph />
            <van-skeleton-paragraph />
          </div>
        </div>
      </template>
    </van-skeleton>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const loading = ref(true)

const checked = ref(false)

watch(checked, (val) => {
  loading.value = !val
})
</script>

<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}
</style>
