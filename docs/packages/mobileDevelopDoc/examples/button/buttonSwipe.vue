<template>
  <van-button type="danger" round>
    <van-swipe
      vertical
      class="notice-swipe"
      :autoplay="2000"
      :touchable="false"
      :show-indicators="false"
    >
      <van-swipe-item>做任务</van-swipe-item>
      <van-swipe-item>抽大奖</van-swipe-item>
    </van-swipe>
  </van-button>
</template>
<style>
  .notice-swipe {
    height: 40px;
    line-height: 40px;
  }
</style>