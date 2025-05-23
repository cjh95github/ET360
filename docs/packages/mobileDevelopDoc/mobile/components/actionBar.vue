<template>
  <van-nav-bar title="actionBar" />

  <div class="h2">基础用法</div>
  <van-action-bar>
    <van-action-bar-icon icon="chat-o" text="客服" @click="onClickIcon" />
    <van-action-bar-icon icon="cart-o" text="购物车" @click="onClickIcon" />
    <van-action-bar-icon icon="shop-o" text="店铺" @click="onClickIcon" />
    <van-action-bar-button type="danger" text="立即购买" @click="onClickButton" />
  </van-action-bar>

  <div class="h2">徽标提示</div>
  <van-action-bar>
    <van-action-bar-icon icon="chat-o" text="客服" dot />
    <van-action-bar-icon icon="cart-o" text="购物车" badge="5" />
    <van-action-bar-icon icon="shop-o" text="店铺" badge="12" />
    <van-action-bar-button type="warning" text="加入购物车" />
    <van-action-bar-button type="danger" text="立即购买" />
  </van-action-bar>

  <div class="h2">自定义图标颜色</div>
  <van-action-bar>
    <van-action-bar-icon icon="chat-o" text="客服" color="#ee0a24" />
    <van-action-bar-icon icon="cart-o" text="购物车" />
    <van-action-bar-icon icon="star" text="已收藏" color="#ff5000" />
    <van-action-bar-button type="warning" text="加入购物车" />
    <van-action-bar-button type="danger" text="立即购买" />
  </van-action-bar>

  <div class="h2">自定义按钮颜色</div>
  <van-action-bar>
    <van-action-bar-icon icon="chat-o" text="客服" />
    <van-action-bar-icon icon="shop-o" text="店铺" />
    <van-action-bar-button color="#be99ff" type="warning" text="加入购物车" />
    <van-action-bar-button color="#7232dd" type="danger" text="立即购买" />
  </van-action-bar>
</template>

<script setup>
import { showToast } from '@design-middle-center/fuse-design-mobile'

const onClickIcon = () => showToast('点击图标')
const onClickButton = () => showToast('点击按钮')
</script>

<style lang="scss" scoped>
:deep(.van-action-bar.van-safe-area-bottom) {
  position: static;
}
</style>
