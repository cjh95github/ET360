<template>
  <van-nav-bar title="lazyload" />

  <div class="h2">基础用法</div>
  <img v-for="img in imageList" v-lazy="img" />

  <div class="h2">背景图懒加载</div>
  <div
    style="width: 100%; height: 250px; background-size: cover"
    v-for="img in imageList1"
    v-lazy:background-image="img"
  />

  <div class="h2">懒加载模块</div>
  <lazy-component>
    <img v-for="img in imageList2" v-lazy="img" />
  </lazy-component>
</template>

<script setup>
import { ref } from 'vue'

const imageList = [
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg'
]

const imageList1 = [
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-5.jpeg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-6.jpeg'
]

const imageList2 = ['https://fastly.jsdelivr.net/npm/@vant/assets/apple-8.jpeg', 'https://fastly.jsdelivr.net/npm/@vant/assets/apple-7.jpeg']
</script>
