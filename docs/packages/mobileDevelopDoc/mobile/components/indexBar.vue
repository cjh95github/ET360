<template>
  <van-nav-bar title="indexBar" />

  <van-tabs v-model:active="active">
    <van-tab title="基础用法">
      <van-index-bar>
        <template v-for="i in 26">
          <van-index-anchor :index="String.fromCharCode(64 + i)" />
          <van-cell title="文本" />
          <van-cell title="文本" />
          <van-cell title="文本" />
        </template>
      </van-index-bar>
    </van-tab>
    <van-tab title="自定义索引列表">
      <van-index-bar :index-list="indexList">
        <template v-for="i in indexList">
          <van-index-anchor :index="i.toString()">标题{{ i }}</van-index-anchor>
          <van-cell title="文本" />
          <van-cell title="文本" />
          <van-cell title="文本" />
        </template>
      </van-index-bar>
    </van-tab>
  </van-tabs>
</template>

<script setup>
import { ref } from 'vue'

const active = ref(0)

const indexList = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
</script>
