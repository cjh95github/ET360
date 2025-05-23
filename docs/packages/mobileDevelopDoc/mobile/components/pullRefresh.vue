<template>
  <van-nav-bar title="pullRefresh" />
  <van-tabs v-model:active="active">
    <van-tab title="基础用法" name="1">
      <van-pull-refresh v-model="loading" @refresh="onRefresh">
        <p class="content">刷新次数: {{ count }}</p>
      </van-pull-refresh>
    </van-tab>
    <van-tab title="成功提示" name="2">
      <van-pull-refresh v-model="isLoading" success-text="刷新成功" @refresh="onRefresh">
        <p class="content">刷新次数: {{ count }}</p>
      </van-pull-refresh>
    </van-tab>
    <van-tab title="自定义提示" name="3">
      <van-pull-refresh v-model="isLoading1" :head-height="80" @refresh="onRefresh">
        <!-- 下拉提示，通过 scale 实现一个缩放效果 -->
        <template #pulling="props">
          <img
            class="doge"
            src="https://fastly.jsdelivr.net/npm/@vant/assets/doge.png"
            :style="{ transform: `scale(${props.distance / 80})` }"
          />
        </template>

        <!-- 释放提示 -->
        <template #loosing>
          <img class="doge" src="https://fastly.jsdelivr.net/npm/@vant/assets/doge.png" />
        </template>

        <!-- 加载提示 -->
        <template #loading>
          <img class="doge" src="https://fastly.jsdelivr.net/npm/@vant/assets/doge-fire.jpeg" />
        </template>
        <p class="content">刷新次数: {{ count }}</p>
      </van-pull-refresh>
    </van-tab>
  </van-tabs>
</template>
<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const active = ref('1')

const count = ref(0)
const loading = ref(false)
const onRefresh = () => {
  setTimeout(() => {
    showToast('刷新成功')
    loading.value = false
    isLoading.value = false
    isLoading1.value = false
    count.value++
  }, 1000)
}

const isLoading = ref(false)

const isLoading1 = ref(false)
</script>

<style lang="scss" scoped>
.content {
  height: 500px;
}
.doge {
  width: 140px;
  height: 72px;
  margin: 8px auto;
  border-radius: 4px;
}
</style>
