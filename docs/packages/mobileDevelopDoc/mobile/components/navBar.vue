<template>
  <van-nav-bar title="navBar" />

  <div class="h2">基础用法</div>
  <van-nav-bar title="标题" />

  <div class="h2">返回上级</div>
  <van-nav-bar title="标题" left-text="返回" left-arrow @click-left="onClickLeft" />

  <div class="h2">右侧按钮</div>
  <van-nav-bar
    title="标题"
    left-text="返回"
    right-text="按钮"
    left-arrow
    @click-left="onClickLeft1"
    @click-right="onClickRight"
  />

  <div class="h2">使用插槽</div>
  <van-nav-bar title="标题" left-text="返回" left-arrow>
    <template #right>
      <van-icon name="search" size="18" />
    </template>
  </van-nav-bar>

  <div class="h2">禁用按钮</div>
  <van-nav-bar
    title="标题"
    left-text="返回"
    right-text="按钮"
    left-arrow
    left-disabled
    right-disabled
  />
</template>

<script setup>
import { showToast } from '@design-middle-center/fuse-design-mobile'

const onClickLeft = () => history.back()

const onClickLeft1 = () => history.back()
const onClickRight = () => showToast('按钮')
</script>
