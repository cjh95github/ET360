<template>
  <van-nav-bar title="overlay" />
  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-button type="primary" text="显示遮罩层" @click="show = true" />
    <van-overlay :show="show" @click="show = false" />
  </div>

  <div class="h2">嵌入内容</div>
  <div class="wrapper">
    <van-button type="primary" text="嵌入内容" @click="show1 = true" />
    <van-overlay :show="show1" @click="show1 = false">
      <div class="inner">
        <div class="block" @click.stop />
      </div>
    </van-overlay>
  </div>

  <div class="h2">设置z-index</div>
  <div class="wrapper">
    <van-button type="primary" text="设置z-index" @click="show2 = true" />
    <van-overlay :show="show2" z-index="100" @click="show2 = false"/>
  </div>
</template>
<script setup>
import { ref } from 'vue'
const show = ref(false)

const show1 = ref(false)

const show2 = ref(false)
</script>

<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}
.inner {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}

.block {
  width: 120px;
  height: 120px;
  background-color: #fff;
}
</style>
