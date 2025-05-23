<template>
  <van-nav-bar title="toast" />
  <div class="h2">基础用法</div>
  <van-cell title="文字提示" is-link @click="showToast('提示内容')" />
  <van-cell
    title="加载提示"
    is-link
    @click="
      showLoadingToast({
        message: '加载中...',
        forbidClick: true
      })
    "
  />
  <van-cell title="文字提示" is-link @click="showSuccessToast('成功文案')" />
  <van-cell title="文字提示" is-link @click="showFailToast('失败文案')" />

  <div class="h2">自定义图标</div>
  <van-cell
    title="自定义图标"
    is-link
    @click="
      showToast({
        message: '自定义图标',
        icon: 'like-o'
      })
    "
  />
  <van-cell
    title="自定义图片"
    is-link
    @click="
      showToast({
        message: '自定义图片',
        icon: 'https://fastly.jsdelivr.net/npm/@vant/assets/logo.png'
      })
    "
  />
  <van-cell
    title="自定义加载图标"
    is-link
    @click="
      showLoadingToast({
        message: '加载中...',
        forbidClick: true,
        loadingType: 'spinner'
      })
    "
  />

  <div class="h2">自定义位置</div>
  <van-cell
    title="顶部展示"
    is-link
    @click="
      showToast({
        message: '顶部展示',
        position: 'top'
      })
    "
  />
  <van-cell
    title="底部展示"
    is-link
    @click="
      showToast({
        message: '底部展示',
        position: 'bottom'
      })
    "
  />

  <div class="h2">文字换行方式</div>
  <van-cell
    title="换行时截断单词"
    is-link
    @click="
      showToast({
        message: 'This message will contain a incomprehensibilities long word.',
        wordBreak: 'break-all'
      })
    "
  />
  <van-cell
    title="换行时不截断单词"
    is-link
    @click="
      showToast({
        message: 'This message will contain a incomprehensibilities long word.',
        wordBreak: 'break-word'
      })
    "
  />

  <div class="h2">动态更新提示</div>
  <van-cell title="动态更新提示" is-link @click="showIntervalToast" />

  <div class="h2">使用 Toast 组件</div>
  <van-cell title="使用 Toast 组件" is-link @click="show = true" />

  <van-toast v-model:show="show" style="padding: 0">
    <template #message>
      <van-image src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg" width="200" height="140" style="display: block" />
    </template>
  </van-toast>
</template>
<script setup>
import { ref } from 'vue'
import {
  showToast,
  showLoadingToast,
  showSuccessToast,
  showFailToast,
  closeToast
} from '@design-middle-center/fuse-design-mobile'

const showIntervalToast = () => {
  const toast = showLoadingToast({
    duration: 0,
    forbidClick: true,
    message: '倒计时 3 秒'
  })

  let second = 3
  const timer = setInterval(() => {
    second--
    if (second) {
      toast.message = `倒计时 ${second} 秒`
    } else {
      clearInterval(timer)
      closeToast()
    }
  }, 1000)
}

const show = ref(false)
</script>
