<template>
  <van-nav-bar title="swipeCell" />
  <div class="h2">基础用法</div>
  <van-swipe-cell>
    <template #left>
      <van-button square type="primary" text="选择" />
    </template>
    <van-cell :border="false" title="单元格" value="内容" />
    <template #right>
      <van-button square type="danger" text="删除" />
      <van-button square type="primary" text="收藏" />
    </template>
  </van-swipe-cell>

  <div class="h2">自定义内容</div>
  <van-swipe-cell>
    <van-card
      num="2"
      price="2.00"
      desc="描述信息"
      title="商品标题"
      class="goods-card"
      thumb="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
    />
    <template #right>
      <van-button square text="删除" type="danger" class="delete-button" />
    </template>
  </van-swipe-cell>

  <div class="h2">异步关闭</div>
  <van-swipe-cell :before-close="beforeClose">
    <template #left>
      <van-button square type="primary" text="选择" />
    </template>
    <van-cell :border="false" title="单元格" value="内容" />
    <template #right>
      <van-button square type="danger" text="删除" />
    </template>
  </van-swipe-cell>
</template>

<script setup>
import { showConfirmDialog } from '@design-middle-center/fuse-design-mobile';

const beforeClose = ({ position }) => {
  switch (position) {
    case 'left':
    case 'cell':
    case 'outside':
      return true
    case 'right':
      return new Promise((resolve) => {
        showConfirmDialog({
          title: '确定删除吗？'
        })
          .then(() => resolve(true))
          .catch(() => resolve(false))
      })
  }
}
</script>

<style lang="scss" scoped>
.goods-card {
  margin: 0;
  background-color: white;
}

.delete-button {
  height: 100%;
}
</style>
