<template>
  <van-nav-bar title="rollingText" />

  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-rolling-text ref="rollingTextRef" :start-num="0" :target-num="123" :auto-start="false"/>
    <br />
    <van-button type="primary" @click="start">向下翻滚</van-button>
  </div>

  <div class="h2">设置翻滚方向</div>
  <div class="wrapper">
    <van-rolling-text ref="rollingTextRef1" :start-num="0" :target-num="432" direction="up" :auto-start="false"/>
    <br />
    <van-button type="primary" @click="start1">向上翻滚</van-button>
  </div>

  <div class="h2">设置各数位停止顺序</div>
  <div class="wrapper">
    <van-rolling-text ref="rollingTextRef2" :start-num="0" :target-num="54321" stop-order="rtl" :auto-start="false" />
    <br />
    <van-button type="primary" @click="start2">从个位停止</van-button>
  </div>

  <div class="h2">翻转非数字内容</div>
  <div class="wrapper">
    <van-rolling-text ref="rollingTextRef3" :text-list="textList" :duration="1" :auto-start="false"/>
    <br />
    <van-button type="primary" @click="start3">开始</van-button>
  </div>

  <div class="h2">自定义样式</div>
  <div class="wrapper">
    <van-rolling-text
      ref="rollingTextRef4"
      class="my-rolling-text"
      :height="54"
      :start-num="12345"
      :target-num="54321"
      :auto-start="false"
    />
    <br />
    <van-button style="margin-top: 16px" type="primary" @click="start4">开始</van-button>
  </div>

  <div class="h2">手动控制</div>
  <div class="wrapper">
    <van-rolling-text ref="rollingTextRef5" :start-num="0" :target-num="54321" :auto-start="false" />
    <van-grid clickable :column-num="3">
      <van-grid-item icon="play-circle-o" text="开始" @click="start5" />
      <van-grid-item icon="replay" text="重置" @click="reset5" />
    </van-grid>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const rollingTextRef = ref(null)

const start = () => {
  rollingTextRef.value.start()
}

const rollingTextRef1 = ref(null)

const start1 = () => {
  rollingTextRef1.value.start('up')
}

const rollingTextRef2 = ref(null)

const start2 = () => {
  rollingTextRef2.value.start('up', 'rtl')
}

const rollingTextRef3 = ref(null)

const textList = ['aaaaa', 'bbbbb', 'ccccc', 'ddddd', 'eeeee', 'fffff', 'ggggg']

const start3 = () => {
  rollingTextRef3.value.start()
}

const rollingTextRef4 = ref(null)

const start4 = () => {
  rollingTextRef4.value.start()
}

const rollingTextRef5 = ref(null)

const start5 = () => {
  rollingTextRef5.value.start()
}

const reset5 = () => {
  rollingTextRef5.value.reset()
}
</script>

<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}
.my-rolling-text {
  --van-rolling-text-background: #1989fa;
  --van-rolling-text-color: white;
  --van-rolling-text-font-size: 24px;
  --van-rolling-text-gap: 6px;
  --van-rolling-text-item-border-radius: 5px;
  --van-rolling-text-item-width: 40px;
}
</style>
