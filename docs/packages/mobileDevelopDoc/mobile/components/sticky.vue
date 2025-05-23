<template>
  <van-nav-bar title="sticky" />

  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-sticky>
      <van-button type="primary">基础用法</van-button>
    </van-sticky>
  </div>

  <div class="h2">吸顶距离</div>
  <div class="wrapper">
    <van-sticky :offset-top="50">
      <van-button style="margin-left: 100px" type="primary">吸顶距离</van-button>
    </van-sticky>
  </div>

  <div class="h2">指定容器</div>
  <div class="wrapper">
    <div ref="container" style="height: 150px; background-color: white">
      <van-sticky :container="container">
        <van-button style="margin-left: 200px" type="warning">指定容器</van-button>
      </van-sticky>
    </div>
  </div>

  <div style="height: 200px"></div>
  <div class="h2">吸底距离</div>
  <div class="wrapper">
    <van-sticky :offset-bottom="20" position="bottom">
      <van-button type="primary">吸底距离</van-button>
    </van-sticky>
  </div>

  <div style="height: 800px"></div>
</template>

<script setup>
import { ref } from 'vue'

const container = ref(null)

const container1 = ref(null)
</script>

<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}
</style>
