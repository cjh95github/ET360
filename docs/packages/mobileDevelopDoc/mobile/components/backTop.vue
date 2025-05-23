<template>
  <van-nav-bar title="backTop" />

  <van-tabs v-model:active="active">
    <van-tab title="基础用法" name="1">
      <van-list>
        <van-cell v-for="item in 50" :key="item" :title="item" />
      </van-list>
    </van-tab>
    <van-tab title="自定义位置" name="2">
      <van-list>
        <van-cell v-for="item in 50" :key="item" :title="item" />
      </van-list>
    </van-tab>
    <van-tab title="自定义内容" name="3"
      ><van-list> <van-cell v-for="item in 50" :key="item" :title="item" /> </van-list
    ></van-tab>
    <van-tab title="设置滚动目标" name="4">
      <div class="top-container">
        <van-cell v-for="item in 50" :key="item" :title="item" />
        <van-back-top target=".top-container" bottom="40vh" v-if="active === '4'" />
      </div>
    </van-tab>
    <van-tab title="瞬间滚动" name="5">
      <van-list> <van-cell v-for="item in 50" :key="item" :title="item" /> </van-list>
    </van-tab>
  </van-tabs>
  <van-back-top v-if="active === '1'" />
  <van-back-top right="15vw" bottom="10vh" v-if="active === '2'" />
  <van-back-top style="width: 80px" v-if="active === '3'">返回顶部</van-back-top>
  <van-back-top immediate v-if="active === '5'" />
</template>

<script setup>
import { ref } from 'vue'

const active = ref('1')
</script>

<style lang="scss" scoped>
.top-container {
  height: 60vh;
  overflow: auto;
}
</style>
