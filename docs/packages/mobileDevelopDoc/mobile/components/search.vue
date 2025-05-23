<template>
  <van-nav-bar title="search" />

  <div class="h2">基础用法</div>
  <van-search v-model="value" placeholder="请输入搜索关键词" />

  <div class="h2">事件监听</div>
  <form action="/">
    <van-search
      v-model="value1"
      show-action
      placeholder="请输入搜索关键词"
      @search="onSearch"
      @cancel="onCancel"
    />
  </form>

  <div class="h2">搜索框内容对齐</div>
  <van-search v-model="value2" placeholder="请输入搜索关键词" input-align="center" />

  <div class="h2">禁用搜索框</div>
  <van-search v-model="value3" disabled placeholder="请输入搜索关键词" />

  <div class="h2">自定义背景色</div>
  <van-search v-model="value4" shape="round" background="#4fc08d" placeholder="请输入搜索关键词" />

  <div class="h2">自定义按钮</div>
  <van-search
    v-model="value5"
    show-action
    label="地址"
    placeholder="请输入搜索关键词"
    @search="onSearch"
  >
    <template #action>
      <div @click="onClickButton">搜索</div>
    </template>
  </van-search>
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const value = ref('')

const value1 = ref('')
const onSearch = (val) => showToast(val)
const onCancel = () => showToast('取消')

const value2 = ref('')

const value3 = ref('')

const value4 = ref('')

const value5 = ref('')
const onClickButton = () => showToast(value5.value);
</script>
