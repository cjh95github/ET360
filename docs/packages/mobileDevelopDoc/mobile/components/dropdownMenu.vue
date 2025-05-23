<template>
  <van-nav-bar title="dropdownMenu" />
  <div class="h2">基础用法</div>
  <van-dropdown-menu>
    <van-dropdown-item v-model="value1" :options="option1" />
    <van-dropdown-item v-model="value2" :options="option2" />
  </van-dropdown-menu>

  <div class="h2">自定义菜单内容</div>
  <van-dropdown-menu ref="menuRef">
    <van-dropdown-item v-model="value3" :options="option1" />
    <van-dropdown-item title="筛选" ref="itemRef">
      <van-cell center title="包邮">
        <template #right-icon>
          <van-switch v-model="switch1" />
        </template>
      </van-cell>
      <van-cell center title="团购">
        <template #right-icon>
          <van-switch v-model="switch2" />
        </template>
      </van-cell>
      <div style="padding: 5px 16px">
        <van-button type="primary" block round @click="onConfirm"> 确认 </van-button>
      </div>
    </van-dropdown-item>
  </van-dropdown-menu>

  <div class="h2">自定义选中态颜色</div>
  <van-dropdown-menu active-color="#ee0a24">
    <van-dropdown-item v-model="value4" :options="option1" />
    <van-dropdown-item v-model="value5" :options="option2" />
  </van-dropdown-menu>

  <div class="h2">横向滚动</div>
  <van-dropdown-menu swipe-threshold="4">
    <van-dropdown-item v-model="value6" :options="option1" />
    <van-dropdown-item v-model="value7" :options="option2" />
    <van-dropdown-item v-model="value8" :options="option2" />
    <van-dropdown-item v-model="value9" :options="option2" />
    <van-dropdown-item v-model="value10" :options="option2" />
  </van-dropdown-menu>

  <div class="h2">向上展开</div>
  <van-dropdown-menu direction="up">
  <van-dropdown-item v-model="value11" :options="option1" />
  <van-dropdown-item v-model="value12" :options="option2" />
</van-dropdown-menu>

<div class="h2">禁用菜单</div>
<van-dropdown-menu>
  <van-dropdown-item v-model="value13" disabled :options="option1" />
  <van-dropdown-item v-model="value14" disabled :options="option2" />
</van-dropdown-menu>
</template>
<script setup>
import { ref } from 'vue'

const value1 = ref(0)
const value2 = ref('a')
const option1 = [
  { text: '全部商品', value: 0 },
  { text: '新款商品', value: 1 },
  { text: '活动商品', value: 2 }
]
const option2 = [
  { text: '默认排序', value: 'a' },
  { text: '好评排序', value: 'b' },
  { text: '销量排序', value: 'c' }
]

const menuRef = ref(null);
const itemRef = ref(null);
const value3 = ref(0);
const switch1 = ref(true);
const switch2 = ref(false);
const onConfirm = () => {
  itemRef.value.toggle();
  // 或者
  // menuRef.value.close();
};

const value4 = ref(0)
const value5 = ref('a')

const value6 = ref(0)
const value7 = ref('a')
const value8 = ref('a')
const value9 = ref('a')
const value10 = ref('a')

const value11 = ref(0)
const value12 = ref('a')

const value13 = ref(0)
const value14 = ref('a')
</script>
