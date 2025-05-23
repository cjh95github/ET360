<template>
  <van-nav-bar title="area" />

  <div class="h2">基础用法</div>
  <van-area title="标题" :area-list="areaList" />

  <div class="h2">控制选中项</div>
  <van-area v-model="value" title="标题" :area-list="areaList" />

  <div class="h2">配置显示列</div>
  <van-area title="标题" :area-list="areaList" :columns-num="2" />

  <div class="h2">配置列占位提示文字</div>
  <van-area title="标题" :area-list="areaList" :columns-placeholder="['省份', '城市', '区县']" />
</template>

<script setup>
import { ref } from 'vue'
import { areaList } from '@design-middle-center/fuse-design-mobile/dataArea.js'

const value = ref('330302')
</script>
