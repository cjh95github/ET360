<template>
  <van-nav-bar title="pagination" />

  <div class="h2">基础用法</div>
  <van-pagination v-model="currentPage" :total-items="24" :items-per-page="5" />

  <div class="h2">简单模式</div>
  <van-pagination v-model="currentPage1" :page-count="12" mode="simple" />

  <div class="h2">省略号</div>
  <van-pagination v-model="currentPage2" :total-items="125" :show-page-size="3" force-ellipses />

  <div class="h2">自定义按钮</div>
  <van-pagination v-model="currentPage3" :total-items="50" :show-page-size="5">
    <template #prev-text>
      <van-icon name="arrow-left" />
    </template>
    <template #next-text>
      <van-icon name="arrow" />
    </template>
    <template #page="{ text }">{{ text }}</template>
  </van-pagination>
</template>

<script setup>
import { ref } from 'vue'

const currentPage = ref(1)

const currentPage1 = ref(1)

const currentPage2 = ref(1)

const currentPage3 = ref(1)
</script>

<style lang="scss" scoped>
:deep(.van-pagination__item) {
  margin-top: 0;
}
</style>
