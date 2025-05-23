<template>
  <van-nav-bar title="sidebar" />

  <div class="side-wrapper">
    <div class="side-inner">
      <div class="h2">基础用法</div>
      <van-sidebar v-model="active">
        <van-sidebar-item title="标签名称" />
        <van-sidebar-item title="标签名称" />
        <van-sidebar-item title="标签名称" />
      </van-sidebar>
    </div>
    <div class="side-inner">
      <div class="h2">徽标提示</div>
      <van-sidebar v-model="active1">
        <van-sidebar-item title="标签名称" dot />
        <van-sidebar-item title="标签名称" badge="5" />
        <van-sidebar-item title="标签名称" />
      </van-sidebar>
    </div>
  </div>

  <div class="side-wrapper">
    <div class="side-inner">
      <div class="h2">禁用选项</div>
      <van-sidebar v-model="active2">
        <van-sidebar-item title="标签名称" />
        <van-sidebar-item title="标签名称" disabled />
        <van-sidebar-item title="标签名称" />
      </van-sidebar>
    </div>
    <div class="side-inner">
      <div class="h2">监听切换事件</div>
      <van-sidebar v-model="active3" @change="onChange">
        <van-sidebar-item title="标签名 1" />
        <van-sidebar-item title="标签名 2" />
        <van-sidebar-item title="标签名 3" />
      </van-sidebar>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const active = ref(0)
const active1 = ref(0)

const active2 = ref(0)

const active3 = ref(0)

const onChange = (index) => showToast(`标签名 ${index + 1}`)
</script>

<style lang="scss" scoped>
.side-wrapper {
  display: flex;
  justify-content: space-around;
}
.side-inner{
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
