<template>
  <van-nav-bar title="steps" />

  <div class="h2">基础用法</div>
  <van-steps :active="active">
    <van-step>买家下单</van-step>
    <van-step>商家接单</van-step>
    <van-step>买家提货</van-step>
    <van-step>交易完成</van-step>
  </van-steps>

  <div class="h2">自定义样式</div>
  <van-steps :active="active1" active-icon="success" active-color="#07c160">
    <van-step>买家下单</van-step>
    <van-step>商家接单</van-step>
    <van-step>买家提货</van-step>
    <van-step>交易完成</van-step>
  </van-steps>

  <div class="h2">竖向步骤条</div>
  <van-steps direction="vertical" :active="0">
    <van-step>
      <h3>【城市】物流状态1</h3>
      <p>2016-07-12 12:40</p>
    </van-step>
    <van-step>
      <h3>【城市】物流状态2</h3>
      <p>2016-07-11 10:00</p>
    </van-step>
    <van-step>
      <h3>快件已发货</h3>
      <p>2016-07-10 09:30</p>
    </van-step>
  </van-steps>
</template>

<script setup>
import { ref } from 'vue'

const active = ref(1)

const active1 = ref(2)
</script>

<style lang="scss" scoped>
  :deep(.van-step__title) {
    h3 {
      margin-top: 0;
      font-size: 14px;
    }
    p {
      margin: 0;
    }
  }
</style>