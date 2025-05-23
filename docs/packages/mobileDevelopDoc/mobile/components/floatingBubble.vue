<template>
  <van-nav-bar title="floatingBubble" />
  <van-tabs v-model:active="active">
    <van-tab title="基础用法" name="1">
      <van-floating-bubble icon="chat" @click="onClick" v-if="active === '1'" />
      <div class="content">在 x 轴默认位置，允许 y 轴方向拖拽</div>
    </van-tab>
    <van-tab title="自定义锚点" name="2">
      <van-floating-bubble axis="xy" icon="chat" magnetic="x" @offset-change="onOffsetChange" v-if="active === '2'" />
      <div class="content">允许 x 和 y 轴方向拖拽，吸附到 x 轴方向最近一边</div>
    </van-tab>
    <van-tab title="头部拖拽" name="3">
      <van-floating-bubble v-model:offset="offset" axis="xy" icon="chat" v-if="active === '3'" />
      <div class="content">使用 offset 控制位置， x：200 y: 400</div>
    </van-tab>
  </van-tabs>
</template>
<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const active = ref('1')

const onClick = () => {
  showToast('点击气泡')
}

const onOffsetChange = (offset) => {
  showToast(`x: ${offset.x.toFixed(0)}, y: ${offset.y.toFixed(0)}`)
}

const offset = ref({ x: 200, y: 400 })
</script>
<style lang="scss" scoped>
.content{
  text-align: center;
  margin-top: 100px;
  color: #666;
}
</style>
