<template>
  <van-nav-bar title="tab" />

  <div class="h2">基础用法</div>
  <van-tabbar v-model="active">
    <van-tabbar-item icon="home-o">标签</van-tabbar-item>
    <van-tabbar-item icon="search">标签</van-tabbar-item>
    <van-tabbar-item icon="friends-o">标签</van-tabbar-item>
    <van-tabbar-item icon="setting-o">标签</van-tabbar-item>
  </van-tabbar>

  <div class="h2">通过名称匹配</div>
  <van-tabbar v-model="active1">
    <van-tabbar-item name="home" icon="home-o">标签</van-tabbar-item>
    <van-tabbar-item name="search" icon="search">标签</van-tabbar-item>
    <van-tabbar-item name="friends" icon="friends-o">标签</van-tabbar-item>
    <van-tabbar-item name="setting" icon="setting-o">标签</van-tabbar-item>
  </van-tabbar>

  <div class="h2">徽标提示</div>
  <van-tabbar v-model="active2">
    <van-tabbar-item icon="home-o">标签</van-tabbar-item>
    <van-tabbar-item icon="search" dot>标签</van-tabbar-item>
    <van-tabbar-item icon="friends-o" badge="5">标签</van-tabbar-item>
    <van-tabbar-item icon="setting-o" badge="20">标签</van-tabbar-item>
  </van-tabbar>

  <div class="h2">自定义图标</div>
  <van-tabbar v-model="active3">
    <van-tabbar-item badge="3">
      <span>自定义</span>
      <template #icon="props">
        <img :src="props.active ? icon.active : icon.inactive" />
      </template>
    </van-tabbar-item>
    <van-tabbar-item icon="search">标签</van-tabbar-item>
    <van-tabbar-item icon="setting-o">标签</van-tabbar-item>
  </van-tabbar>

  <div class="h2">自定义颜色</div>
  <van-tabbar v-model="active4" active-color="#ee0a24">
    <van-tabbar-item icon="home-o">标签</van-tabbar-item>
    <van-tabbar-item icon="search">标签</van-tabbar-item>
    <van-tabbar-item icon="friends-o">标签</van-tabbar-item>
    <van-tabbar-item icon="setting-o">标签</van-tabbar-item>
  </van-tabbar>

  <div class="h2">监听切换事件</div>
  <van-tabbar v-model="active5" @change="onChange">
    <van-tabbar-item icon="home-o">标签 1</van-tabbar-item>
    <van-tabbar-item icon="search">标签 2</van-tabbar-item>
    <van-tabbar-item icon="friends-o">标签 3</van-tabbar-item>
    <van-tabbar-item icon="setting-o">标签 4</van-tabbar-item>
  </van-tabbar>
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const active = ref(0)

const active1 = ref('home')

const active2 = ref(0)

const active3 = ref(0)

const icon = {
  active: 'https://fastly.jsdelivr.net/npm/@vant/assets/user-active.png',
  inactive: 'https://fastly.jsdelivr.net/npm/@vant/assets/user-inactive.png'
}

const active4 = ref(0)

const active5 = ref(0)

const onChange = (index) => showToast(`标签 ${index}`);
</script>

<style lang="scss" scoped>
:deep(.van-tabbar--fixed) {
  position: static;
}
</style>
