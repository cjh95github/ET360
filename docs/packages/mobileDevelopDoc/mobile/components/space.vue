<template>
  <van-nav-bar title="space" />
  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-space>
      <van-button type="primary">按钮</van-button>
      <van-button type="primary">按钮</van-button>
      <van-button type="primary">按钮</van-button>
      <van-button type="primary">按钮</van-button>
    </van-space>
  </div>

  <div class="h2">垂直排列</div>
  <div class="wrapper">
    <van-space direction="vertical" fill>
      <van-button type="primary" block>按钮</van-button>
      <van-button type="primary" block>按钮</van-button>
      <van-button type="primary" block>按钮</van-button>
    </van-space>
  </div>

  <div class="h2">自定义间距</div>
  <div class="wrapper">
    <!-- 20px -->
    <van-space :size="20">
      <van-button type="primary">按钮</van-button>
      <van-button type="primary">按钮</van-button>
      <van-button type="primary">按钮</van-button>
    </van-space>
    <div style="margin-bottom: 10px"></div>
    <!-- 2rem -->
    <van-space size="2rem">
      <van-button type="primary">按钮</van-button>
      <van-button type="primary">按钮</van-button>
      <van-button type="primary">按钮</van-button>
    </van-space>
  </div>

  <div class="h2">对齐方式</div>
  <div class="wrapper">
    <van-radio-group v-model="align" direction="horizontal" style="margin-bottom: 16px">
      <van-radio name="start">start</van-radio>
      <van-radio name="center">center</van-radio>
      <van-radio name="end">end</van-radio>
      <van-radio name="baseline">baseline</van-radio>
    </van-radio-group>

    <van-space :align="align" style="padding: 16px; background: #f3f2f5">
      <van-button type="primary">{{ align }}</van-button>
      <div style="padding: 40px 20px; background: #fff">Block</div>
    </van-space>
  </div>

  <div class="h2">自动换行</div>
  <div class="wrapper">
    <van-space wrap>
      <van-button type="primary" block>按钮</van-button>
      <van-button type="primary" block>按钮</van-button>
      <van-button type="primary" block>按钮</van-button>
      <van-button type="primary" block>按钮</van-button>
      <van-button type="primary" block>按钮</van-button>
      <van-button type="primary" block>按钮</van-button>
      <van-button type="primary" block>按钮</van-button>
      <van-button type="primary" block>按钮</van-button>
    </van-space>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const align = ref('center')
</script>

<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}
</style>
