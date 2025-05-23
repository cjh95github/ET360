<template>
  <van-nav-bar title="tag" />

  <div class="h2">基础用法</div>
  <van-cell title="primary 类型">
    <van-tag type="primary">标签</van-tag>
  </van-cell>
  <van-cell title="success 类型">
    <van-tag type="success">标签</van-tag>
  </van-cell>
  <van-cell title="danger 类型">
    <van-tag type="danger">标签</van-tag>
  </van-cell>
  <van-cell title="warning 类型">
    <van-tag type="warning">标签</van-tag>
  </van-cell>

  <div class="h2">样式风格</div>
  <van-cell title="空心样式">
    <van-tag plain type="primary">标签</van-tag>
  </van-cell>
  <van-cell title="圆角样式">
    <van-tag round type="primary">标签</van-tag>
  </van-cell>
  <van-cell title="标记样式">
    <van-tag mark type="primary">标签</van-tag>
  </van-cell>
  <van-cell title="可关闭标签">
    <van-tag :show="show" closeable size="medium" type="primary" @close="close"> 标签 </van-tag>
  </van-cell>

  <div class="h2">标签大小</div>
  <van-cell title="小号标签">
    <van-tag type="primary">标签</van-tag>
  </van-cell>
  <van-cell title="中号标签">
    <van-tag type="primary" size="medium">标签</van-tag>
  </van-cell>
  <van-cell title="大号标签">
    <van-tag type="primary" size="large">标签</van-tag>
  </van-cell>

  <div class="h2">自定义颜色</div>
  <van-cell title="背景颜色">
    <van-tag color="#7232dd">标签</van-tag>
  </van-cell>
  <van-cell title="文字颜色">
    <van-tag color="#ffe1e1" text-color="#ad0000">标签</van-tag>
  </van-cell>
  <van-cell title="空心颜色">
    <van-tag color="#7232dd" plain>标签</van-tag>
  </van-cell>
</template>

<script setup>
import { ref } from 'vue';

const show = ref(true);
const close = () => {
  show.value = false;
};
</script>
