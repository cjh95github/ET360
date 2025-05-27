<template>
  <van-nav-bar title="barrage" />
  <div class="h2">基础用法</div>
  <van-barrage v-model="list">
    <div class="video" style="width: 100%; height: 150px"></div>
  </van-barrage>
  <van-space style="margin-top: 10px">
    <van-button @click="add" type="primary" size="small"> 弹幕 </van-button>
  </van-space>

  <div class="h2">模拟视频弹幕</div>
  <van-barrage v-model="list1" ref="barrage" :auto-play="false">
    <div class="video" style="width: 100%; height: 150px"></div>
  </van-barrage>
  <van-space style="margin-top: 10px">
    <van-button @click="add1" type="primary" size="small" :disabled="!isPlay"> 弹幕 </van-button>
    <van-button @click="toggle()" size="small">
      {{ isPlay ? '暂停' : '开始' }}
    </van-button>
  </van-space>
</template>
<script setup>
import { ref, watch } from 'vue'
import { useToggle } from '@design-middle-center/fuse-design-mobile/useMethods.js'

const defaultList = [
  { id: 100, text: '轻量' },
  { id: 101, text: '可定制的' },
  { id: 102, text: '移动端' },
  { id: 103, text: 'Vue' },
  { id: 104, text: '组件库' },
  { id: 105, text: 'FuseDMUI' },
  { id: 106, text: '666' }
]

const list = ref([...defaultList])
const add = () => {
  list.value.push({ id: Math.random(), text: 'Barrage' })
}

const list1 = ref([...defaultList])
const barrage = ref()
const [isPlay, toggle] = useToggle(false)

const add1 = () => {
  list1.value.push({ id: Math.random(), text: 'Barrage' })
}

watch(isPlay, () => {
  if (isPlay.value) barrage.value?.play()
  else barrage.value?.pause()
})
</script>
