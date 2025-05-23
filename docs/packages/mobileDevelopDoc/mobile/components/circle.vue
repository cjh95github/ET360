<template>
  <van-nav-bar title="circle" />

  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-circle v-model:current-rate="currentRate" :rate="rate" :speed="100" :text="text" />
  </div>

  <div class="h2">样式定制</div>
  <div class="wrapper">
    <van-space wrap>
      <van-circle
        v-model:current-rate="currentRate"
        :rate="rate"
        :stroke-width="60"
        text="宽度定制"
      />
      <van-circle
        v-model:current-rate="currentRate"
        :rate="rate"
        layer-color="#ebedf0"
        text="颜色定制"
      />
      <van-circle
        v-model:current-rate="currentRate"
        :rate="rate"
        :color="gradientColor"
        text="渐变色"
      />
      <van-circle
        v-model:current-rate="currentRate"
        :rate="rate"
        :clockwise="false"
        text="逆时针方向"
      />
      <van-circle v-model:current-rate="currentRate" :rate="rate" size="120px" text="大小定制" />
    </van-space>

    <van-space>
      <van-button size="small" type="primary" @click="rate <= 100 ? (rate += 10) : ''"
        >增加</van-button
      >
      <van-button size="small" type="danger" @click="rate >= 0 ? (rate -= 10) : ''"
        >减少</van-button
      >
    </van-space>
  </div>

  <div class="h2">起始位置</div>
  <div class="wrapper">
    <van-space>
      <van-circle
        v-model:current-rate="currentRate"
        :rate="rate"
        text="左侧"
        start-position="left"
      />
      <van-circle
        v-model:current-rate="currentRate"
        :rate="rate"
        text="右侧"
        start-position="right"
      />
      <van-circle
        v-model:current-rate="currentRate"
        :rate="rate"
        text="底部"
        start-position="bottom"
      />
    </van-space>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const currentRate = ref(0)
const text = computed(() => currentRate.value.toFixed(0) + '%')

const rate = ref(70)

const gradientColor = {
  '0%': '#3fecff',
  '100%': '#6149f6'
}
</script>

<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}
</style>
