<template>
  <van-nav-bar title="layout" />
  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-row>
      <van-col span="8">span: 8</van-col>
      <van-col span="8">span: 8</van-col>
      <van-col span="8">span: 8</van-col>
    </van-row>

    <van-row>
      <van-col span="4">span: 4</van-col>
      <van-col span="10" offset="4">offset: 4, span: 10</van-col>
    </van-row>

    <van-row>
      <van-col offset="12" span="12">offset: 12, span: 12</van-col>
    </van-row>
  </div>
  <div class="h2">在列元素之间增加间距</div>
  <div class="wrapper">
    <van-row gutter="20">
      <van-col span="8">span: 8</van-col>
      <van-col span="8">span: 8</van-col>
      <van-col span="8">span: 8</van-col>
    </van-row>
  </div>
  <div class="h2">垂直间距</div>
  <div class="wrapper">
    <!-- 设置垂直间距 -->
    <van-row :gutter="[20, 20]">
      <van-col span="12">span: 12</van-col>
      <van-col span="12">span: 12</van-col>
      <van-col span="12">span: 12</van-col>
      <van-col span="12">span: 12</van-col>
    </van-row>
  </div>
  <div class="h2">对齐方式</div>
  <div class="wrapper">
    <!-- 居中 -->
    <van-row justify="center">
      <van-col span="6">span: 6</van-col>
      <van-col span="6">span: 6</van-col>
      <van-col span="6">span: 6</van-col>
    </van-row>

    <!-- 右对齐 -->
    <van-row justify="end">
      <van-col span="6">span: 6</van-col>
      <van-col span="6">span: 6</van-col>
      <van-col span="6">span: 6</van-col>
    </van-row>

    <!-- 两端对齐 -->
    <van-row justify="space-between">
      <van-col span="6">span: 6</van-col>
      <van-col span="6">span: 6</van-col>
      <van-col span="6">span: 6</van-col>
    </van-row>

    <!-- 每个元素的两侧间隔相等 -->
    <van-row justify="space-around">
      <van-col span="6">span: 6</van-col>
      <van-col span="6">span: 6</van-col>
      <van-col span="6">span: 6</van-col>
    </van-row>
  </div>
</template>
<style lang="scss" scoped>
:deep(.van-row) {
  margin-bottom: 10px;
  &:last-child {
    margin-bottom: 0;
  }
}
:deep(.van-col) {
  text-align: center;
  color: white;
  height: 30px;
  line-height: 30px;
  &:nth-of-type(odd) {
    background-color: #39a9ed;
  }
  &:nth-of-type(even) {
    background-color: #66c6f2;
  }
}
.wrapper {
  padding: 0 16px;
}
</style>
