<template>
  <van-nav-bar title="divider" />

  <div class="h2">基础用法</div>
  <van-divider />

  <div class="h2">展示文本</div>
  <van-divider>文本</van-divider>

  <div class="h2">内容位置</div>
  <van-divider content-position="left">文本</van-divider>
  <van-divider content-position="right">文本</van-divider>

  <div class="h2">虚线</div>
  <van-divider dashed>文本</van-divider>

  <div class="h2">自定义样式</div>
  <van-divider :style="{ color: '#1989fa', borderColor: '#1989fa', padding: '0 16px' }">
    文本
  </van-divider>

  <div class="h2">垂直</div>
  <van-divider vertical />
  文本
  <van-divider vertical dashed />
  文本
  <van-divider vertical :hairline="false" />
  文本
  <van-divider vertical :style="{ borderColor: '#1989fa' }" />
</template>
