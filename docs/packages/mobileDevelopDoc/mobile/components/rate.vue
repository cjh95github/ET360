<template>
  <van-nav-bar title="rate" />

  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-rate v-model="value" />
  </div>

  <div class="h2">自定义图标</div>
  <div class="wrapper">
    <van-rate v-model="value1" icon="like" void-icon="like-o" />
  </div>

  <div class="h2">自定义样式</div>
  <div class="wrapper">
    <van-rate v-model="value2" :size="25" color="#ffd21e" void-icon="star" void-color="#eee" />
  </div>

  <div class="h2">半星</div>
  <div class="wrapper">
    <van-rate v-model="value3" allow-half />
  </div>

  <div class="h2">自定义数量</div>
  <div class="wrapper">
    <van-rate v-model="value4" :count="6" />
  </div>

  <div class="h2">可清空</div>
  <div class="wrapper">
    <van-rate v-model="value5" clearable />
  </div>

  <div class="h2">只读状态</div>
  <div class="wrapper">
    <van-rate v-model="value6" readonly />
  </div>

  <div class="h2">只读状态显示小数</div>
  <div class="wrapper">
    <van-rate v-model="value7" readonly allow-half />
  </div>

  <div class="h2">监听 change 事件</div>
  <div class="wrapper">
    <van-rate v-model="value8" @change="onChange" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const value = ref(3)

const value1 = ref(3)

const value2 = ref(3)

const value3 = ref(2.5)

const value4 = ref(3)

const value5 = ref(3)

const value6 = ref(3)

const value7 = ref(3.3)

const value8 = ref(3)

const onChange = (value) => {
  showToast('当前值：' + value);
}
</script>

<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}
</style>
