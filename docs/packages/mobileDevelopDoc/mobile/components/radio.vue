<template>
  <van-nav-bar title="radio" />

  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-radio-group v-model="checked">
      <van-radio name="1">单选框 1</van-radio>
      <van-radio name="2">单选框 2</van-radio>
    </van-radio-group>
  </div>

  <div class="h2">水平排列</div>
  <div class="wrapper">
    <van-radio-group v-model="checked1" direction="horizontal">
      <van-radio name="1">单选框 1</van-radio>
      <van-radio name="2">单选框 2</van-radio>
    </van-radio-group>
  </div>

  <div class="h2">禁用状态</div>
  <div class="wrapper">
    <van-radio-group v-model="checked2" disabled>
      <van-radio name="1">单选框 1</van-radio>
      <van-radio name="2">单选框 2</van-radio>
    </van-radio-group>
  </div>

  <div class="h2">自定义形状</div>
  <div class="wrapper">
    <van-radio-group v-model="checked3" shape="square">
      <van-radio name="1">单选框 1</van-radio>
      <van-radio name="2">单选框 2</van-radio>
    </van-radio-group>

    <van-radio-group v-model="checked4" shape="dot">
      <van-radio name="1">Radio 1</van-radio>
      <van-radio name="2">Radio 2</van-radio>
    </van-radio-group>
  </div>

  <div class="h2">自定义颜色</div>
  <div class="wrapper">
    <van-radio-group v-model="checked5">
      <van-radio name="1" checked-color="#ee0a24">单选框 1</van-radio>
      <van-radio name="2" checked-color="#ee0a24">单选框 2</van-radio>
    </van-radio-group>
  </div>

  <div class="h2">自定义大小</div>
  <div class="wrapper">
    <van-radio-group v-model="checked6">
      <van-radio name="1" icon-size="24px">单选框 1</van-radio>
      <van-radio name="2" icon-size="24px">单选框 2</van-radio>
    </van-radio-group>
  </div>

  <div class="h2">自定义图标</div>
  <div class="wrapper">
    <van-radio-group v-model="checked7">
      <van-radio name="1">
        单选框 1
        <template #icon="props">
          <img class="img-icon" :src="props.checked ? activeIcon : inactiveIcon" />
        </template>
      </van-radio>
      <van-radio name="2">
        单选框 2
        <template #icon="props">
          <img class="img-icon" :src="props.checked ? activeIcon : inactiveIcon" />
        </template>
      </van-radio>
    </van-radio-group>
  </div>

  <div class="h2">左侧文本</div>
  <div class="wrapper">
    <van-radio-group v-model="checked8">
      <van-radio name="1" label-position="left">单选框 1</van-radio>
      <van-radio name="2" label-position="left">单选框 2</van-radio>
    </van-radio-group>
  </div>

  <div class="h2">禁用文本点击</div>
  <div class="wrapper">
    <van-radio-group v-model="checked9">
      <van-radio name="1" label-disabled>单选框 1</van-radio>
      <van-radio name="2" label-disabled>单选框 2</van-radio>
    </van-radio-group>
  </div>

  <div class="h2">搭配单元格组件使用</div>
  <van-radio-group v-model="checked10">
    <van-cell-group inset>
      <van-cell title="单选框 1" clickable @click="checked = '1'">
        <template #right-icon>
          <van-radio name="1" />
        </template>
      </van-cell>
      <van-cell title="单选框 2" clickable @click="checked = '2'">
        <template #right-icon>
          <van-radio name="2" />
        </template>
      </van-cell>
    </van-cell-group>
  </van-radio-group>
</template>
<script setup>
import { ref } from 'vue'

const checked = ref('1')

const checked1 = ref('1')

const checked2 = ref('1')

const checked3 = ref('1')

const checked4 = ref('1')

const checked5 = ref('1')

const checked6 = ref('1')

const activeIcon = 'https://fastly.jsdelivr.net/npm/@vant/assets/user-active.png'
const inactiveIcon = 'https://fastly.jsdelivr.net/npm/@vant/assets/user-inactive.png'
const checked7 = ref('1')

const checked8 = ref('1')

const checked9 = ref('1')

const checked10 = ref('1')
</script>
<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}
:deep(.van-radio) {
  margin-bottom: 8px;
}
.img-icon {
  height: 20px;
}
</style>
