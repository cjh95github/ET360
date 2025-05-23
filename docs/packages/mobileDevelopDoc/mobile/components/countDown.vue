<template>
  <van-nav-bar title="countDown" />

  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-count-down :time="time" />
  </div>

  <div class="h2">自定义格式</div>
  <div class="wrapper">
    <van-count-down :time="time1" format="DD 天 HH 时 mm 分 ss 秒" />
  </div>

  <div class="h2">毫秒级渲染</div>
  <div class="wrapper">
    <van-count-down millisecond :time="time2" format="HH:mm:ss:SS" />
  </div>

  <div class="h2">自定义样式</div>
  <div class="wrapper">
    <van-count-down :time="time3">
      <template #default="timeData">
        <span class="block">{{ timeData.hours }}</span>
        <span class="colon">:</span>
        <span class="block">{{ timeData.minutes }}</span>
        <span class="colon">:</span>
        <span class="block">{{ timeData.seconds }}</span>
      </template>
    </van-count-down>
  </div>

  <div class="h2">手动控制</div>
  <div class="wrapper">
    <van-count-down
      ref="countDown"
      millisecond
      :time="3000"
      :auto-start="false"
      format="ss:SSS"
      @finish="onFinish"
    />
    <van-grid clickable>
      <van-grid-item text="开始" icon="play-circle-o" @click="start" />
      <van-grid-item text="暂停" icon="pause-circle-o" @click="pause" />
      <van-grid-item text="重置" icon="replay" @click="reset" />
    </van-grid>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const time = ref(30 * 60 * 60 * 1000)

const time1 = ref(24 * 60 * 60 * 1000)

const time2 = ref(30 * 60 * 60 * 1000)

const time3 = ref(30 * 60 * 60 * 1000)

const countDown = ref(null)

const start = () => {
  countDown.value.start()
}
const pause = () => {
  countDown.value.pause()
}
const reset = () => {
  countDown.value.reset()
}
const onFinish = () => showToast('倒计时结束')
</script>

<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}
.colon {
  display: inline-block;
  margin: 0 4px;
  color: #1989fa;
}
.block {
  display: inline-block;
  width: 22px;
  color: #fff;
  font-size: 12px;
  text-align: center;
  background-color: #1989fa;
}
</style>
