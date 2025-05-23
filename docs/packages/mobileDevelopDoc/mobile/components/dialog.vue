<template>
  <van-nav-bar title="dialog" />
  <div class="h2">基础用法</div>
  <van-cell-group>
    <van-cell title="提示弹窗" is-link @click="show1" />
    <van-cell title="提示弹窗(无标题)" is-link @click="show2" />
    <van-cell title="确认弹窗" is-link @click="show3" />
  </van-cell-group>

  <div class="h2">圆角按钮样式</div>
  <van-cell-group>
    <van-cell title="提示弹窗" is-link @click="show4" />
    <van-cell title="提示弹窗(无标题)" is-link @click="show5" />
  </van-cell-group>

  <div class="h2">异步关闭</div>
  <van-cell-group>
    <van-cell title="异步关闭" is-link @click="show6" />
  </van-cell-group>

  <div class="h2">使用 Dialog 组件</div>
  <van-cell-group>
    <van-cell title="使用 Dialog 组件" is-link @click="show = true" />
  </van-cell-group>

  <van-dialog v-model:show="show" title="标题" show-cancel-button>
    <img src="https://fastly.jsdelivr.net/npm/@vant/assets/apple-3.jpeg" />
  </van-dialog>

</template>
<script setup>
import { ref } from 'vue'
import { showDialog, showConfirmDialog } from '@design-middle-center/fuse-design-mobile'

const show = ref(false)

const show1 = () => {
  showDialog({
    title: '标题',
    message: '代码是写出来给人看的，附带能在机器上运行。'
  }).then(() => {
    // on close
  })
}

const show2 = () => {
  showDialog({
    message: '生命远不止连轴转和忙到极限，人类的体验远比这辽阔、丰富得多。'
  }).then(() => {
    // on close
  })
}

const show3 = () => {
  showConfirmDialog({
    title: '标题',
    message: '如果解决方法是丑陋的，那就肯定还有更好的解决方法，只是还没有发现而已。'
  })
    .then(() => {
      // on confirm
    })
    .catch(() => {
      // on cancel
    })
}

const show4 = () => {
  showDialog({
    title: '标题',
    message: '代码是写出来给人看的，附带能在机器上运行。',
    theme: 'round-button'
  }).then(() => {
    // on close
  })
}

const show5 = () => {
  showDialog({
    message: '生命远不止连轴转和忙到极限，人类的体验远比这辽阔、丰富得多。',
    theme: 'round-button'
  }).then(() => {
    // on close
  })
}

const beforeClose = (action) =>
  new Promise((resolve) => {
    setTimeout(() => {
      // action !== 'confirm'  拦截取消操作
      resolve(action === 'confirm')
    }, 1000)
  })

const show6 = () => {
  showConfirmDialog({
    title: '标题',
    message: '如果解决方法是丑陋的，那就肯定还有更好的解决方法，只是还没有发现而已。',
    beforeClose
  })
}
</script>
