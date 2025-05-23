<template>
  <van-nav-bar title="switch" />

  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-switch v-model="checked" />
  </div>

  <div class="h2">禁用状态</div>
  <div class="wrapper">
    <van-switch v-model="checked1" disabled />
  </div>

  <div class="h2">加载状态</div>
  <div class="wrapper">
    <van-switch v-model="checked2" loading />
  </div>

  <div class="h2">自定义大小</div>
  <div class="wrapper">
    <van-switch v-model="checked3" size="22px" />
  </div>

  <div class="h2">自定义颜色</div>
  <div class="wrapper">
    <van-switch v-model="checked4" active-color="#ee0a24" inactive-color="#dcdee0" />
  </div>

  <div class="h2">自定义按钮</div>
  <div class="wrapper">
    <van-switch v-model="checked5">
      <template #node>
        <div class="icon-wrapper">
          <van-icon :name="checked5 ? 'success' : 'cross'" />
        </div>
      </template>
    </van-switch>
  </div>

  <div class="h2">异步控制</div>
  <div class="wrapper">
    <van-switch :model-value="checked6" @update:model-value="onUpdateValue" />
  </div>

  <div class="h2">单配单元格使用</div>
  <van-cell center title="标题">
    <template #right-icon>
      <van-switch v-model="checked7" />
    </template>
  </van-cell>
</template>

<script setup>
import { ref } from 'vue'
import { showConfirmDialog } from '@design-middle-center/fuse-design-mobile'

const checked = ref(true)

const checked1 = ref(true)

const checked2 = ref(true)

const checked3 = ref(true)

const checked4 = ref(true)

const checked5 = ref(true)

const checked6 = ref(true)

const checked7 = ref(true)

const onUpdateValue = (newValue) => {
  showConfirmDialog({
    title: '提醒',
    message: '是否切换开关？'
  }).then(() => {
    checked6.value = newValue
  })
}
</script>

<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}
.icon-wrapper {
  display: flex;
  width: 100%;
  justify-content: center;
  font-size: 18px;
}

.icon-wrapper .van-icon-success {
  line-height: 32px;
  color: var(--van-blue);
}

.icon-wrapper .van-icon-cross {
  line-height: 32px;
  color: var(--van-gray-5);
}
</style>
