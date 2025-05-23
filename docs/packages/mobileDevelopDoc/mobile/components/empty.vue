<template>
  <van-nav-bar title="empty" />

  <div class="h2">基础用法</div>
  <van-empty description="描述文字" />

  <div class="h2">图片类型</div>

  <van-tabs v-model:active="active">
    <van-tab title="通用错误">
      <!-- 通用错误 -->
      <van-empty image="error" description="描述文字" />
    </van-tab>
    <van-tab title="网络错误"
      ><!-- 网络错误 -->
      <van-empty image="network" description="描述文字"
    /></van-tab>
    <van-tab title="搜索提示">
      <!-- 搜索提示 -->
      <van-empty image="search" description="描述文字" />
    </van-tab>
  </van-tabs>

  <div class="h2">自定义大小</div>
  <van-empty :image-size="[60, 40]" description="描述文字" />

  <div class="h2">自定义图片</div>
  <van-empty
    image="https://fastly.jsdelivr.net/npm/@vant/assets/custom-empty-image.png"
    image-size="80"
    description="描述文字"
  />

  <div class="h2">底部内容</div>
  <van-empty description="描述文字">
    <van-button round type="primary" class="bottom-button">按钮</van-button>
  </van-empty>
</template>

<script setup>
import { ref } from 'vue'

const active = ref(0)
</script>

<style lang="scss" scoped>
.bottom-button {
  width: 160px;
  height: 40px;
}
</style>
