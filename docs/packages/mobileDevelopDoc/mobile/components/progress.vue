<template>
  <van-nav-bar title="progress" />

  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-progress :percentage="50" />
  </div>

  <div class="h2">线条粗细</div>
  <div class="wrapper">
    <van-progress :percentage="50" stroke-width="8" />
  </div>

  <div class="h2">置灰</div>
  <div class="wrapper">
    <van-progress inactive :percentage="50" />
  </div>

  <div class="h2">样式定制</div>
  <div class="wrapper">
    <van-space direction="vertical" fill>
      <van-progress pivot-text="橙色" color="#f2826a" :percentage="25" />
      <van-progress pivot-text="红色" color="#ee0a24" :percentage="50" />
      <van-progress
        :percentage="75"
        pivot-text="紫色"
        pivot-color="#7232dd"
        color="linear-gradient(to right, #be99ff, #7232dd)"
      />
    </van-space>
  </div>

  <div class="h2">过度效果</div>
  <div class="wrapper">
    <van-progress :percentage="percentage" />
    <van-space style="margin-top: 16px">
      <van-button type="primary" size="small" @click="percentage < 100 && (percentage += 10)">增加</van-button>
      <van-button type="danger" size="small" @click="percentage > 0 && (percentage -= 10)">减少</van-button>
    </van-space>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const percentage = ref(50);
</script>

<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}
</style>
