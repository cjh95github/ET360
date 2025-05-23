<template>
  <van-nav-bar title="slider" />

  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-slider v-model="value" @change="onChange" />
  </div>

  <div class="h2">双滑块</div>
  <div class="wrapper">
    <van-slider v-model="value1" range @change="onChange" />
  </div>

  <div class="h2">指定选择范围</div>
  <div class="wrapper">
    <van-slider v-model="value2" :min="-50" :max="50" />
  </div>

  <div class="h2">禁用</div>
  <div class="wrapper"><van-slider v-model="value3" disabled /></div>

  <div class="h2">指定步长</div>
  <div class="wrapper">
    <van-slider v-model="value4" :step="10" />
  </div>

  <div class="h2">自定义样式</div>
  <div class="wrapper">
    <van-slider v-model="value5" bar-height="4px" active-color="#ee0a24" />
  </div>

  <div class="h2">自定义按钮</div>
  <div class="wrapper">
    <van-slider v-model="value6">
      <template #button>
        <div class="custom-button">{{ value6 }}</div>
      </template>
    </van-slider>
  </div>

  <div class="h2">垂直方向</div>
  <div class="wrapper">
    <div :style="{ height: '150px' }">
      <van-slider v-model="value7" vertical @change="onChange" />
      <van-slider v-model="value8" range vertical style="margin-left: 100px" @change="onChange" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const value = ref(50)
const onChange = (value) => showToast('当前值：' + value)

const value1 = ref([10, 50])

const value2 = ref(30)

const value3 = ref(50)

const value4 = ref(20)

const value5 = ref(50)

const value6 = ref(50)

const value7 = ref(50)
const value8 = ref([10, 50])
</script>

<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}

.custom-button {
  width: 26px;
  color: #fff;
  font-size: 10px;
  line-height: 18px;
  text-align: center;
  background-color: var(--van-primary-color);
  border-radius: 100px;
}
</style>
