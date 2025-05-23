<template>
  <van-nav-bar title="tab" />

  <div class="h2">基础用法</div>
  <van-tabs v-model:active="active">
    <van-tab title="标签 1">内容 1</van-tab>
    <van-tab title="标签 2">内容 2</van-tab>
    <van-tab title="标签 3">内容 3</van-tab>
    <van-tab title="标签 4">内容 4</van-tab>
  </van-tabs>

  <div class="h2">通过名称匹配</div>
  <van-tabs v-model:active="activeName">
    <van-tab title="标签 1" name="a">内容 1</van-tab>
    <van-tab title="标签 2" name="b">内容 2</van-tab>
    <van-tab title="标签 3" name="c">内容 3</van-tab>
  </van-tabs>

  <div class="h2">标签栏滚动</div>
  <van-tabs v-model:active="active1">
    <van-tab v-for="index in 8" :title="'标签 ' + index"> 内容 {{ index }} </van-tab>
  </van-tabs>

  <div class="h2">禁用标签</div>
  <van-tabs v-model:active="active2">
    <van-tab title="标签 1">内容 1</van-tab>
    <van-tab title="标签 2" disabled>内容 2</van-tab>
    <van-tab title="标签 3">内容 3</van-tab>
  </van-tabs>

  <div class="h2">样式风格</div>
  <van-tabs v-model:active="active3" type="card">
    <van-tab title="标签 1">内容 1</van-tab>
    <van-tab title="标签 2">内容 2</van-tab>
    <van-tab title="标签 3">内容 3</van-tab>
  </van-tabs>

  <div class="h2">点击事件</div>
  <van-tabs v-model:active="active4" @click-tab="onClickTab">
    <van-tab title="标签 1">内容 1</van-tab>
    <van-tab title="标签 2">内容 2</van-tab>
  </van-tabs>

  <div class="h2">粘性布局</div>
  <van-tabs v-model:active="active5" sticky>
    <van-tab v-for="index in 4" :title="'标签 ' + index"> 内容 {{ index }} </van-tab>
  </van-tabs>

  <div class="h2">收缩布局</div>
  <van-tabs v-model:active="active6" shrink>
    <van-tab v-for="index in 4" :title="'标签 ' + index"> 内容 {{ index }} </van-tab>
  </van-tabs>

  <van-tabs v-model:active="active7" shrink type="card">
    <van-tab v-for="index in 4" :title="'标签 ' + index"> 内容 {{ index }} </van-tab>
  </van-tabs>

  <div class="h2">自定义标签</div>
  <van-tabs v-model:active="active8">
    <van-tab v-for="index in 2">
      <template #title><van-icon name="more-o" />标签</template>
      内容 {{ index }}
    </van-tab>
  </van-tabs>

  <div class="h2">切换动画</div>
  <van-tabs v-model:active="active9" animated>
    <van-tab v-for="index in 4" :title="'标签 ' + index"> 内容 {{ index }} </van-tab>
  </van-tabs>

  <div class="h2">滑动切换</div>
  <van-tabs v-model:active="active10" swipeable>
    <van-tab v-for="index in 4" :title="'标签 ' + index"> 内容 {{ index }} </van-tab>
  </van-tabs>

  <div class="h2">滚动导航</div>
  <van-tabs v-model:active="active11" scrollspy sticky>
    <van-tab v-for="index in 8" :title="'标签 ' + index"> 内容 {{ index }} </van-tab>
  </van-tabs>

  <div class="h2">异步切换</div>
  <van-tabs v-model:active="active12" :before-change="beforeChange">
    <van-tab v-for="index in 4" :title="'标签 ' + index"> 内容 {{ index }} </van-tab>
  </van-tabs>

  <div style="height: 500px"></div>
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const active = ref(0)

const activeName = ref('a')

const active1 = ref(0)

const active2 = ref(0)

const active3 = ref(0)

const active4 = ref(0)

const onClickTab = ({ title }) => showToast(title)

const active5 = ref(0)

const active6 = ref(0)

const active7 = ref(0)

const active8 = ref(0)

const active9 = ref(0)

const active10 = ref(0)

const active11 = ref(0)

const active12 = ref(0)

const beforeChange = (index) => {
  // 返回 false 表示阻止此次切换
  if (index === 1) {
    return false
  }

  // 返回 Promise 来执行异步逻辑
  return new Promise((resolve) => {
    // 在 resolve 函数中返回 true 或 false
    setTimeout(() => resolve(index !== 3), 1000)
  })
}
</script>
<style lang="scss" scoped>
  :deep(.van-tabs__content) {
    padding: 16px;
    background-color: white;
  }
</style>