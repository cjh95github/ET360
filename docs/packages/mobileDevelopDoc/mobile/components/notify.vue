<template>
  <van-nav-bar title="notify" />
  <div class="h2">基础用法</div>
  <van-cell title="基础用法" is-link @click="showNotify({ message: '通知内容' })" />

  <div class="h2">通知类型</div>
  <van-cell-group>
    <van-cell
      title="主要通知"
      is-link
      @click="showNotify({ type: 'primary', message: '通知内容' })"
    />
    <van-cell
      title="成功通知"
      is-link
      @click="showNotify({ type: 'success', message: '通知内容' })"
    />
    <van-cell
      title="危险通知"
      is-link
      @click="showNotify({ type: 'danger', message: '通知内容' })"
    />
  </van-cell-group>

  <div class="h2">自定义配置</div>
  <van-cell-group>
    <van-cell
      title="自定义颜色"
      is-link
      @click="
        showNotify({
          message: '自定义颜色',
          color: '#ad0000',
          background: '#ffe1e1'
        })
      "
    />
    <van-cell
      title="自定义位置"
      is-link
      @click="
        showNotify({
          message: '自定义位置',
          position: 'bottom'
        })
      "
    />
    <van-cell
      title="自定义时长"
      is-link
      @click="
        showNotify({
          message: '自定义时长',
          duration: 1000
        })
      "
    />
  </van-cell-group>

  <div class="h2">使用 Notify 组件</div>
  <van-cell title="基础用法" is-link @click="showFun" />
  <van-notify v-model:show="show" type="success">
    <van-icon name="bell" style="margin-right: 4px" />
    <span>通知内容</span>
  </van-notify>
</template>
<script setup>
import { ref } from 'vue'
import { showNotify } from '@design-middle-center/fuse-design-mobile'
const show = ref(false)

const showFun = () => {
  show.value = true
  setTimeout(() => {
    show.value = false
  }, 2000)
}
</script>
